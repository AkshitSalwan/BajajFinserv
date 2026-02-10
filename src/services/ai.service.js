/**
 * AI service
 * Integrates with Google Gemini API for one-word responses
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Get one-word AI response
 * @param {string} question - User question
 * @returns {Promise<string>} - One-word response from Gemini
 * @throws {Error} - If API call fails or response is invalid
 */
const getAiResponse = async (question) => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable not configured');
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `${question}\n\nRespond with exactly one word only. Do not provide explanations or multiple words. Just one word.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    
    if (!response || !response.text()) {
      throw new Error('No response from Gemini API');
    }

    // Extract and clean the response
    let text = response.text().trim();
    
    // Remove any punctuation and take the first word
    text = text.replace(/[.,!?;:'"]/g, '').trim();
    
    // If still multiple words, take the first one
    const words = text.split(/\s+/);
    const firstWord = words[0];

    if (!firstWord) {
      throw new Error('Invalid response from Gemini API');
    }

    return firstWord.toLowerCase();
  } catch (error) {
    if (error.message.includes('API key') || error.message.includes('authentication')) {
      throw new Error('Gemini API authentication failed');
    } else if (error.message.includes('429') || error.message.includes('quota')) {
      throw new Error('Gemini API rate limit exceeded');
    } else if (error.message.includes('timeout') || error.message.includes('DEADLINE')) {
      throw new Error('Gemini API request timeout');
    } else {
      throw new Error(`Gemini API error: ${error.message}`);
    }
  }
};

module.exports = {
  getAiResponse
};
