'use server';

/**
 * @fileOverview An artisan skill recommendation AI agent.
 *
 * - artisanSkillRecommendation - A function that handles the artisan skill recommendation process.
 * - ArtisanSkillRecommendationInput - The input type for the artisanSkillRecommendation function.
 * - ArtisanSkillRecommendationOutput - The return type for the artisanSkillRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtisanSkillRecommendationInputSchema = z.object({
  projectRequirements: z.string().describe('The requirements for the project.'),
  pastRequests: z.string().optional().describe('Past requests for similar projects, if any.'),
  portfolioInformation: z.string().optional().describe('Portfolio information of artisans, if available.'),
});
export type ArtisanSkillRecommendationInput = z.infer<typeof ArtisanSkillRecommendationInputSchema>;

const ArtisanSkillRecommendationOutputSchema = z.object({
  artisanRecommendations: z.array(z.string()).describe('A list of recommended artisans based on the project requirements.'),
});
export type ArtisanSkillRecommendationOutput = z.infer<typeof ArtisanSkillRecommendationOutputSchema>;

export async function artisanSkillRecommendation(input: ArtisanSkillRecommendationInput): Promise<ArtisanSkillRecommendationOutput> {
  return artisanSkillRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'artisanSkillRecommendationPrompt',
  input: {schema: ArtisanSkillRecommendationInputSchema},
  output: {schema: ArtisanSkillRecommendationOutputSchema},
  prompt: `You are an AI assistant designed to recommend suitable artisans from the Artsan Skills Afriq ecosystem based on project requirements.

  Given the following project requirements, recommend a list of artisans who would be a good fit for the job.

  Project Requirements: {{{projectRequirements}}}

  {% if pastRequests %}Past Requests: {{{pastRequests}}}{% endif %}

  {% if portfolioInformation %}Portfolio Information: {{{portfolioInformation}}}{% endif %}

  Please provide a list of artisan recommendations.
  Ensure that your output is a valid JSON array of strings. Do not include any additional text or explanations. Just artisan names.
  `,
});

const artisanSkillRecommendationFlow = ai.defineFlow(
  {
    name: 'artisanSkillRecommendationFlow',
    inputSchema: ArtisanSkillRecommendationInputSchema,
    outputSchema: ArtisanSkillRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
