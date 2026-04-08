export interface GeminiResponse {
  text: string;
  error?: string;
}

export async function callGemini(prompt: string): Promise<string> {
  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to call Gemini API');
    }

    const data: GeminiResponse = await response.json();
    return data.text;
  } catch (error) {
    console.error('Gemini Service Error:', error);
    throw error;
  }
}

/**
 * Pronunciation scoring using Gemini
 */
export async function getPronunciationFeedback(target: string, spoken: string): Promise<{ score: number; feedback: string }> {
  const prompt = `
    Evaluate the pronunciation of the English word "${target}".
    The student said: "${spoken}".
    Provide a score from 0 to 100 based on how close the spoken word is to the target.
    Also provide a very short feedback (max 10 words) for a primary student.
    Return ONLY a JSON object like: {"score": 85, "feedback": "Great job! Try to say the 't' more clearly."}
  `;

  try {
    const responseText = await callGemini(prompt);
    // Clean the response if it contains markdown code blocks
    const cleaned = responseText.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error('Pronunciation Feedback Error:', error);
    // Fallback to simple logic if API fails
    return { score: 0, feedback: "I couldn't hear that clearly. Try again!" };
  }
}
