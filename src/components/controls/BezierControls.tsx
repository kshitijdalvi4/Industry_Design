import { BezierParams } from '../../generators/bezier'
import { SliderControl } from './SliderControl'

interface BezierControlsProps {
  parameters: BezierParams
  onChange: (params: BezierParams) => void
}

export function BezierControls({ parameters, onChange }: BezierControlsProps) {
  const updateResolution = (key: 'uResolution' | 'vResolution', value: number) => {
    onChange({ ...parameters, [key]: value })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-3">Bézier Surface Parameters</h3>

      <SliderControl
        label="U Resolution"
        value={parameters.uResolution}
        min={10}
        max={100}
        step={5}
        onChange={(v) => updateResolution('uResolution', v)}
      />

      <SliderControl
        label="V Resolution"
        value={parameters.vResolution}
        min={10}
        max={100}
        step={5}
        onChange={(v) => updateResolution('vResolution', v)}
      />

      <div className="text-sm text-slate-400 mt-4 p-3 bg-slate-700/50 rounded-lg">
        <p className="font-medium mb-2">Control Points</p>
        <p>4x4 Bézier patch with preset aerodynamic curve</p>
        <p className="mt-2 text-xs">Advanced control point editing coming soon</p>
      </div>
    </div>
  )
}
