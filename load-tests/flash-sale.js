import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    flash_sale: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 100 },
        { duration: '30s', target: 500 },
        { duration: '1m', target: 5000 },
        { duration: '30s', target: 5000 },
        { duration: '10s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
  // 1. 대기열 진입
  const queueRes = http.post(`${BASE_URL}/api/v1/queue/enter`, JSON.stringify({
    productId: 1,
    userId: __VU,
  }), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(queueRes, {
    'queue enter status is 200': (r) => r.status === 200,
  });

  sleep(1);

  // 2. 순번 확인
  const positionRes = http.get(`${BASE_URL}/api/v1/queue/position?productId=1&userId=${__VU}`);

  check(positionRes, {
    'position check status is 200': (r) => r.status === 200,
  });

  sleep(1);
}
