import '../utils/env_loader';
import { test, expect } from '../fixtures/login'; // Import the extended test from the fixture

test.describe('Get Dashboard', () => {
  test('should be able to get dashboard', async ({ request, token }) => {
    const response = await request.get(process.env.ENDPOINT_GET_DASHBOARD!, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    expect(response.ok()).toBeTruthy();
    const GetDashboard = await response.json();
    expect(GetDashboard).toBeDefined();
    // Add more assertions here based on the expected structure of GetDashboard
  });
});
