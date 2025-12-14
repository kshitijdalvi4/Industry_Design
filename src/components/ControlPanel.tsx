import { useState } from 'react'
import { SuperformulaControls } from './controls/SuperformulaControls'
import { NACAControls } from './controls/NACAControls'
import { BezierControls } from './controls/BezierControls'

interface ControlPanelProps {
  shapeType: 'superformula' | 'naca_airfoil' | 'bezier_surface'
  parameters: any
  onParametersChange: (params: any) => void
  onShapeTypeChange: (type: 'superformula' | 'naca_airfoil' | 'bezier_surface') => void
  onSave: () => void
  onExport: (format: 'stl' | 'obj') => void
  designName: string
  onNameChange: (name: string) => void
}

export function ControlPanel({
  shapeType,
  parameters,
  onParametersChange,
  onShapeTypeChange,
  onSave,
  onExport,
  designName,
  onNameChange
}: ControlPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className={`bg-slate-800 border-l border-slate-700 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-12' : 'w-80'}`}>
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="p-3 hover:bg-slate-700 transition-colors border-b border-slate-700 text-slate-300"
      >
        {isCollapsed ? '→' : '←'}
      </button>

      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Design Name
            </label>
            <input
              type="text"
              value={designName}
              onChange={(e) => onNameChange(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="My Design"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Shape Type
            </label>
            <select
              value={shapeType}
              onChange={(e) => onShapeTypeChange(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="superformula">Superformula</option>
              <option value="naca_airfoil">NACA Airfoil</option>
              <option value="bezier_surface">Bézier Surface</option>
            </select>
          </div>

          <div className="border-t border-slate-700 pt-4">
            {shapeType === 'superformula' && (
              <SuperformulaControls
                parameters={parameters}
                onChange={onParametersChange}
              />
            )}
            {shapeType === 'naca_airfoil' && (
              <NACAControls
                parameters={parameters}
                onChange={onParametersChange}
              />
            )}
            {shapeType === 'bezier_surface' && (
              <BezierControls
                parameters={parameters}
                onChange={onParametersChange}
              />
            )}
          </div>

          <div className="border-t border-slate-700 pt-4 space-y-2">
            <button
              onClick={onSave}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Design
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => onExport('stl')}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                Export STL
              </button>
              <button
                onClick={() => onExport('obj')}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                Export OBJ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
