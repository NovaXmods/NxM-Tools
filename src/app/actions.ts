
'use server';

import { generateCode } from '@/ai/flows/generate-code-from-description';
import { suggestCheatMethods } from '@/ai/flows/suggest-cheat-methods';
import { z } from 'zod';

const generateCodeSchema = z.object({
  functionSignature: z.string(),
  description: z.string(),
});

export async function generateCodeAction(input: z.infer<typeof generateCodeSchema>) {
  try {
    const result = await generateCode(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate code.' };
  }
}

const suggestCheatMethodsSchema = z.object({
  gameEnvironmentDescription: z.string(),
  targetApplicationDetails: z.string(),
  desiredCheatBehavior: z.string(),
});

export async function suggestCheatMethodsAction(input: z.infer<typeof suggestCheatMethodsSchema>) {
  try {
    const result = await suggestCheatMethods(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to suggest cheat methods.' };
  }
}
