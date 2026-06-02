import * as THREE from 'three'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js'

export function createCrystal(scene) {
  RectAreaLightUniformsLib.init()

  // ── Geometry: irregular faceted shard ──
  const geo = new THREE.IcosahedronGeometry(1.6, 1)

  // Displace vertices for an architectural, non-smooth shard
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const n = (Math.random() - 0.5) * 0.2
    pos.setXYZ(i, x + n, y + n * 0.5, z + n)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()

  // ── Material ──
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0a1520'),
    roughness: 0.05,
    metalness: 0.85,
    transmission: 0.25,
    thickness: 1.2,
    ior: 1.8,
    iridescence: 1.0,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [100, 400],
    reflectivity: 1.0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.1,
    side: THREE.DoubleSide,
  })

  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(2.5, 0, 0)
  mesh.rotation.x = 0.3
  // Start invisible — revealed by setCrystalVisible after preloader
  mesh.scale.set(0, 0, 0)
  scene.add(mesh)

  // ── Lights ──
  const cyanLight = new THREE.RectAreaLight('#00D9FF', 6, 3, 3)
  cyanLight.position.set(-3, 2, 2)
  cyanLight.lookAt(0, 0, 0)
  scene.add(cyanLight)

  const violetLight = new THREE.RectAreaLight('#9B6DFF', 4, 3, 3)
  violetLight.position.set(3, -1, 1)
  violetLight.lookAt(0, 0, 0)
  scene.add(violetLight)

  const topPoint = new THREE.PointLight('#E8F4F8', 2, 20)
  topPoint.position.set(0, 5, 3)
  scene.add(topPoint)

  const rimLight = new THREE.PointLight('#00D9FF', 1.5, 15)
  rimLight.position.set(-4, -2, -2)
  scene.add(rimLight)

  return { mesh, mat, geo, lights: [cyanLight, violetLight, topPoint, rimLight] }
}

export function destroyCrystal({ mesh, mat, geo, lights }, scene) {
  scene.remove(mesh)
  geo.dispose()
  mat.dispose()
  lights.forEach((l) => scene.remove(l))
}
