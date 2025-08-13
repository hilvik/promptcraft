import { create } from 'zustand'

const usePromptStore = create((set) => ({
  currentPrompt: '',
  enhancedPrompts: [],
  enhancementOptions: {
    mode: 'creative',
    techniques: [],
    temperature: 0.7,
  },
  isLoading: false,
  error: null,

  setCurrentPrompt: (prompt) => set({ currentPrompt: prompt }),
  
  setEnhancedPrompts: (prompts) => set({ enhancedPrompts: prompts }),
  
  setEnhancementOptions: (options) => set({ enhancementOptions: options }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  addToHistory: (entry) => set((state) => ({
    history: [...(state.history || []), entry]
  })),
  
  clearResults: () => set({ enhancedPrompts: [], error: null }),
}))

export default usePromptStore