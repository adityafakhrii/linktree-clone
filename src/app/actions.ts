'use server';

import {
  optimizeLinkOrderFlow,
  type OptimizeLinkOrderInput,
} from '@/ai/flows/optimize-link-order';
import {
  suggestLinkTitleAndDescriptionFlow,
  type SuggestLinkTitleAndDescriptionInput,
} from '@/ai/flows/suggest-link-title-and-description';

// This file is the single source of truth for all Server Actions.
// It imports the AI flows and exports async functions that call them.
// This avoids circular dependencies that were causing the "Cannot access 'ai' before initialization" error.

export async function suggestLinkTitleAndDescription(
  input: SuggestLinkTitleAndDescriptionInput
) {
  return await suggestLinkTitleAndDescriptionFlow(input);
}

export async function optimizeLinkOrder(input: OptimizeLinkOrderInput) {
  return await optimizeLinkOrderFlow(input);
}
