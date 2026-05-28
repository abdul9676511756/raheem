import http from 'k6/http';
import { check, sleep } from 'k6';

// Configuration
export let options = {
  stages: [
    { duration: '30s', target: 5 },   // ramp-up to 5 users in 30 seconds
    { duration: '1m', target: 10 },   // stay at 10 users for 1 minute
    { duration: '30s', target: 0 }    // ramp-down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests should be under 500ms
    http_req_failed: ['rate<0.01'],   // Less than 1% request failures
  },
};

// Test script
export default function () {
  // 1️⃣ GET request example (fetching data)
  let res1 = http.get('https://jsonplaceholder.typicode.com/posts/1');
  check(res1, {
    'GET status is 200': (r) => r.status === 200,
    'GET response time < 500ms': (r) => r.timings.duration < 500,
  });

  // 2️⃣ POST request example (creating data)
  let payload = JSON.stringify({
    name: 'Navin',
    role: 'Developer',
  });

  let params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  let res2 = http.post('https://reqres.in/api/users', payload, params);
  check(res2, {
    'POST status is 201': (r) => r.status === 201,
    'POST response time < 500ms': (r) => r.timings.duration < 500,
  });

  // Wait 1 second before next iteration (simulates real user think time)
  sleep(1);ejrfuwefhehfwehhwehjfeh
  hfbwerfbefwbevjbwefvbfbm
  
}



 