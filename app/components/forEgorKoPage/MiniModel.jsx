import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center, useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { useMemo } from 'react'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

// const BASE = import.meta.env.BASE_URL
const BASE = import.meta.env.BASE_URL + 'img/egorKostenko2/';

export default function MiniModel({ modelUrl }) {
  const { scene: gltfScene } = useGLTF(modelUrl)
  const scene = useMemo(() => clone(gltfScene), [gltfScene])

  // Scale the model and compute camera distance to fit in canvas
  const { scaledScene, cameraPos } = useMemo(() => {
    const box = new Box3().setFromObject(scene)
    const size = new Vector3()
    box.getSize(size)

    // Reset scale before measuring
    scene.scale.set(1, 1, 1)

    const maxDim = Math.max(size.x, size.y, size.z)

    // Target visual size in scene units (tweak 1.5–3 if needed)
    const TARGET_SIZE = 2.5

    const scale = TARGET_SIZE / maxDim
    scene.scale.setScalar(scale)

    const fov = 45 * (Math.PI / 180)
    const cameraZ = (TARGET_SIZE / 2) / Math.tan(fov / 2) + 1
    return { scaledScene: scene, cameraPos: [0, 0, cameraZ] }
  }, [scene])

  return (
    <div style={{ width: 500, height: 500 }}>
      <Canvas camera={{ position: cameraPos, fov: 45 }}>
        {/* Better lighting */}
        <hemisphereLight skyColor={0xffffff} groundColor={0x444444} intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, 5, 5]} intensity={0.5} />
        <ambientLight intensity={0.3} />

        <Center>
          <primitive object={scaledScene} />
        </Center>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}

// Preload all your GLTF models for faster opening
useGLTF.preload(`${BASE}glbs/galsees.glb`)
useGLTF.preload(`${BASE}glbs/hammrt.glb`)
useGLTF.preload(`${BASE}glbs/sun.glb`)
useGLTF.preload(`${BASE}glbs/arrow2_p.glb`)