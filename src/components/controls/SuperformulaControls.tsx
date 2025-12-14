import { SuperformulaParams } from '../../generators/superformula'
import { SliderControl } from './SliderControl'

interface SuperformulaControlsProps {
  parameters: SuperformulaParams
  onChange: (params: SuperformulaParams) => void
}

export function SuperformulaControls({ parameters, onChange }: SuperformulaControlsProps) {
  const updateParam = (key: keyof SuperformulaParams, value: number) => {
    onChange({ ...parameters, [key]: value })
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-3">Superformula Parameters</h3>

      <SliderControl
        label="Symmetry (m)"
        value={parameters.m}
        min={1}
        max={20}
        step={1}
        onChange={(v) => updateParam('m', v)}
      />

      <SliderControl
        label="Shape Power (n1)"
        value={parameters.n1}
        min={0.1}
        max={10}
        step={0.1}
        onChange={(v) => updateParam('n1', v)}
      />

      <SliderControl
        label="Roundness (n2)"
        value={parameters.n2}
        min={0.1}
        max={30}
        step={0.1}
        onChange={(v) => updateParam('n2', v)}
      />

      <SliderControl
        label="Complexity (n3)"
        value={parameters.n3}
        min={0.1}
        max={30}
        step={0.1}
        onChange={(v) => updateParam('n3', v)}
      />

      <SliderControl
        label="Scale A"
        value={parameters.a}
        min={0.1}
        max={2}
        step={0.1}
        onChange={(v) => updateParam('a', v)}
      />

      <SliderControl
        label="Scale B"
        value={parameters.b}
        min={0.1}
        max={2}
        step={0.1}
        onChange={(v) => updateParam('b', v)}
      />

      <SliderControl
        label="Depth"
        value={parameters.depth}
        min={0.5}
        max={5}
        step={0.1}
        onChange={(v) => updateParam('depth', v)}
      />

      <SliderControl
        label="Resolution"
        value={parameters.resolution}
        min={32}
        max={256}
        step={8}
        onChange={(v) => updateParam('resolution', v)}
      />
    </div>
  )
}
