'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Info, Settings2 } from 'lucide-react'
import { enhancementModes, enhancementTechniques } from '@/config/prompts'
import { cn } from '@/lib/utils'

export default function EnhancementOptions({ options, onChange }) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleModeChange = (mode) => {
    onChange({ ...options, mode })
  }

  const handleTechniqueToggle = (technique) => {
    const techniques = options.techniques || []
    const updated = techniques.includes(technique)
      ? techniques.filter(t => t !== technique)
      : [...techniques, technique]
    onChange({ ...options, techniques: updated })
  }

  const handleTemperatureChange = (value) => {
    onChange({ ...options, temperature: value[0] })
  }

  return (
    <div className="space-y-4">
      <Card className="bg-black/50 border-green-500/20 p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-green-400">Enhancement Mode</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-gray-500" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Choose the context for your enhanced prompt</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          <RadioGroup value={options.mode} onValueChange={handleModeChange}>
            <div className="grid grid-cols-2 gap-3">
              {Object.values(enhancementModes).map((mode) => (
                <label
                  key={mode.id}
                  htmlFor={mode.id}
                  className={cn(
                    "flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all",
                    options.mode === mode.id
                      ? "bg-green-500/10 border-green-500/50 text-green-400"
                      : "bg-black/30 border-green-500/10 hover:border-green-500/30 text-gray-400"
                  )}
                >
                  <RadioGroupItem value={mode.id} id={mode.id} className="border-green-500" />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span>{mode.icon}</span>
                      <span className="font-medium">{mode.name}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{mode.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </RadioGroup>
        </div>
      </Card>

      <Card className="bg-black/50 border-green-500/20 p-6">
        <div className="space-y-4">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-lg font-semibold text-green-400">Advanced Settings</h3>
            <Settings2 className={cn(
              "h-4 w-4 text-gray-500 transition-transform",
              showAdvanced && "rotate-90"
            )} />
          </button>

          {showAdvanced && (
            <div className="space-y-6 pt-4 animate-in slide-in-from-top-2">
              <div className="space-y-4">
                <Label className="text-gray-400">Enhancement Techniques</Label>
                {Object.values(enhancementTechniques).map((technique) => (
                  <div key={technique.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">{technique.name}</p>
                      <p className="text-xs text-gray-500">{technique.description}</p>
                    </div>
                    <Switch
                      checked={options.techniques?.includes(technique.id)}
                      onCheckedChange={() => handleTechniqueToggle(technique.id)}
                      className="data-[state=checked]:bg-green-500"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-gray-400">Creativity Level</Label>
                  <span className="text-sm text-green-400">{options.temperature || 0.7}</span>
                </div>
                <Slider
                  value={[options.temperature || 0.7]}
                  onValueChange={handleTemperatureChange}
                  min={0}
                  max={1}
                  step={0.1}
                  className="[&_[role=slider]]:bg-green-500 [&_[role=slider]]:border-green-400"
                />
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Focused</span>
                  <span>Balanced</span>
                  <span>Creative</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}