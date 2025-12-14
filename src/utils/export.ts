import * as THREE from 'three'

export function exportToSTL(geometry: THREE.BufferGeometry, filename: string) {
  const vertices = geometry.attributes.position.array
  const indices = geometry.index?.array

  let stl = 'solid exported\n'

  if (indices) {
    for (let i = 0; i < indices.length; i += 3) {
      const i1 = indices[i] * 3
      const i2 = indices[i + 1] * 3
      const i3 = indices[i + 2] * 3

      const v1 = new THREE.Vector3(vertices[i1], vertices[i1 + 1], vertices[i1 + 2])
      const v2 = new THREE.Vector3(vertices[i2], vertices[i2 + 1], vertices[i2 + 2])
      const v3 = new THREE.Vector3(vertices[i3], vertices[i3 + 1], vertices[i3 + 2])

      const normal = new THREE.Vector3()
        .crossVectors(
          new THREE.Vector3().subVectors(v2, v1),
          new THREE.Vector3().subVectors(v3, v1)
        )
        .normalize()

      stl += `  facet normal ${normal.x} ${normal.y} ${normal.z}\n`
      stl += '    outer loop\n'
      stl += `      vertex ${v1.x} ${v1.y} ${v1.z}\n`
      stl += `      vertex ${v2.x} ${v2.y} ${v2.z}\n`
      stl += `      vertex ${v3.x} ${v3.y} ${v3.z}\n`
      stl += '    endloop\n'
      stl += '  endfacet\n'
    }
  }

  stl += 'endsolid exported\n'

  const blob = new Blob([stl], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function exportToOBJ(geometry: THREE.BufferGeometry, filename: string) {
  const vertices = geometry.attributes.position.array
  const indices = geometry.index?.array

  let obj = '# Exported from Formify\n'

  for (let i = 0; i < vertices.length; i += 3) {
    obj += `v ${vertices[i]} ${vertices[i + 1]} ${vertices[i + 2]}\n`
  }

  if (indices) {
    for (let i = 0; i < indices.length; i += 3) {
      obj += `f ${indices[i] + 1} ${indices[i + 1] + 1} ${indices[i + 2] + 1}\n`
    }
  }

  const blob = new Blob([obj], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
