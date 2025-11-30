'use server';

import { artisanSkillRecommendation, ArtisanSkillRecommendationInput, ArtisanSkillRecommendationOutput } from '@/ai/flows/artisan-skill-recommendation';
import { generateSearchSuggestions as generateSearchSuggestionsFlow, SearchSuggestionsInput, SearchSuggestionsOutput } from '@/ai/flows/search-functionality-enhancement';
import { artisans } from '@/lib/artisans-data';
import { skills } from '@/lib/skills-data';

/**
 * Gets artisan skill recommendations based on project requirements.
 * This is a server action that can be called from client components.
 *
 * @param input - The project requirements.
 * @returns A promise that resolves to the artisan recommendations.
 */
export async function getArtisanRecommendations(input: ArtisanSkillRecommendationInput): Promise<ArtisanSkillRecommendationOutput> {
  try {
    // In a real application, you might augment this with more dynamic data
    // from your database, like artisan portfolios.
    const portfolioInformation = artisans.map(a => `Artisan: ${a.name}, Skill: ${a.skill}, Location: ${a.location}`).join('; ');
    
    const augmentedInput: ArtisanSkillRecommendationInput = {
      ...input,
      portfolioInformation,
    };

    const recommendations = await artisanSkillRecommendation(augmentedInput);
    return recommendations;
  } catch (error) {
    console.error('Error in getArtisanRecommendations:', error);
    // Return a structured error or re-throw
    throw new Error('Failed to get artisan recommendations.');
  }
}

/**
 * Generates search suggestions based on a user's query.
 * This is a server action that can be called from client components.
 *
 * @param input - The search query and other context.
 * @returns A promise that resolves to the search suggestions.
 */
export async function generateSearchSuggestions(input: SearchSuggestionsInput): Promise<SearchSuggestionsOutput> {
  try {
    // In a real application, pastQueries might come from user history
    const augmentedInput: SearchSuggestionsInput = {
      ...input,
      availableSkills: skills.map(s => s.name),
      pastQueries: ['wood carving', 'leather bags', 'african print dresses'],
    };
    const suggestions = await generateSearchSuggestionsFlow(augmentedInput);
    return suggestions;
  } catch (error) {
    console.error('Error in generateSearchSuggestions:', error);
    throw new Error('Failed to generate search suggestions.');
  }
}
