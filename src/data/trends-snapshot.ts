// 이 파일은 scripts/collect-trends.mjs 가 하루 한 번 자동으로 다시 쓴다. 직접 고치지 않는다.
import type { StoredTrends } from '@/lib/api/trends';

export const TRENDS_SNAPSHOT: StoredTrends = {
  "generatedAt": null,
  "countries": {}
};
