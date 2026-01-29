import axios from 'axios';
import { FTC_SYSTEM_PROMPT } from '../prompts/ftcSystemPrompt.js';

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL = 'claude-3-5-sonnet-20241022';

export async function getAIResponse(userQuestion) {
  try {
    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: CLAUDE_MODEL,
        max_tokens: 1024,
        system: FTC_SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: userQuestion
          }
        ]
      },
      {
        headers: {
          'x-api-key': process.env.CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01'
        }
      }
    );

    if (response.data.content && response.data.content.length > 0) {
      return response.data.content[0].text;
    }

    return '⚠️ No response generated. Please try your question again.';
  } catch (error) {
    console.error('Anthropic API Error:', error.response?.data || error.message);
    throw new Error('Failed to get AI response');
  }
}
