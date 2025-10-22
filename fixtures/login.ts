import { test as base } from '@playwright/test';
import loginPayload from '../data/payload/login.json';

type MyFixtures = {
  token: string;
};

export const test = base.extend<MyFixtures>({
  token: async ({ request }, use) => {
    const response = await request.post(process.env.ENDPOINT_LOGIN!, {
      data: loginPayload,
    });
    const { token } = await response.json();
    await use(token);
  },
});

export { expect } from '@playwright/test';
