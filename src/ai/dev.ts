import { config } from 'dotenv';
config();

// Important: This must be the first import
import { genkit, type Plugin } from 'genkit';

import { googleAI } from '@genkit-ai/google-genai';

import * as aiNotificationsAndInsights from './ai-notifications-and-insights';
import * as optimizeLinkOrder from './flows/optimize-link-order';
import * as suggestLinkTitleAndDescription from './flows/suggest-link-title-and-description';

constMockPlugin: Plugin = {
  name: 'mock',
  define: (register) => {
    Object.values(aiNotificationsAndInsights).forEach(register);
    Object.values(optimizeLinkOrder).forEach(register);
    Object.values(suggestLinkTitleAndDescription).forEach(register);
  },
};

genkit({
  plugins: [googleAI(), constMockPlugin],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
