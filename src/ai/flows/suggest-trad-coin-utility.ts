'use server';

/**
 * @fileOverview An AI tool that suggests new and innovative ways to add utility to TradCoin, including tokenomics suggestions.
 *
 * - suggestTradCoinUtility - A function that suggests new and innovative ways to add utility to TradCoin.
 * - SuggestTradCoinUtilityInput - The input type for the suggestTradCoinUtility function.
 * - SuggestTradCoinUtilityOutput - The return type for the suggestTradCoinUtility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTradCoinUtilityInputSchema = z.object({
  blockchainConcepts: z
    .string()
    .describe(
      'A detailed description of the blockchain concepts and technologies to consider for TradCoin utility, including consensus mechanisms, smart contracts, interoperability solutions, and DeFi primitives.'
    ),
  tradintaDescription: z
    .string()
    .describe(
      'A detailed description of the Tradinta platform, its B2B marketplace, and its role in connecting African manufacturers with buyers.'
    ),
  tokenUtilityGoals: z
    .string()
    .describe(
      'The specific goals for TradCoin utility, such as incentivizing platform participation, facilitating transactions, rewarding quality, and providing a tangible stake in the ecosystem.'
    ),
});
export type SuggestTradCoinUtilityInput = z.infer<typeof SuggestTradCoinUtilityInputSchema>;

const SuggestTradCoinUtilityOutputSchema = z.object({
  suggestedUtilities: z
    .string()
    .describe(
      'A list of new and innovative ways to add utility to TradCoin, including tokenomics suggestions, based on the provided information.'
    ),
});
export type SuggestTradCoinUtilityOutput = z.infer<typeof SuggestTradCoinUtilityOutputSchema>;

export async function suggestTradCoinUtility(input: SuggestTradCoinUtilityInput): Promise<SuggestTradCoinUtilityOutput> {
  return suggestTradCoinUtilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTradCoinUtilityPrompt',
  input: {schema: SuggestTradCoinUtilityInputSchema},
  output: {schema: SuggestTradCoinUtilityOutputSchema},
  prompt: `You are an expert in blockchain technology, tokenomics, and the Tradinta platform.

Based on the provided information, suggest new and innovative ways to add utility to TradCoin, including tokenomics suggestions.

Blockchain Concepts: {{{blockchainConcepts}}}
Tradinta Description: {{{tradintaDescription}}}
Token Utility Goals: {{{tokenUtilityGoals}}}

Consider the following:

*   How can TradCoin incentivize participation on the Tradinta platform?
*   How can TradCoin facilitate transactions and reduce friction for buyers and sellers?
*   How can TradCoin reward quality and build trust within the ecosystem?
*   How can TradCoin provide users with a tangible stake in the ecosystem's growth?
*   Suggest tokenomics and other super utility ideas.

Output your suggestions in a detailed and well-structured format.
`,
});

const suggestTradCoinUtilityFlow = ai.defineFlow(
  {
    name: 'suggestTradCoinUtilityFlow',
    inputSchema: SuggestTradCoinUtilityInputSchema,
    outputSchema: SuggestTradCoinUtilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
