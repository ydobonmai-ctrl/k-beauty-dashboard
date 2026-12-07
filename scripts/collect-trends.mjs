// Google Trends를 하루 한 번 수집해 src/data/trends-snapshot.ts 에 저장한다.
// 사이트는 이 파일만 읽으므로, 방문할 때마다 Google을 불러 요청 제한(429)에 걸리지 않는다.
// 어떤 국가의 수집이 실패하면 그 국가는 마지막 성공본을 그대로 두고, 실패 기록만 남긴다.
// 실행: node scripts/collect-trends.mjs  (Node 22 이상)
import '../tests/typescript-loader.mjs';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const { collectSnapshot, mergeSnapshot } = await import('../src/lib/api/trends.ts');
const { TRENDS_SNAPSHOT } = await import('../src/data/trends-snapshot.ts');

const OUT = fileURLToPath(new URL('../src/data/trends-snapshot.ts', import.meta.url));
const COUNTRIES = ['KR', 'US', 'JP'];

const countries = { ...TRENDS_SNAPSHOT.countries };
let succeeded = 0;
for (const country of COUNTRIES) {
  const fresh = await collectSnapshot(country);
  countries[country] = mergeSnapshot(countries[country], fresh);
  if (fresh.status === 'connected') succeeded++;
  console.log(`${country}: ${fresh.status === 'connected'
    ? `수집 성공 (데이터 ${fresh.lastDate}까지, 키워드 ${fresh.keywords.length}개)`
    : `수집 실패 (${fresh.error}) → ${countries[country].status === 'connected' ? '이전 성공본 유지' : '데이터 없음'}`}`);
}

const stored = { generatedAt: new Date().toISOString(), countries };
writeFileSync(OUT, `// 이 파일은 scripts/collect-trends.mjs 가 하루 한 번 자동으로 다시 쓴다. 직접 고치지 않는다.
import type { StoredTrends } from '@/lib/api/trends';

export const TRENDS_SNAPSHOT: StoredTrends = ${JSON.stringify(stored, null, 2)};
`);
console.log(`저장 완료: ${succeeded}/${COUNTRIES.length}개국 수집 성공`);
