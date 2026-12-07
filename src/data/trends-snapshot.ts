// 이 파일은 scripts/collect-trends.mjs 가 하루 한 번 자동으로 다시 쓴다. 직접 고치지 않는다.
import type { StoredTrends } from '@/lib/api/trends';

export const TRENDS_SNAPSHOT: StoredTrends = {
  "generatedAt": "2026-12-07T12:48:12.286Z",
  "countries": {
    "KR": {
      "country": "KR",
      "status": "unavailable",
      "fetchedAt": "2026-12-07T12:48:11.684Z",
      "error": "Google Trends HTTP 429",
      "timeline": [],
      "keywords": []
    },
    "US": {
      "country": "US",
      "status": "unavailable",
      "fetchedAt": "2026-12-07T12:48:11.985Z",
      "error": "Google Trends 요청 제한: 잠시 후 다시 시도하세요.",
      "timeline": [],
      "keywords": []
    },
    "JP": {
      "country": "JP",
      "status": "unavailable",
      "fetchedAt": "2026-12-07T12:48:12.286Z",
      "error": "Google Trends 요청 제한: 잠시 후 다시 시도하세요.",
      "timeline": [],
      "keywords": []
    }
  }
};
