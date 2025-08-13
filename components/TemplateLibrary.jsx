'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Search, 
  Filter, 
  Star, 
  Copy, 
  ExternalLink,
  BookOpen,
  Code,
  Briefcase,
  Palette,
  GraduationCap,
  TrendingUp
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const templates = [
  {
    id: 1,
    name: "Product Description Writer",
    category: "business",
    icon: Briefcase,
    description: "Generate compelling product descriptions that convert",
    template: "Write a compelling product description for [PRODUCT NAME]. Include key features, benefits, and a call to action. Target audience: [AUDIENCE]. Tone: [TONE]. Length: [LENGTH] words.",
    tags: ["e-commerce", "marketing", "sales"],
    uses: 1234,
    rating: 4.8
  },
  {
    id: 2,
    name: "Code Documentation",
    category: "technical",
    icon: Code,
    description: "Create comprehensive code documentation",
    template: "Document the following code with clear explanations. Include: 1) Purpose and functionality 2) Parameters/inputs 3) Return values 4) Usage examples 5) Edge cases. Code: [CODE]",
    tags: ["programming", "documentation", "technical"],
    uses: 892,
    rating: 4.9
  },
  {
    id: 3,
    name: "Creative Story Starter",
    category: "creative",
    icon: Palette,
    description: "Generate engaging story beginnings",
    template: "Create an engaging opening for a [GENRE] story. Setting: [SETTING]. Main character: [CHARACTER]. Conflict hint: [CONFLICT]. Write in [STYLE] style. Length: [LENGTH] paragraphs.",
    tags: ["creative writing", "fiction", "storytelling"],
    uses: 756,
    rating: 4.7
  },
  {
    id: 4,
    name: "Academic Essay Outline",
    category: "academic",
    icon: GraduationCap,
    description: "Structure academic essays effectively",
    template: "Create a detailed outline for an academic essay on [TOPIC]. Include: thesis statement, [NUMBER] main arguments with supporting evidence, counterarguments, and conclusion. Academic level: [LEVEL].",
    tags: ["education", "research", "writing"],
    uses: 1567,
    rating: 4.6
  },
  {
    id: 5,
    name: "Data Analysis Report",
    category: "technical",
    icon: TrendingUp,
    description: "Generate data analysis reports",
    template: "Analyze the following data and provide insights: [DATA]. Include: 1) Key findings 2) Trends and patterns 3) Statistical significance 4) Recommendations 5) Visual representation suggestions.",
    tags: ["data", "analytics", "reporting"],
    uses: 423,
    rating: 4.8
  }
]

export default function TemplateLibrary({ onSelectTemplate }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const categories = [
    { id: 'all', name: 'All', count: templates.length },
    { id: 'business', name: 'Business', count: 2 },
    { id: 'technical', name: 'Technical', count: 2 },
    { id: 'creative', name: 'Creative', count: 1 },
    { id: 'academic', name: 'Academic', count: 1 },
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleUseTemplate = (template) => {
    onSelectTemplate(template.template)
    toast.success(`Template "${template.name}" loaded`)
  }

  const handleCopyTemplate = async (template) => {
    await navigator.clipboard.writeText(template.template)
    toast.success('Template copied to clipboard')
  }

  return (
    <Card className="glass border-white/[0.08] overflow-hidden h-full">
      <div className="border-b border-white/[0.08] p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-amber-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Template Library</h2>
              <p className="text-xs text-neutral-500">Pre-built prompts for common tasks</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="pl-9 bg-white/[0.02] border-white/[0.08] text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                  selectedCategory === category.id
                    ? "bg-indigo-500/20 text-indigo-400"
                    : "bg-white/5 text-neutral-400 hover:bg-white/10"
                )}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      <ScrollArea className="h-[500px]">
        <div className="p-4 space-y-3">
          {filteredTemplates.map(template => {
            const Icon = template.icon
            return (
              <div
                key={template.id}
                className={cn(
                  "p-4 rounded-lg border transition-all cursor-pointer",
                  selectedTemplate?.id === template.id
                    ? "bg-indigo-500/10 border-indigo-500/30"
                    : "bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.04]"
                )}
                onClick={() => setSelectedTemplate(template)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start space-x-3">
                    <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center mt-0.5">
                      <Icon className="h-4 w-4 text-neutral-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-white mb-1">{template.name}</h3>
                      <p className="text-xs text-neutral-500 mb-2">{template.description}</p>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {template.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs py-0 px-1.5">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-neutral-500">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                          <span>{template.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{template.uses} uses</span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedTemplate?.id === template.id && (
                  <div className="mt-3 pt-3 border-t border-white/[0.08] space-y-3">
                    <div className="p-3 rounded bg-black/30 border border-white/[0.05]">
                      <code className="text-xs text-neutral-400 font-mono">
                        {template.template}
                      </code>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleUseTemplate(template)}
                        className="flex-1 gradient-main text-white hover:opacity-90"
                      >
                        <ExternalLink className="h-3 w-3 mr-2" />
                        Use Template
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCopyTemplate(template)}
                        className="border-white/10"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </ScrollArea>
    </Card>
  )
}