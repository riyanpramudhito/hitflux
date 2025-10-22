import { defineConfig } from "@playwright/test";
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: "./test",
  timeout: 30 * 1000,
  retries: 1,
  projects: [
    {
      name: 'staging',
      use: {
        baseURL: process.env.BASE_URL_STAGING,
        extraHTTPHeaders: {
          "Content-Type": "application/json",
        },
      },
    },
    {
      name: 'preprod',
      use: {
        baseURL: process.env.BASE_URL_PREPROD,
        extraHTTPHeaders: {
          "Content-Type": "application/json",
        },
      },
      
    },
    {
      name: 'prod',
      use: {
        baseURL: process.env.BASE_URL_PROD,
        extraHTTPHeaders: {
          "Content-Type": "application/json",
        },
      },
    },
  ],
});
