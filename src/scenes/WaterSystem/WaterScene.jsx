
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";

import IndustrialFloor from "./IndustrialFloor";
import WaterStation from "./WaterStation";

function WaterScene() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#091722]">
      {/* Header */}
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#091722]/85 px-6 py-4 backdrop-blur-xl">
        <div>
          <h1 className="text-lg font-semibold tracking-wider text-white">
            WATER SYSTEM
            <span className="ml-2 text-sky-400">DIGITAL TWIN</span>
          </h1>
          <p className="mt-1 text-xs tracking-wide text-slate-400">
            INDUSTRIAL WATER PUMPING FACILITY
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-medium tracking-wide text-emerald-300">
            3D ENVIRONMENT
          </span>
        </div>
      </div>

      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          position: [11, 9, 12],
          fov: 36,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <color attach="background" args={["#091722"]} />
        <fog attach="fog" args={["#091722", 22, 42]} />

        {/* Natural lighting */}
        <ambientLight intensity={0.45} />

        <hemisphereLight
          skyColor="#d7eafa"
          groundColor="#263744"
          intensity={1.1}
        />

        <directionalLight
          position={[8, 14, 8]}
          intensity={2.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-bias={-0.0002}
        />

        {/* Subtle industrial fill lights */}
        <pointLight
          position={[-5, 5, -4]}
          color="#7ab9dc"
          intensity={12}
          distance={18}
        />

        <pointLight
          position={[5, 5, 4]}
          color="#f0c98b"
          intensity={8}
          distance={14}
        />

        <IndustrialFloor />
        <WaterStation />

        <ContactShadows
          position={[0, 0.15, 0]}
          opacity={0.4}
          scale={18}
          blur={2.8}
          far={5}
        />

        <OrbitControls
          makeDefault
          target={[0, 1.3, 0]}
          enableDamping
          dampingFactor={0.07}
          minDistance={8}
          maxDistance={22}
          minPolarAngle={0.15}
          maxPolarAngle={Math.PI / 2.05}
        />
      </Canvas>

      {/* Footer */}
      <div className="absolute bottom-5 left-6 z-10 rounded-xl border border-white/10 bg-[#0c1e2b]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
        <p className="text-xs font-semibold tracking-wider text-slate-300">
          WATER PUMPING FACILITY
        </p>
        <p className="mt-1 text-[10px] text-slate-500">
          Industrial digital twin visualization
        </p>
      </div>

      <div className="absolute bottom-5 right-6 z-10 rounded-xl border border-white/10 bg-[#0c1e2b]/90 px-4 py-3 text-xs text-slate-400 shadow-xl backdrop-blur-xl">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  );
}

export default WaterScene;
