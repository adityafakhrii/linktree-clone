'use server';

import {
  optimizeLinkOrder as optimizeLinkOrderFlow,
  type OptimizeLinkOrderInput,
} from '@/ai/flows/optimize-link-order';
import {
  suggestLinkTitleAndDescription as suggestTitleFlow,
  type SuggestLinkTitleAndDescriptionInput,
} from '@/ai/flows/suggest-link-title-and-description';

export async function suggestLinkTitleAndDescription(
  input: SuggestLinkTitleAndDescriptionInput
) {
  // Here you could add validation, authentication, etc.
  return await suggestTitleFlow(input);
}

export async function optimizeLinkOrder(input: OptimizeLinkOrderInput) {
  // Here you could add validation, authentication, etc.
  return await optimizeLinkOrderFlow(input);
}
