'use server';

/**
 * @fileOverview Implements the search functionality enhancement flow to provide search suggestions.
 *
 * - generateSearchSuggestions - A function that generates search suggestions based on a query.
 * - SearchSuggestionsInput - The input type for the generateSearchSuggestions function.
 * - SearchSuggestionsOutput - The return type for the generateSearchSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchSuggestionsInputSchema = z.object({
  query: z.string().describe('The search query provided by the user.'),
  availableSkills: z.array(z.string()).optional().describe('A list of available skills to suggest from.'),
  pastQueries: z.array(z.string()).optional().describe('A list of past search queries to use for suggestions.'),
});

export type SearchSuggestionsInput = z.infer<typeof SearchSuggestionsInputSchema>;

const SearchSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of search suggestions based on the query.'),
});

export type SearchSuggestionsOutput = z.infer<typeof SearchSuggestionsOutputSchema>;

export async function generateSearchSuggestions(input: SearchSuggestionsInput): Promise<SearchSuggestionsOutput> {
  return searchSuggestionsFlow(input);
}

const searchSuggestionsPrompt = ai.definePrompt({
  name: 'searchSuggestionsPrompt',
  input: {schema: SearchSuggestionsInputSchema},
  output: {schema: SearchSuggestionsOutputSchema},
  prompt: `You are an AI assistant helping users find artisans and skills on Artsan Skills Afriq. Given a user's search query, you will provide a list of search suggestions to help them find what they are looking for faster.

Consider the following information when generating suggestions:

*   Available Skills: {{{availableSkills}}}
*   Past Queries: {{{pastQueries}}}

Based on this information, generate a list of relevant and helpful search suggestions for the query: {{{query}}}.

The suggestions should be tailored to the user's query and should help them narrow down their search. Do not repeat the original query in the suggestions.

Output suggestions in JSON format adhering to the schema. Each suggestion should be a string.
`,
});

const searchSuggestionsFlow = ai.defineFlow(
  {
    name: 'searchSuggestionsFlow',
    inputSchema: SearchSuggestionsInputSchema,
    outputSchema: SearchSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await searchSuggestionsPrompt(input);
    return output!;
  }
);
