import { useMemo } from 'react'
import { generateSuperformula } from '../generators/superformula'
import { generateNACA } from '../generators/naca'
import { generateBezierSurface } from '../generators/bezier'

interface Shape3DProps {
  shapeType: 'superformula' | 'naca_airfoil' | 'bezier_surface'
  parameters: any
}

export function Shape3D({ shapeType, parameters }: Shape3DProps) {
  const geometry = useMemo(() => {
    switch (shapeType) {
      case 'superformula':
        return generateSuperformula(parameters)
      case 'naca_airfoil':
        return generateNACA(parameters)
      case 'bezier_surface':
        return generateBezierSurface(parameters)
      default:
        return generateSuperformula(parameters)
    }
  }, [shapeType, parameters])

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color="#3b82f6"
        metalness={0.6}
        roughness={0.2}
        envMapIntensity={1}
      />
    </mesh>
  )
}
