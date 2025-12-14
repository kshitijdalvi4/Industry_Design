import { NACAParams } from '../../generators/naca'
import { SliderControl } from './SliderControl'

interface NACAControlsProps {
  parameters: NACAParams
  onChange: (params: NACAParams) => void
}

export function NACAControls({ parameters, onChange }: NACAControlsProps) {
  const updateParam = (key: keyof NACAParams, value: any) => {
    onChange({ ...parameters, [key]: value })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-3">NACA Airfoil Parameters</h3>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          NACA Digits
        </label>
        <input
          type="text"
          value={parameters.digits}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, '').slice(0, 4)
            if (val.length === 4) {
              updateParam('digits', val)
            }
          }}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="2412"
          maxLength={4}
        />
        <p className="text-xs text-slate-400 mt-1">
          4-digit code (e.g., 2412 for classic airfoil)
        </p>
      </div>

      <SliderControl
        label="Chord Length"
        value={parameters.chord}
        min={0.5}
        max={5}
        step={0.1}
        onChange={(v) => updateParam('chord', v)}
      />

      <SliderControl
        label="Wingspan"
        value={parameters.span}
        min={1}
        max={10}
        step={0.1}
        onChange={(v) => updateParam('span', v)}
      />

      <SliderControl
        label="Profile Segments"
        value={parameters.segments}
        min={20}
        max={200}
        step={10}
        onChange={(v) => updateParam('segments', v)}
      />

      <SliderControl
        label="Span Segments"
        value={parameters.spanSegments}
        min={10}
        max={100}
        step={5}
        onChange={(v) => updateParam('spanSegments', v)}
      />
    </div>
  )
}
