export const enhancementModes = {
  creative: {
    id: 'creative',
    name: 'Creative Writing',
    icon: '✨',
    description: 'Enhance for storytelling and creative content',
    systemPrompt: 'Transform this prompt for creative writing. Add vivid imagery, emotional depth, and narrative elements.',
  },
  technical: {
    id: 'technical',
    name: 'Technical',
    icon: '🔧',
    description: 'Optimize for technical documentation and code',
    systemPrompt: 'Enhance this prompt for technical accuracy. Add specificity, technical terms, and clear structure.',
  },
  business: {
    id: 'business',
    name: 'Business',
    icon: '💼',
    description: 'Professional business communication',
    systemPrompt: 'Transform this prompt for business context. Add professionalism, clarity, and actionable outcomes.',
  },
  academic: {
    id: 'academic',
    name: 'Academic',
    icon: '🎓',
    description: 'Academic research and writing',
    systemPrompt: 'Enhance this prompt for academic use. Add scholarly tone, research context, and analytical depth.',
  },
}

export const enhancementTechniques = {
  cot: {
    id: 'cot',
    name: 'Chain of Thought',
    description: 'Add step-by-step reasoning',
  },
  fewshot: {
    id: 'fewshot',
    name: 'Few-Shot Learning',
    description: 'Include examples for better context',
  },
  structured: {
    id: 'structured',
    name: 'Structured Output',
    description: 'Format for specific output structure',
  },
}