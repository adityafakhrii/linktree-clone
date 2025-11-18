'use server';
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Initialize Genkit and export the 'ai' object FIRST
export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1beta',
    }),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

// Import flows AFTER 'ai' has been exported to avoid circular dependencies
import './flows/suggest-link-title-and-description';
import './flows/optimize-link-order';
import './ai-notifications-and-insights';
