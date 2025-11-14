// @/app/actions.ts
'use server';

import { suggestTradCoinUtility, type SuggestTradCoinUtilityInput } from "@/ai/flows/suggest-trad-coin-utility";
import { z } from "zod";

const SuggestionSchema = z.object({
  blockchainConcepts: z.string().min(1, 'Blockchain concepts are required.'),
  tradintaDescription: z.string().min(1, 'Tradinta description is required.'),
  tokenUtilityGoals: z.string().min(20, 'Please provide more details on your token utility goals (at least 20 characters).'),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: { suggestedUtilities: string };
};


export async function getUtilitySuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validated = SuggestionSchema.safeParse({
    blockchainConcepts: formData.get('blockchainConcepts'),
    tradintaDescription: formData.get('tradintaDescription'),
    tokenUtilityGoals: formData.get('tokenUtilityGoals'),
  });

  if (!validated.success) {
    const errors = validated.error.flatten();
    return {
      message: "Error",
      fields: {
        blockchainConcepts: errors.fieldErrors.blockchainConcepts?.[0] ?? '',
        tradintaDescription: errors.fieldErrors.tradintaDescription?.[0] ?? '',
        tokenUtilityGoals: errors.fieldErrors.tokenUtilityGoals?.[0] ?? '',
      },
      issues: errors.formErrors,
    };
  }
  
  try {
    const result = await suggestTradCoinUtility(validated.data as SuggestTradCoinUtilityInput);
    return { message: "Success", data: result };
  } catch (e) {
    return {
      message: "Error",
      issues: [e instanceof Error ? e.message : "An unknown error occurred."],
    }
  }
}
