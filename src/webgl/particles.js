import * as THREE from 'three'

export function createParticles(scene) {
  const COUNT = 1200
  const positions = new Float32Array(COUNT * 3)
  const colors    = new Float32Array(COUNT * 3)
  const sizes     = new Float32Array(COUNT)

  const palette = [
    new THREE.Color('#00D9FF'),
    new THREE.Color('#9B6DFF'),
    new THREE.Color('#aaddee'),
    new THREE.Color('#00557a'),
  ]

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 28
    positions[i * 3 + 1] = (Math.random() - 0.5) * 28
    positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4

    const c = palette[Math.floor(Math.random() * palette.length)]
    colors[i * 3]     = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b

    // Keep points tiny — max 1.2px rendered size
    sizes[i] = Math.random() * 0.6 + 0.2
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color',    new THREE.BufferAttribute(colors,    3))
  geo.setAttribute('size',     new THREE.BufferAttribute(sizes,     1))

  const mat = new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime:    { value: 0 },
      uOpacity: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      uniform float uTime;
      void main() {
        vColor = color;
        vec3 p = position;
        p.y += sin(uTime * 0.25 + position.x * 0.4) * 0.05;
        p.x += cos(uTime * 0.18 + position.z * 0.35) * 0.04;
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = size * (180.0 / -mvPos.z);
        gl_Position  = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      uniform float uOpacity;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float a = (1.0 - smoothstep(0.25, 0.5, d)) * uOpacity * 0.55;
        gl_FragColor = vec4(vColor, a);
      }
    `,
  })

  const points = new THREE.Points(geo, mat)
  points.visible = false
  scene.add(points)

  return { points, mat, geo }
}

export function destroyParticles({ points, mat, geo }, scene) {
  scene.remove(points)
  geo.dispose()
  mat.dispose()
}
