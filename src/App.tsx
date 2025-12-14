import { useState } from 'react'
import { Viewport } from './components/Viewport'
import { ControlPanel } from './components/ControlPanel'
import { Header } from './components/Header'
import { LoadModal } from './components/LoadModal'
import { supabase, Design } from './lib/supabase'
import { defaultSuperformulaParams } from './generators/superformula'
import { defaultNACAParams } from './generators/naca'
import { defaultBezierParams } from './generators/bezier'
import { exportToSTL, exportToOBJ } from './utils/export'
import { generateSuperformula } from './generators/superformula'
import { generateNACA } from './generators/naca'
import { generateBezierSurface } from './generators/bezier'

function App() {
  const [shapeType, setShapeType] = useState<'superformula' | 'naca_airfoil' | 'bezier_surface'>('superformula')
  const [parameters, setParameters] = useState<any>(defaultSuperformulaParams)
  const [designName, setDesignName] = useState('My Design')
  const [loadModalOpen, setLoadModalOpen] = useState(false)
  const [currentDesignId, setCurrentDesignId] = useState<string | null>(null)

  const handleShapeTypeChange = (newType: 'superformula' | 'naca_airfoil' | 'bezier_surface') => {
    setShapeType(newType)
    switch (newType) {
      case 'superformula':
        setParameters(defaultSuperformulaParams)
        break
      case 'naca_airfoil':
        setParameters(defaultNACAParams)
        break
      case 'bezier_surface':
        setParameters(defaultBezierParams)
        break
    }
  }

  const handleSave = async () => {
    const designData = {
      name: designName,
      shape_type: shapeType,
      parameters: parameters
    }

    if (currentDesignId) {
      const { error } = await supabase
        .from('designs')
        .update({ ...designData, updated_at: new Date().toISOString() })
        .eq('id', currentDesignId)

      if (!error) {
        alert('Design updated successfully!')
      }
    } else {
      const { data, error } = await supabase
        .from('designs')
        .insert([designData])
        .select()
        .maybeSingle()

      if (!error && data) {
        setCurrentDesignId(data.id)
        alert('Design saved successfully!')
      }
    }
  }

  const handleLoad = (design: Design) => {
    setDesignName(design.name)
    setShapeType(design.shape_type)
    setParameters(design.parameters)
    setCurrentDesignId(design.id)
  }

  const handleNewDesign = () => {
    setDesignName('My Design')
    setShapeType('superformula')
    setParameters(defaultSuperformulaParams)
    setCurrentDesignId(null)
  }

  const handleExport = (format: 'stl' | 'obj') => {
    let geometry
    switch (shapeType) {
      case 'superformula':
        geometry = generateSuperformula(parameters)
        break
      case 'naca_airfoil':
        geometry = generateNACA(parameters)
        break
      case 'bezier_surface':
        geometry = generateBezierSurface(parameters)
        break
    }

    const filename = `${designName.replace(/\s+/g, '_')}.${format}`

    if (format === 'stl') {
      exportToSTL(geometry, filename)
    } else {
      exportToOBJ(geometry, filename)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-slate-900">
      <Header
        onNewDesign={handleNewDesign}
        onLoadDesign={() => setLoadModalOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1">
          <Viewport shapeType={shapeType} parameters={parameters} />
        </div>

        <ControlPanel
          shapeType={shapeType}
          parameters={parameters}
          onParametersChange={setParameters}
          onShapeTypeChange={handleShapeTypeChange}
          onSave={handleSave}
          onExport={handleExport}
          designName={designName}
          onNameChange={setDesignName}
        />
      </div>

      <LoadModal
        isOpen={loadModalOpen}
        onClose={() => setLoadModalOpen(false)}
        onLoad={handleLoad}
      />
    </div>
  )
}

export default App
