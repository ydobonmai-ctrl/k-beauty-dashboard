// 이 파일은 scripts/collect-trends.mjs 가 하루 한 번 자동으로 다시 쓴다. 직접 고치지 않는다.
import type { StoredTrends } from '@/lib/api/trends';

export const TRENDS_SNAPSHOT: StoredTrends = {
  "generatedAt": "2027-01-02T02:56:14.729Z",
  "countries": {
    "KR": {
      "country": "KR",
      "status": "connected",
      "fetchedAt": "2027-01-02T02:56:10.057Z",
      "lastDate": "2027-01-01",
      "keywords": [
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "클렌징 밤",
          "score": 18,
          "growth": 35.9,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "자외선 차단제",
          "score": 57,
          "growth": 357.1,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 68,
          "growth": -1.7,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 45,
          "growth": -7.2,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 73,
          "growth": 6.9,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 36,
          "growth": 42.3,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 81,
          "growth": 22,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 40,
          "growth": 40.7,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 71,
          "growth": 18.1,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 61,
          "growth": -2.8,
          "growthAvailable": true
        },
        {
          "country": "KR",
          "category": "메이크업",
          "keyword": "컬러 밤",
          "score": 14,
          "growth": 0,
          "growthAvailable": true
        }
      ],
      "timeline": [
        {
          "date": "2026-12-02",
          "skincare": 17,
          "makeup": 54
        },
        {
          "date": "2026-12-03",
          "skincare": 0,
          "makeup": 61
        },
        {
          "date": "2026-12-04",
          "skincare": 0,
          "makeup": 73
        },
        {
          "date": "2026-12-05",
          "skincare": 0,
          "makeup": 100
        },
        {
          "date": "2026-12-06",
          "skincare": 0,
          "makeup": 55
        },
        {
          "date": "2026-12-07",
          "skincare": 21,
          "makeup": 67
        },
        {
          "date": "2026-12-08",
          "skincare": 18,
          "makeup": 60
        },
        {
          "date": "2026-12-09",
          "skincare": 0,
          "makeup": 64
        },
        {
          "date": "2026-12-10",
          "skincare": 0,
          "makeup": 73
        },
        {
          "date": "2026-12-11",
          "skincare": 0,
          "makeup": 86
        },
        {
          "date": "2026-12-12",
          "skincare": 0,
          "makeup": 61
        },
        {
          "date": "2026-12-13",
          "skincare": 0,
          "makeup": 74
        },
        {
          "date": "2026-12-14",
          "skincare": 0,
          "makeup": 64
        },
        {
          "date": "2026-12-15",
          "skincare": 0,
          "makeup": 66
        },
        {
          "date": "2026-12-16",
          "skincare": 0,
          "makeup": 58
        },
        {
          "date": "2026-12-17",
          "skincare": 0,
          "makeup": 48
        },
        {
          "date": "2026-12-18",
          "skincare": 0,
          "makeup": 60
        },
        {
          "date": "2026-12-19",
          "skincare": 14,
          "makeup": 77
        },
        {
          "date": "2026-12-20",
          "skincare": 13,
          "makeup": 64
        },
        {
          "date": "2026-12-21",
          "skincare": 13,
          "makeup": 62
        },
        {
          "date": "2026-12-22",
          "skincare": 14,
          "makeup": 61
        },
        {
          "date": "2026-12-23",
          "skincare": 13,
          "makeup": 59
        },
        {
          "date": "2026-12-24",
          "skincare": 14,
          "makeup": 56
        },
        {
          "date": "2026-12-25",
          "skincare": 13,
          "makeup": 68
        },
        {
          "date": "2026-12-26",
          "skincare": 13,
          "makeup": 70
        },
        {
          "date": "2026-12-27",
          "skincare": 13,
          "makeup": 65
        },
        {
          "date": "2026-12-28",
          "skincare": 13,
          "makeup": 62
        },
        {
          "date": "2026-12-29",
          "skincare": 13,
          "makeup": 60
        },
        {
          "date": "2026-12-30",
          "skincare": 13,
          "makeup": 59
        },
        {
          "date": "2026-12-31",
          "skincare": 10,
          "makeup": 54
        },
        {
          "date": "2027-01-01",
          "skincare": 12,
          "makeup": 61
        }
      ]
    },
    "US": {
      "country": "US",
      "status": "connected",
      "fetchedAt": "2027-01-02T02:56:12.427Z",
      "lastDate": "2027-01-01",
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
          "score": 94,
          "growth": 14.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 93,
          "growth": 11.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 73,
          "growth": 18.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 82,
          "growth": 20.9,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 86,
          "growth": 19.4,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 67,
          "growth": -26.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 70,
          "growth": -11.1,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 74,
          "growth": 4,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 89,
          "growth": -1.7,
          "growthAvailable": true
        },
        {
          "country": "US",
          "category": "메이크업",
          "keyword": "컬러 밤",
          "score": 50,
          "growth": -30,
          "growthAvailable": true
        }
      ],
      "timeline": [
        {
          "date": "2026-12-02",
          "skincare": 29,
          "makeup": 83
        },
        {
          "date": "2026-12-03",
          "skincare": 27,
          "makeup": 76
        },
        {
          "date": "2026-12-04",
          "skincare": 26,
          "makeup": 84
        },
        {
          "date": "2026-12-05",
          "skincare": 29,
          "makeup": 95
        },
        {
          "date": "2026-12-06",
          "skincare": 29,
          "makeup": 96
        },
        {
          "date": "2026-12-07",
          "skincare": 27,
          "makeup": 84
        },
        {
          "date": "2026-12-08",
          "skincare": 30,
          "makeup": 78
        },
        {
          "date": "2026-12-09",
          "skincare": 27,
          "makeup": 76
        },
        {
          "date": "2026-12-10",
          "skincare": 27,
          "makeup": 81
        },
        {
          "date": "2026-12-11",
          "skincare": 28,
          "makeup": 83
        },
        {
          "date": "2026-12-12",
          "skincare": 31,
          "makeup": 100
        },
        {
          "date": "2026-12-13",
          "skincare": 30,
          "makeup": 93
        },
        {
          "date": "2026-12-14",
          "skincare": 29,
          "makeup": 76
        },
        {
          "date": "2026-12-15",
          "skincare": 30,
          "makeup": 77
        },
        {
          "date": "2026-12-16",
          "skincare": 32,
          "makeup": 86
        },
        {
          "date": "2026-12-17",
          "skincare": 30,
          "makeup": 81
        },
        {
          "date": "2026-12-18",
          "skincare": 31,
          "makeup": 87
        },
        {
          "date": "2026-12-19",
          "skincare": 32,
          "makeup": 96
        },
        {
          "date": "2026-12-20",
          "skincare": 31,
          "makeup": 93
        },
        {
          "date": "2026-12-21",
          "skincare": 31,
          "makeup": 84
        },
        {
          "date": "2026-12-22",
          "skincare": 30,
          "makeup": 82
        },
        {
          "date": "2026-12-23",
          "skincare": 30,
          "makeup": 79
        },
        {
          "date": "2026-12-24",
          "skincare": 27,
          "makeup": 81
        },
        {
          "date": "2026-12-25",
          "skincare": 27,
          "makeup": 82
        },
        {
          "date": "2026-12-26",
          "skincare": 35,
          "makeup": 100
        },
        {
          "date": "2026-12-27",
          "skincare": 36,
          "makeup": 92
        },
        {
          "date": "2026-12-28",
          "skincare": 34,
          "makeup": 79
        },
        {
          "date": "2026-12-29",
          "skincare": 34,
          "makeup": 78
        },
        {
          "date": "2026-12-30",
          "skincare": 34,
          "makeup": 81
        },
        {
          "date": "2026-12-31",
          "skincare": 31,
          "makeup": 87
        },
        {
          "date": "2027-01-01",
          "skincare": 25,
          "makeup": 77
        }
      ]
    },
    "JP": {
      "country": "JP",
      "status": "connected",
      "fetchedAt": "2027-01-02T02:56:14.729Z",
      "lastDate": "2027-01-01",
      "keywords": [
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "클렌징 밤",
          "score": 62,
          "growth": 5.1,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "자외선 차단제",
          "score": 69,
          "growth": -3.4,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "수분 크림",
          "score": 73,
          "growth": -0.8,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "진정 크림",
          "score": 22,
          "growth": -8.3,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "피부 장벽",
          "score": 81,
          "growth": -3.7,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "스킨케어",
          "keyword": "PDRN 세럼",
          "score": 35,
          "growth": 8.4,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "립글로스",
          "score": 77,
          "growth": -10.6,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "립틴트",
          "score": 68,
          "growth": 2.2,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "쿠션 파운데이션",
          "score": 69,
          "growth": 3.4,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "글래스 립",
          "score": 25,
          "growth": 0,
          "growthAvailable": true
        },
        {
          "country": "JP",
          "category": "메이크업",
          "keyword": "블러셔",
          "score": 79,
          "growth": -3.6,
          "growthAvailable": true
        }
      ],
      "timeline": [
        {
          "date": "2026-12-02",
          "skincare": 100,
          "makeup": 31
        },
        {
          "date": "2026-12-03",
          "skincare": 87,
          "makeup": 24
        },
        {
          "date": "2026-12-04",
          "skincare": 90,
          "makeup": 26
        },
        {
          "date": "2026-12-05",
          "skincare": 95,
          "makeup": 33
        },
        {
          "date": "2026-12-06",
          "skincare": 96,
          "makeup": 32
        },
        {
          "date": "2026-12-07",
          "skincare": 79,
          "makeup": 22
        },
        {
          "date": "2026-12-08",
          "skincare": 77,
          "makeup": 20
        },
        {
          "date": "2026-12-09",
          "skincare": 82,
          "makeup": 25
        },
        {
          "date": "2026-12-10",
          "skincare": 87,
          "makeup": 21
        },
        {
          "date": "2026-12-11",
          "skincare": 75,
          "makeup": 26
        },
        {
          "date": "2026-12-12",
          "skincare": 93,
          "makeup": 27
        },
        {
          "date": "2026-12-13",
          "skincare": 93,
          "makeup": 28
        },
        {
          "date": "2026-12-14",
          "skincare": 83,
          "makeup": 21
        },
        {
          "date": "2026-12-15",
          "skincare": 84,
          "makeup": 21
        },
        {
          "date": "2026-12-16",
          "skincare": 79,
          "makeup": 18
        },
        {
          "date": "2026-12-17",
          "skincare": 78,
          "makeup": 24
        },
        {
          "date": "2026-12-18",
          "skincare": 85,
          "makeup": 19
        },
        {
          "date": "2026-12-19",
          "skincare": 90,
          "makeup": 24
        },
        {
          "date": "2026-12-20",
          "skincare": 94,
          "makeup": 23
        },
        {
          "date": "2026-12-21",
          "skincare": 83,
          "makeup": 21
        },
        {
          "date": "2026-12-22",
          "skincare": 83,
          "makeup": 19
        },
        {
          "date": "2026-12-23",
          "skincare": 82,
          "makeup": 20
        },
        {
          "date": "2026-12-24",
          "skincare": 72,
          "makeup": 19
        },
        {
          "date": "2026-12-25",
          "skincare": 73,
          "makeup": 17
        },
        {
          "date": "2026-12-26",
          "skincare": 81,
          "makeup": 21
        },
        {
          "date": "2026-12-27",
          "skincare": 82,
          "makeup": 20
        },
        {
          "date": "2026-12-28",
          "skincare": 80,
          "makeup": 18
        },
        {
          "date": "2026-12-29",
          "skincare": 77,
          "makeup": 19
        },
        {
          "date": "2026-12-30",
          "skincare": 74,
          "makeup": 19
        },
        {
          "date": "2026-12-31",
          "skincare": 56,
          "makeup": 19
        },
        {
          "date": "2027-01-01",
          "skincare": 73,
          "makeup": 16
        }
      ]
    }
  }
};
