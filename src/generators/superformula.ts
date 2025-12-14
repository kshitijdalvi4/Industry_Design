import * as THREE from 'three'

export interface SuperformulaParams {
  m: number
  n1: number
  n2: number
  n3: number
  a: number
  b: number
  resolution: number
  depth: number
}

export const defaultSuperformulaParams: SuperformulaParams = {
  m: 7,
  n1: 2,
  n2: 18,
  n3: 18,
  a: 1,
  b: 1,
  resolution: 128,
  depth: 2
}

export function generateSuperformula(params: SuperformulaParams): THREE.BufferGeometry {
  const { m, n1, n2, n3, a, b, resolution, depth } = params

  const geometry = new THREE.BufferGeometry()
  const vertices: number[] = []
  const indices: number[] = []

  const superformulaRadius = (theta: number): number => {
    const t1 = Math.abs(Math.cos(m * theta / 4) / a)
    const t2 = Math.abs(Math.sin(m * theta / 4) / b)
    const r = Math.pow(Math.pow(t1, n2) + Math.pow(t2, n3), -1 / n1)
    return r
  }

  for (let i = 0; i <= resolution; i++) {
    const v = i / resolution
    const theta = v * Math.PI * 2
    const r = superformulaRadius(theta)

    for (let j = 0; j <= resolution; j++) {
      const u = j / resolution
      const phi = u * Math.PI

      const scale = 1 - Math.abs(Math.sin(phi)) * 0.3
      const z = (u - 0.5) * depth * 2

      const x = r * Math.cos(theta) * Math.sin(phi) * scale
      const y = r * Math.sin(theta) * Math.sin(phi) * scale

      vertices.push(x, y, z)
    }
  }

  for (let i = 0; i < resolution; i++) {
    for (let j = 0; j < resolution; j++) {
      const a = i * (resolution + 1) + j
      const b = a + resolution + 1
      const c = a + 1
      const d = b + 1

      indices.push(a, b, c)
      indices.push(b, d, c)
    }
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  return geometry
}
