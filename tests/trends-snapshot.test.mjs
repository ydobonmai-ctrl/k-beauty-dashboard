import './typescript-loader.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const { collectSnapshot, mergeSnapshot, getStoredSnapshot } = await import('../src/lib/api/trends.ts');

// 수집(하루 한 번 실행되는 경로): Google 응답을 흉내 내 국가별 스냅샷 생성과 실패 노출을 확인한다.
test('collector builds country snapshots and exposes upstream failures', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.pathname.endsWith('/trends/')) return new Response('');
    const req = JSON.parse(parsed.searchParams.get('req'));
    if (parsed.pathname.endsWith('/explore')) return new Response(JSON.stringify({ widgets: [
      { id: 'TIMESERIES', token: 'test', request: req },
    ] }));
    const geo = req.comparisonItem[0].geo;
    if (geo === 'JP') return new Response('upstream unavailable', { status: 503 });
    const size = req.comparisonItem.length;
    return new Response(JSON.stringify({ default: { timelineData: Array.from({ length: 30 }, (_, i) => ({
      time: String(1700000000 + i * 86400),
      value: Array.from({ length: size }, () => i < 23 ? 10 : 20),
    })) } }));
  };
  try {
    const kr = await collectSnapshot('KR');
    assert.equal(kr.status, 'connected');
    assert.equal(kr.keywords.length, 12);
    assert.equal(kr.keywords[0].growth, 100);
    assert.equal(kr.timeline.length, 30);
    const jp = await collectSnapshot('JP');
    assert.equal(jp.status, 'unavailable');
    assert.deepEqual(jp.timeline, []);
    assert.match(jp.error, /503/);
  } finally { globalThis.fetch = original; }
});

// 저장(사이트가 읽는 경로): 수집이 실패하면 이전 성공본을 지우지 않고 실패 기록만 남긴다.
test('a failed collection keeps the last successful snapshot', () => {
  const ok = { country: 'US', status: 'connected', fetchedAt: '2026-12-01T00:00:00Z', lastDate: '2026-11-30',
    timeline: [{ date: '2026-11-30', skincare: 50, makeup: 40 }], keywords: [] };
  const failed = { country: 'US', status: 'unavailable', fetchedAt: '2026-12-02T00:00:00Z',
    error: 'Google Trends HTTP 429', timeline: [], keywords: [] };
  const merged = mergeSnapshot(ok, failed);
  assert.equal(merged.status, 'connected');
  assert.deepEqual(merged.timeline, ok.timeline);
  assert.deepEqual(merged.lastAttempt, { at: failed.fetchedAt, error: 'Google Trends HTTP 429' });
  // 다음 수집이 성공하면 실패 기록은 사라진다.
  const next = { ...ok, fetchedAt: '2026-12-03T00:00:00Z' };
  assert.equal(mergeSnapshot(merged, next).lastAttempt, undefined);
  // 성공본이 한 번도 없으면 실패를 그대로 보여 준다.
  assert.equal(mergeSnapshot(undefined, failed).status, 'unavailable');
});

test('site reads stored snapshots without calling Google', () => {
  const original = globalThis.fetch;
  let called = false;
  globalThis.fetch = async () => { called = true; return new Response(''); };
  try {
    const empty = getStoredSnapshot('KR', { generatedAt: null, countries: {} });
    assert.equal(empty.status, 'unavailable');
    assert.match(empty.error, /아직 수집된 데이터가 없습니다/);
    const stored = { generatedAt: '2026-12-01T00:00:00Z', countries: { KR: { country: 'KR', status: 'connected',
      fetchedAt: '2026-12-01T00:00:00Z', timeline: [], keywords: [] } } };
    assert.equal(getStoredSnapshot('KR', stored).status, 'connected');
    assert.equal(called, false);
  } finally { globalThis.fetch = original; }
});
