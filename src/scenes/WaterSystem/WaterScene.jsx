import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";

import IndustrialFloor from "./IndustrialFloor";
import WaterStation from "./WaterStation";

function WaterScene() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#081522]">
      {/* Dashboard header */}
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#081522]/80 px-6 py-4 backdrop-blur-md">
        <div>
          <h1 className="text-lg font-semibold tracking-wide text-white">
            WATER SYSTEM
            <span className="ml-2 text-sky-400">DIGITAL TWIN</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Industrial Water Pumping Station
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-medium text-emerald-300">
            3D ENVIRONMENT
          </span>
        </div>
      </div>

      {/* 3D Scene */}
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [11, 9, 12],
          fov: 36,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: false,
        }}
      >
        <color attach="background" args={["#081522"]} />

        {/* Lighting */}
        <ambientLight intensity={0.8} />

        <hemisphereLight
          skyColor="#b8d9ed"
          groundColor="#182b39"
          intensity={1.1}
        />

        <directionalLight
          position={[8, 12, 6]}
          intensity={2.4}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        <pointLight
          position={[-4, 5, -3]}
          color="#168bcb"
          intensity={35}
          distance={15}
        />

        <pointLight
          position={[4, 4, 4]}
          color="#4d9fc7"
          intensity={25}
          distance={12}
        />

        {/* Environment */}
        <IndustrialFloor />

        <WaterStation />

        <ContactShadows
          position={[0, 0.16, 0]}
          opacity={0.45}
          scale={18}
          blur={2.5}
          far={5}
        />

        {/* Camera controls */}
        <OrbitControls
          makeDefault
          target={[0, 1, 0]}
          enableDamping
          dampingFactor={0.06}
          minDistance={8}
          maxDistance={22}
          maxPolarAngle={Math.PI / 2.05}
        />
      </Canvas>

      {/* Bottom information */}
      <div className="absolute bottom-5 left-6 z-10 rounded-xl border border-white/10 bg-[#0c1e2b]/85 px-4 py-3 backdrop-blur-md">
        <p className="text-xs font-medium text-slate-300">
          WATER PUMPING FACILITY
        </p>
        <p className="mt-1 text-[10px] text-slate-500">
          3D visualization environment
        </p>
      </div>

      <div className="absolute bottom-5 right-6 z-10 rounded-xl border border-white/10 bg-[#0c1e2b]/85 px-4 py-3 text-xs text-slate-400 backdrop-blur-md">
        Drag to rotate · Scroll to zoom
      </div>
    </div>
  );
}

export default WaterScene;
