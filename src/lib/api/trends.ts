import { Country, Category, TrendData, KEYWORDS, KeywordTrend } from '@/types';
import { fetchInterest, summarizeInterest } from './google-trends';
import { TRENDS_SNAPSHOT } from '@/data/trends-snapshot';

export const SEARCH_TERMS: Record<Country, Record<Category, string[]>> = {
  KR: KEYWORDS,
  US: {
    '스킨케어': ['cleansing balm', 'sunscreen', 'moisturizer', 'soothing cream', 'skin barrier', 'PDRN serum'],
    '메이크업': ['lip gloss', 'lip tint', 'cushion foundation', 'glass lips', 'blush', 'tinted lip balm'],
  },
  JP: {
    '스킨케어': ['クレンジングバーム', '日焼け止め', '保湿クリーム', '鎮静クリーム', '肌バリア', 'PDRN 美容液'],
    '메이크업': ['リップグロス', 'リップティント', 'クッションファンデ', 'グラスリップ', 'チーク', '色付きリップバーム'],
  },
};
const CATEGORY_TERMS: Record<Country, string[]> = {
  KR: ['스킨케어', '메이크업'], US: ['skincare', 'makeup'], JP: ['スキンケア', 'メイクアップ'],
};
export interface TrendsSnapshot {
  country: Country;
  status: 'connected' | 'unavailable';
  fetchedAt: string;
  lastDate?: string;
  error?: string;
  // 가장 최근 수집 시도가 실패해 이전 성공본을 보여 주는 경우의 기록
  lastAttempt?: { at: string; error: string };
  timeline: TrendData[];
  keywords: KeywordTrend[];
}
export interface StoredTrends {
  generatedAt: string | null;
  countries: Partial<Record<Country, TrendsSnapshot>>;
}

// Google Trends를 직접 호출해 한 국가의 스냅샷을 만든다.
// 웹 요청마다 부르면 서버 IP가 요청 제한(429)에 걸리므로, scripts/collect-trends.mjs가 하루 한 번만 호출한다.
export async function collectSnapshot(country: Country): Promise<TrendsSnapshot> {
  try {
    const categoryPoints = await fetchInterest(country, CATEGORY_TERMS[country]);
    const keywords: KeywordTrend[] = [];
    for (const category of ['스킨케어', '메이크업'] as Category[]) {
      const terms = SEARCH_TERMS[country][category];
      // Google accepts at most five comparison terms. Split each six-term list.
      for (let start = 0; start < terms.length; start += 3) {
        const points = await fetchInterest(country, terms.slice(start, start + 3));
        terms.slice(start, start + 3).forEach((_, index) => {
          if (points.some(point => point.values[index] > 0)) keywords.push({
            country, category, keyword: KEYWORDS[category][start + index],
            ...summarizeInterest(points, index),
          });
        });
      }
    }
    return { country, status: 'connected', fetchedAt: new Date().toISOString(),
      lastDate: categoryPoints.at(-1)?.date, keywords,
      timeline: categoryPoints.map(point => ({ date: point.date, skincare: point.values[0], makeup: point.values[1] })),
    };
  } catch (error) {
    return { country, status: 'unavailable', fetchedAt: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Google Trends 연결 실패', timeline: [], keywords: [],
    };
  }
}

// 이번 수집이 실패하면 이전 성공본을 유지하고 실패 기록만 남긴다.
export function mergeSnapshot(previous: TrendsSnapshot | undefined, fresh: TrendsSnapshot): TrendsSnapshot {
  if (fresh.status === 'connected') return fresh;
  if (previous?.status === 'connected') {
    return { ...previous, lastAttempt: { at: fresh.fetchedAt, error: fresh.error ?? '수집 실패' } };
  }
  return fresh;
}

// 사이트는 Google을 직접 부르지 않고, 하루 한 번 수집해 저장한 스냅샷만 읽는다.
export function getStoredSnapshot(country: Country, stored: StoredTrends = TRENDS_SNAPSHOT): TrendsSnapshot {
  return stored.countries[country] ?? {
    country, status: 'unavailable', fetchedAt: stored.generatedAt ?? '',
    error: '아직 수집된 데이터가 없습니다', timeline: [], keywords: [],
  };
}
export async function getTrendsSnapshot(country: Country): Promise<TrendsSnapshot> {
  return getStoredSnapshot(country);
}
export async function getTrendsData(country: Country, days = 30): Promise<TrendData[]> {
  return (await getTrendsSnapshot(country)).timeline.slice(-days);
}
export async function getKeywordTrends(country: Country, category: Category): Promise<KeywordTrend[]> {
  return (await getTrendsSnapshot(country)).keywords.filter(item => item.category === category);
}

import { MappedInsight } from '@/types';
import { getFxRates } from './fx';
import { getInternalSales } from './sales';
import { getAgentAnalysis } from './agent';

export async function getMappedInsights(): Promise<MappedInsight[]> {
  const countries: Country[] = ['KR', 'US', 'JP'];
  const categories: Category[] = ['스킨케어', '메이크업'];

  const [fxRates, ...allKeywordTrends] = await Promise.all([
    getFxRates(),
    ...countries.flatMap(country =>
      categories.map(category => getKeywordTrends(country, category))
    )
  ]);

  const allSales = await Promise.all(countries.map(country => getInternalSales(country)));
  const flatSales = allSales.flat();
  const flatTrends = allKeywordTrends.flat();

  const insights: MappedInsight[] = [];

  countries.forEach(country => {
    const fx = fxRates.find(f => f.currency === (country === 'KR' ? 'KRW' : country === 'JP' ? 'JPY' : 'USD'));
    const fxFavorability = fx ? (fx.trend === 'up' ? 20 : fx.trend === 'down' ? -20 : 0) : 0;

    categories.forEach(category => {
      KEYWORDS[category].forEach(keyword => {
        const trend = flatTrends.find(t => t.keyword === keyword && t.category === category && t.country === country);
        const sale = flatSales.find(s => s.keyword === keyword && s.country === country);

        if (trend && sale) {
          // Opportunity Score Formula: (Growth * 0.4) + (Score * 0.3) + (FX * 0.2) + (Inventory_Low ? 10 : 0)
          const inventoryBonus = sale.inventoryLevel === 'low' ? 10 : 0;
          const oppScore = (trend.growth * 0.4) + (trend.score * 0.3) + fxFavorability + inventoryBonus;

          insights.push({
            keyword,
            category,
            country,
            trendScore: trend.score,
            growth: trend.growth,
            growthAvailable: trend.growthAvailable,
            fxAdjustedRevenue: sale.revenue, // already in USD
            inventoryLevel: sale.inventoryLevel,
            opportunityScore: Math.round(oppScore)
          });
        }
      });
    });
  });

  const mappedInsights = await Promise.all(insights.map(async (insight) => {
    const agentInsight = await getAgentAnalysis(insight);
    return { ...insight, agentInsight };
  }));

  return mappedInsights;
}

export async function getInsightByContext(country: Country, category: Category, keyword: string): Promise<MappedInsight | undefined> {
  const allInsights = await getMappedInsights();
  return allInsights.find(i =>
    i.country === country &&
    i.category === category &&
    i.keyword === keyword
  );
}
