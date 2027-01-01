// 이 파일은 scripts/collect-trends.mjs 가 하루 한 번 자동으로 다시 쓴다. 직접 고치지 않는다.
import type { StoredTrends } from '@/lib/api/trends';

export const TRENDS_SNAPSHOT: StoredTrends = {
  "generatedAt": "2027-01-01T03:14:22.488Z",
  "countries": {
    "KR": {
      "country": "KR",
      "status": "connected",
      "fetchedAt": "2027-01-01T03:14:17.080Z",
      "lastDate": "2026-12-31",
      "keywords": [
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "클렌징 밤",
          "score": 72,
          "growth": 3.8,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "자외선 차단제",
          "score": 61,
          "growth": 183.3,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 64,
          "growth": -3.7,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 60,
          "growth": 7.1,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 72,
          "growth": 9.3,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 39,
          "growth": 5.8,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 72,
          "growth": 4.4,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 24,
          "growth": -39.2,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 70,
          "growth": 44.9,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 69,
          "growth": 4.5,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "컬러 밤",
          "score": 14,
          "growth": 0,
          "growthAvailable": false
        }
      ],
      "timeline": [
        {
          "date": "2026-12-01",
          "skincare": 0,
          "makeup": 73
        },
        {
          "date": "2026-12-02",
          "skincare": 0,
          "makeup": 69
        },
        {
          "date": "2026-12-03",
          "skincare": 0,
          "makeup": 68
        },
        {
          "date": "2026-12-04",
          "skincare": 0,
          "makeup": 75
        },
        {
          "date": "2026-12-05",
          "skincare": 23,
          "makeup": 100
        },
        {
          "date": "2026-12-06",
          "skincare": 0,
          "makeup": 63
        },
        {
          "date": "2026-12-07",
          "skincare": 34,
          "makeup": 71
        },
        {
          "date": "2026-12-08",
          "skincare": 25,
          "makeup": 76
        },
        {
          "date": "2026-12-09",
          "skincare": 0,
          "makeup": 70
        },
        {
          "date": "2026-12-10",
          "skincare": 0,
          "makeup": 76
        },
        {
          "date": "2026-12-11",
          "skincare": 0,
          "makeup": 87
        },
        {
          "date": "2026-12-12",
          "skincare": 0,
          "makeup": 72
        },
        {
          "date": "2026-12-13",
          "skincare": 0,
          "makeup": 76
        },
        {
          "date": "2026-12-14",
          "skincare": 0,
          "makeup": 73
        },
        {
          "date": "2026-12-15",
          "skincare": 0,
          "makeup": 53
        },
        {
          "date": "2026-12-16",
          "skincare": 0,
          "makeup": 56
        },
        {
          "date": "2026-12-17",
          "skincare": 0,
          "makeup": 43
        },
        {
          "date": "2026-12-18",
          "skincare": 14,
          "makeup": 73
        },
        {
          "date": "2026-12-19",
          "skincare": 15,
          "makeup": 81
        },
        {
          "date": "2026-12-20",
          "skincare": 14,
          "makeup": 66
        },
        {
          "date": "2026-12-21",
          "skincare": 14,
          "makeup": 66
        },
        {
          "date": "2026-12-22",
          "skincare": 14,
          "makeup": 62
        },
        {
          "date": "2026-12-23",
          "skincare": 13,
          "makeup": 61
        },
        {
          "date": "2026-12-24",
          "skincare": 16,
          "makeup": 58
        },
        {
          "date": "2026-12-25",
          "skincare": 14,
          "makeup": 70
        },
        {
          "date": "2026-12-26",
          "skincare": 14,
          "makeup": 73
        },
        {
          "date": "2026-12-27",
          "skincare": 14,
          "makeup": 68
        },
        {
          "date": "2026-12-28",
          "skincare": 14,
          "makeup": 64
        },
        {
          "date": "2026-12-29",
          "skincare": 14,
          "makeup": 63
        },
        {
          "date": "2026-12-30",
          "skincare": 14,
          "makeup": 62
        },
        {
          "date": "2026-12-31",
          "skincare": 12,
          "makeup": 56
        }
      ]
    },
    "US": {
      "country": "US",
      "status": "connected",
      "fetchedAt": "2027-01-01T03:14:19.860Z",
      "lastDate": "2026-12-31",
      "keywords": [
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "클렌징 밤",
          "score": 82,
          "growth": 9.5,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "자외선 차단제",
          "score": 91,
          "growth": 8.2,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 92,
          "growth": 7.5,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 75,
          "growth": 16.2,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 87,
          "growth": 16.1,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 89,
          "growth": 26.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 72,
          "growth": -21.6,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 80,
          "growth": -8.2,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 71,
          "growth": 0,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 90,
          "growth": -3.4,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "컬러 밤",
          "score": 50,
          "growth": -36.4,
          "growthAvailable": true
        }
      ],
      "timeline": [
        {
          "date": "2026-12-01",
          "skincare": 32,
          "makeup": 85
        },
        {
          "date": "2026-12-02",
          "skincare": 29,
          "makeup": 85
        },
        {
          "date": "2026-12-03",
          "skincare": 26,
          "makeup": 72
        },
        {
          "date": "2026-12-04",
          "skincare": 25,
          "makeup": 80
        },
        {
          "date": "2026-12-05",
          "skincare": 28,
          "makeup": 93
        },
        {
          "date": "2026-12-06",
          "skincare": 28,
          "makeup": 90
        },
        {
          "date": "2026-12-07",
          "skincare": 27,
          "makeup": 80
        },
        {
          "date": "2026-12-08",
          "skincare": 29,
          "makeup": 74
        },
        {
          "date": "2026-12-09",
          "skincare": 26,
          "makeup": 77
        },
        {
          "date": "2026-12-10",
          "skincare": 27,
          "makeup": 78
        },
        {
          "date": "2026-12-11",
          "skincare": 27,
          "makeup": 81
        },
        {
          "date": "2026-12-12",
          "skincare": 31,
          "makeup": 100
        },
        {
          "date": "2026-12-13",
          "skincare": 29,
          "makeup": 88
        },
        {
          "date": "2026-12-14",
          "skincare": 28,
          "makeup": 79
        },
        {
          "date": "2026-12-15",
          "skincare": 29,
          "makeup": 73
        },
        {
          "date": "2026-12-16",
          "skincare": 31,
          "makeup": 89
        },
        {
          "date": "2026-12-17",
          "skincare": 29,
          "makeup": 76
        },
        {
          "date": "2026-12-18",
          "skincare": 29,
          "makeup": 84
        },
        {
          "date": "2026-12-19",
          "skincare": 32,
          "makeup": 94
        },
        {
          "date": "2026-12-20",
          "skincare": 30,
          "makeup": 88
        },
        {
          "date": "2026-12-21",
          "skincare": 29,
          "makeup": 81
        },
        {
          "date": "2026-12-22",
          "skincare": 30,
          "makeup": 84
        },
        {
          "date": "2026-12-23",
          "skincare": 29,
          "makeup": 75
        },
        {
          "date": "2026-12-24",
          "skincare": 26,
          "makeup": 77
        },
        {
          "date": "2026-12-25",
          "skincare": 27,
          "makeup": 79
        },
        {
          "date": "2026-12-26",
          "skincare": 35,
          "makeup": 97
        },
        {
          "date": "2026-12-27",
          "skincare": 33,
          "makeup": 90
        },
        {
          "date": "2026-12-28",
          "skincare": 33,
          "makeup": 75
        },
        {
          "date": "2026-12-29",
          "skincare": 33,
          "makeup": 78
        },
        {
          "date": "2026-12-30",
          "skincare": 31,
          "makeup": 81
        },
        {
          "date": "2026-12-31",
          "skincare": 29,
          "makeup": 87
        }
      ]
    },
    "JP": {
      "country": "JP",
      "status": "connected",
      "fetchedAt": "2027-01-01T03:14:22.488Z",
      "lastDate": "2026-12-31",
      "keywords": [
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "클렌징 밤",
          "score": 59,
          "growth": 6.1,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "자외선 차단제",
          "score": 71,
          "growth": -2.9,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 74,
          "growth": -1.9,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 14,
          "growth": -47.1,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 31,
          "growth": -0.6,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 40,
          "growth": 5.2,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 73,
          "growth": -8.2,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 66,
          "growth": -5.5,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 68,
          "growth": -4.8,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "글래스 립",
          "score": 33,
          "growth": 0,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 80,
          "growth": -4.9,
          "growthAvailable": true
        }
      ],
      "timeline": [
        {
          "date": "2026-12-01",
          "skincare": 94,
          "makeup": 29
        },
        {
          "date": "2026-12-02",
          "skincare": 100,
          "makeup": 30
        },
        {
          "date": "2026-12-03",
          "skincare": 89,
          "makeup": 22
        },
        {
          "date": "2026-12-04",
          "skincare": 91,
          "makeup": 29
        },
        {
          "date": "2026-12-05",
          "skincare": 91,
          "makeup": 33
        },
        {
          "date": "2026-12-06",
          "skincare": 95,
          "makeup": 29
        },
        {
          "date": "2026-12-07",
          "skincare": 79,
          "makeup": 22
        },
        {
          "date": "2026-12-08",
          "skincare": 76,
          "makeup": 18
        },
        {
          "date": "2026-12-09",
          "skincare": 82,
          "makeup": 25
        },
        {
          "date": "2026-12-10",
          "skincare": 87,
          "makeup": 24
        },
        {
          "date": "2026-12-11",
          "skincare": 74,
          "makeup": 26
        },
        {
          "date": "2026-12-12",
          "skincare": 93,
          "makeup": 29
        },
        {
          "date": "2026-12-13",
          "skincare": 91,
          "makeup": 29
        },
        {
          "date": "2026-12-14",
          "skincare": 83,
          "makeup": 21
        },
        {
          "date": "2026-12-15",
          "skincare": 83,
          "makeup": 20
        },
        {
          "date": "2026-12-16",
          "skincare": 79,
          "makeup": 17
        },
        {
          "date": "2026-12-17",
          "skincare": 79,
          "makeup": 26
        },
        {
          "date": "2026-12-18",
          "skincare": 81,
          "makeup": 22
        },
        {
          "date": "2026-12-19",
          "skincare": 90,
          "makeup": 25
        },
        {
          "date": "2026-12-20",
          "skincare": 97,
          "makeup": 23
        },
        {
          "date": "2026-12-21",
          "skincare": 85,
          "makeup": 20
        },
        {
          "date": "2026-12-22",
          "skincare": 85,
          "makeup": 19
        },
        {
          "date": "2026-12-23",
          "skincare": 85,
          "makeup": 20
        },
        {
          "date": "2026-12-24",
          "skincare": 74,
          "makeup": 19
        },
        {
          "date": "2026-12-25",
          "skincare": 73,
          "makeup": 17
        },
        {
          "date": "2026-12-26",
          "skincare": 80,
          "makeup": 21
        },
        {
          "date": "2026-12-27",
          "skincare": 82,
          "makeup": 20
        },
        {
          "date": "2026-12-28",
          "skincare": 79,
          "makeup": 18
        },
        {
          "date": "2026-12-29",
          "skincare": 80,
          "makeup": 19
        },
        {
          "date": "2026-12-30",
          "skincare": 74,
          "makeup": 18
        },
        {
          "date": "2026-12-31",
          "skincare": 61,
          "makeup": 19
        }
      ]
    }
  }
};
