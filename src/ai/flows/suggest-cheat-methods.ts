'use server';

/**
 * @fileOverview AI-powered cheat method suggestion and injection flow.
 *
 * - suggestCheatMethods - A function that suggests and injects optimal cheat methods into the target application.
 * - SuggestCheatMethodsInput - The input type for the suggestCheatMethods function.
 * - SuggestCheatMethodsOutput - The return type for the suggestCheatMethods function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCheatMethodsInputSchema = z.object({
  gameEnvironmentDescription: z
    .string()
    .describe('Detailed description of the game environment, including game mechanics, anti-cheat measures, and recent updates.'),
  targetApplicationDetails: z
    .string()
    .describe('Technical details of the target application, such as architecture, SDK version, and known vulnerabilities.'),
  desiredCheatBehavior: z
    .string()
    .describe('A plain English description of the desired cheat behavior.'),
});
export type SuggestCheatMethodsInput = z.infer<typeof SuggestCheatMethodsInputSchema>;

const SuggestCheatMethodsOutputSchema = z.object({
  suggestedCheatMethods: z
    .array(z.string())
    .describe('A list of suggested cheat methods, tailored to the game environment and desired behavior.'),
  injectionInstructions: z
    .string()
    .describe('Detailed instructions for injecting the suggested cheat methods into the target application.'),
  riskAssessment: z
    .string()
    .describe('An assessment of the risks associated with each cheat method, including the likelihood of detection and potential consequences.'),
});
export type SuggestCheatMethodsOutput = z.infer<typeof SuggestCheatMethodsOutputSchema>;

export async function suggestCheatMethods(input: SuggestCheatMethodsInput): Promise<SuggestCheatMethodsOutput> {
  return suggestCheatMethodsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCheatMethodsPrompt',
  input: {schema: SuggestCheatMethodsInputSchema},
  output: {schema: SuggestCheatMethodsOutputSchema},
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
  prompt: `You are an AI agent specializing in suggesting and injecting optimal cheat methods into target applications, adapting to the game\'s environment.

  Based on the game environment description, target application details, and desired cheat behavior, suggest a list of optimal cheat methods and provide detailed injection instructions and a risk assessment for each method.

  Game Environment Description: {{{gameEnvironmentDescription}}}
  Target Application Details: {{{targetApplicationDetails}}}
  Desired Cheat Behavior: {{{desiredCheatBehavior}}}

  Provide the suggested cheat methods, injection instructions, and risk assessment in a clear and concise manner.
  `,
});

const suggestCheatMethodsFlow = ai.defineFlow(
  {
    name: 'suggestCheatMethodsFlow',
    inputSchema: SuggestCheatMethodsInputSchema,
    outputSchema: SuggestCheatMethodsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
