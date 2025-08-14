import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '')

export async function enhancePrompt(prompt, options = {}) {
  try {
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
    
    let jsonText = text
    
    if (text.includes('```json')) {
      jsonText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '')
    } else if (text.includes('```')) {
      jsonText = text.replace(/```\n?/g, '')
    }
    
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0])
        return parsed.versions || []
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError)
      }
    }
    
    return [{
      enhanced: prompt + '\n\nPlease provide a detailed, comprehensive response with specific examples and actionable insights.',
      technique: 'standard enhancement',
      improvements: ['Added request for detail', 'Added request for examples', 'Made more actionable'],
      score: 75
    }]
  } catch (error) {
    console.error('Gemini API Error:', error)
    throw new Error('Failed to enhance prompt. Please try again.')
  }
}