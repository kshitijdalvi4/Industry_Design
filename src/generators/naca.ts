import * as THREE from 'three'

export interface NACAParams {
  digits: string
  chord: number
  segments: number
  span: number
  spanSegments: number
}

export const defaultNACAParams: NACAParams = {
  digits: '2412',
  chord: 2,
  segments: 100,
  span: 3,
  spanSegments: 30
}

export function generateNACA(params: NACAParams): THREE.BufferGeometry {
  const { digits, chord, segments, span, spanSegments } = params

  const m = parseInt(digits[0]) / 100
  const p = parseInt(digits[1]) / 10
  const t = parseInt(digits.substring(2)) / 100

  const geometry = new THREE.BufferGeometry()
  const vertices: number[] = []
  const indices: number[] = []

  const getThickness = (x: number): number => {
    return 5 * t * (
      0.2969 * Math.sqrt(x) -
      0.1260 * x -
      0.3516 * x * x +
      0.2843 * x * x * x -
      0.1015 * x * x * x * x
    )
  }

  const getCamber = (x: number): number => {
    if (p === 0) return 0

    if (x < p) {
      return m / (p * p) * (2 * p * x - x * x)
    } else {
      return m / ((1 - p) * (1 - p)) * ((1 - 2 * p) + 2 * p * x - x * x)
    }
  }

  for (let i = 0; i <= spanSegments; i++) {
    const z = (i / spanSegments - 0.5) * span
    const taper = 1 - Math.abs(z / span) * 0.4

    for (let j = 0; j <= segments; j++) {
      const x = j / segments
      const yc = getCamber(x)
      const yt = getThickness(x)

      const xScaled = x * chord * taper
      const yUpper = (yc + yt) * chord * taper
      const yLower = (yc - yt) * chord * taper

      vertices.push(xScaled, yUpper, z)
      vertices.push(xScaled, yLower, z)
    }
  }

  for (let i = 0; i < spanSegments; i++) {
    for (let j = 0; j < segments; j++) {
      const row = i * (segments + 1) * 2
      const nextRow = (i + 1) * (segments + 1) * 2

      const a1 = row + j * 2
      const b1 = nextRow + j * 2
      const c1 = row + (j + 1) * 2
      const d1 = nextRow + (j + 1) * 2

      indices.push(a1, b1, c1)
      indices.push(b1, d1, c1)

      const a2 = a1 + 1
      const b2 = b1 + 1
      const c2 = c1 + 1
      const d2 = d1 + 1

      indices.push(a2, c2, b2)
      indices.push(b2, c2, d2)
    }
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()

  return geometry
}
