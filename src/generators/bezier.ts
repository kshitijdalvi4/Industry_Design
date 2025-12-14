import * as THREE from 'three'

export interface BezierParams {
  controlPoints: number[][]
  uResolution: number
  vResolution: number
}

export const defaultBezierParams: BezierParams = {
  controlPoints: [
    [0, 0, 0, 0.5, 0.3, 0, 1, 0.5, 0, 1.5, 0.2, 0],
    [0, 0, 1, 0.5, 0.5, 1, 1, 0.8, 1, 1.5, 0.4, 1],
    [0, 0, 2, 0.5, 0.4, 2, 1, 0.6, 2, 1.5, 0.3, 2],
    [0, 0, 3, 0.5, 0.2, 3, 1, 0.3, 3, 1.5, 0.1, 3]
  ],
  uResolution: 50,
  vResolution: 50
}

export function generateBezierSurface(params: BezierParams): THREE.BufferGeometry {
  const { controlPoints, uResolution, vResolution } = params

  const geometry = new THREE.BufferGeometry()
  const vertices: number[] = []
  const indices: number[] = []

  const bezier1D = (t: number, p0: number, p1: number, p2: number, p3: number): number => {
    const t2 = t * t
    const t3 = t2 * t
    const mt = 1 - t
    const mt2 = mt * mt
    const mt3 = mt2 * mt

    return mt3 * p0 + 3 * mt2 * t * p1 + 3 * mt * t2 * p2 + t3 * p3
  }

  const getPoint = (u: number, v: number): THREE.Vector3 => {
    const points: number[][] = []

    for (let i = 0; i < 4; i++) {
      const row = controlPoints[i]
      const x = bezier1D(u, row[0], row[3], row[6], row[9])
      const y = bezier1D(u, row[1], row[4], row[7], row[10])
      const z = bezier1D(u, row[2], row[5], row[8], row[11])
      points.push([x, y, z])
    }

    const x = bezier1D(v, points[0][0], points[1][0], points[2][0], points[3][0])
    const y = bezier1D(v, points[0][1], points[1][1], points[2][1], points[3][1])
    const z = bezier1D(v, points[0][2], points[1][2], points[2][2], points[3][2])

    return new THREE.Vector3(x, y, z)
  }

  for (let i = 0; i <= vResolution; i++) {
    const v = i / vResolution
    for (let j = 0; j <= uResolution; j++) {
      const u = j / uResolution
      const point = getPoint(u, v)
      vertices.push(point.x, point.y, point.z)
    }
  }

  for (let i = 0; i < vResolution; i++) {
    for (let j = 0; j < uResolution; j++) {
      const a = i * (uResolution + 1) + j
      const b = a + uResolution + 1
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
