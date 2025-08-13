import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '')

export async function enhancePrompt(prompt, options = {}) {
  try {
    // Use gemini-1.5-flash for faster responses or gemini-1.5-pro for better quality
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    
    const systemPrompt = `You are a prompt enhancement expert. Your task is to improve the given prompt based on the specified mode and techniques.
    
    Mode: ${options.mode || 'creative'}
    Techniques: ${options.techniques?.join(', ') || 'none'}
    Temperature: ${options.temperature || 0.7}
    
    Original Prompt: "${prompt}"
    
    Please provide 3 enhanced versions of this prompt. For each version:
    1. Apply different enhancement strategies
    2. Make it more specific and actionable
    3. Add relevant context and structure
    4. Ensure clarity and effectiveness
    
    Format your response as JSON:
    {
      "versions": [
        {
          "enhanced": "enhanced prompt text",
          "technique": "technique used",
          "improvements": ["improvement 1", "improvement 2"],
          "score": 85
        }
      ]
    }`

    const result = await model.generateContent(systemPrompt)
    const response = await result.response
    const text = response.text()
    
    // Parse JSON response - handle markdown code blocks
    let jsonText = text
    
    // Remove markdown code blocks if present
    if (text.includes('```json')) {
      jsonText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '')
    } else if (text.includes('```')) {
      jsonText = text.replace(/```\n?/g, '')
    }
    
    // Try to find JSON object in the response
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0])
        return parsed.versions || []
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError)
      }
    }
    
    // Fallback if JSON parsing fails - create a simple enhanced version
    return [{
      enhanced: prompt + '\n\nPlease provide a detailed, comprehensive response with specific examples and actionable insights.',
      technique: 'standard enhancement',
      improvements: ['Added request for detail', 'Added request for examples', 'Made more actionable'],
      score: 75
    }]
  } catch (error) {
    console.error('Gemini API Error:', error)
    
    // Provide more specific error messages
    if (error.message?.includes('API key')) {
      throw new Error('Invalid API key. Please check your Gemini API key.')
    } else if (error.message?.includes('quota')) {
      throw new Error('API quota exceeded. Please try again later.')
    }
    
    throw new Error('Failed to enhance prompt. Please try again.')
  }
}

// Function to list available models (useful for debugging)
export async function listAvailableModels() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    console.log('Available models:', model)
  } catch (error) {
    console.error('Error listing models:', error)
  }
}