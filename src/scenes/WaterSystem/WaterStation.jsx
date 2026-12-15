
import { useMemo } from "react";
import * as THREE from "three";

import WaterTank from "./WaterTank";
import WaterPump from "./components/WaterPump";
import Pipe from "./components/Pipe";
import ControlPanel from "./components/ControlPanel";

// Industrial valve
function Valve({ position = [0, 0, 0] }) {
  const boltPositions = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;

    return [
      Math.sin(angle) * 0.16,
      Math.cos(angle) * 0.16,
    ];
  });

  return (
    <group position={position}>
      {/* Main valve body */}
      <mesh castShadow>
        <sphereGeometry args={[0.22, 32, 24]} />
        <meshStandardMaterial
          color="#526d7b"
          metalness={0.9}
          roughness={0.27}
        />
      </mesh>

      {/* Side connection flanges */}
      {[-0.27, 0.27].map((x) => (
        <group key={x}>
          <mesh
            position={[x, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.19, 0.19, 0.12, 32]} />
            <meshStandardMaterial
              color="#a8b7bf"
              metalness={0.95}
              roughness={0.25}
            />
          </mesh>

          {/* Flange bolts */}
          {boltPositions.map(([y, z], i) => (
            <mesh
              key={i}
              position={[x + (x > 0 ? 0.07 : -0.07), y, z]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.018, 0.018, 0.035, 8]} />
              <meshStandardMaterial
                color="#d3dce1"
                metalness={1}
                roughness={0.22}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Upper valve bonnet */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.18, 24]} />
        <meshStandardMaterial
          color="#879ba6"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      {/* Valve stem */}
      <mesh position={[0, 0.43, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.28, 16]} />
        <meshStandardMaterial
          color="#d0dce2"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Handwheel */}
      <mesh
        position={[0, 0.62, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <torusGeometry args={[0.2, 0.025, 12, 40]} />
        <meshStandardMaterial
          color="#d0dce2"
          metalness={0.95}
          roughness={0.22}
        />
      </mesh>

      {/* Handwheel spokes */}
      {[0, Math.PI / 2].map((rotation) => (
        <mesh
          key={rotation}
          position={[0, 0.62, 0]}
          rotation={[0, rotation, 0]}
        >
          <boxGeometry args={[0.36, 0.025, 0.025]} />
          <meshStandardMaterial
            color="#d0dce2"
            metalness={0.95}
          />
        </mesh>
      ))}

      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.08, 16]} />
        <meshStandardMaterial
          color="#c1d0d7"
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

// Curved 90-degree pipe elbow
function PipeElbow({ position = [0, 0, 0], radius = 0.11 }) {
  const curve = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, -0.27, 0),
        new THREE.Vector3(0, 0.27, 0),
        new THREE.Vector3(0.5, 0.27, 0)
      ),
    []
  );

  return (
    <group position={position}>
      <mesh castShadow>
        <tubeGeometry args={[curve, 32, radius, 20, false]} />
        <meshStandardMaterial
          color="#36a1ca"
          metalness={0.85}
          roughness={0.27}
        />
      </mesh>
    </group>
  );
}

function WaterStation() {
  return (
    <group>
      <WaterTank />

      {/* Two centrifugal pumps */}
      <WaterPump position={[1.5, 0, -1.5]} />
      <WaterPump position={[1.5, 0, 1.5]} />

      {/* ================================= */}
      {/* SUCTION / INLET SYSTEM */}
      {/* ================================= */}

      {/* Tank outlet */}
      <Pipe
        start={[-2.8, 1.05, 0]}
        end={[-1.7, 1.05, 0]}
        radius={0.15}
        color="#258bb5"
        showStartFlange
        showEndFlange={false}
      />

      {/* Vertical connection to suction manifold */}
      <Pipe
        start={[-1.7, 1.05, 0]}
        end={[-1.7, 0.67, 0]}
        radius={0.15}
        color="#258bb5"
        showStartFlange={false}
        showEndFlange={false}
      />

      {/* Main suction manifold */}
      <Pipe
        start={[-1.7, 0.67, -1.5]}
        end={[-1.7, 0.67, 1.5]}
        radius={0.15}
        color="#258bb5"
        showStartFlange={false}
        showEndFlange={false}
      />

      {/* Pump suction branches */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[-1.7, 0.67, z]}
          end={[0.48, 0.67, z]}
          radius={0.11}
          color="#258bb5"
          showStartFlange={false}
          showEndFlange
        />
      ))}

      {/* Suction manifold junctions */}
      {[-1.5, 0, 1.5].map((z) => (
        <mesh
          key={z}
          position={[-1.7, 0.67, z]}
          castShadow
        >
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshStandardMaterial
            color="#258bb5"
            metalness={0.85}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* ================================= */}
      {/* PUMP OUTLET SYSTEM */}
      {/* ================================= */}

      {/* Vertical pump outlet risers */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[1.05, 1.36, z]}
          end={[1.05, 1.63, z]}
          radius={0.11}
          color="#36a1ca"
          showStartFlange={false}
          showEndFlange={false}
        />
      ))}

      {/* 90-degree outlet elbows */}
      {[-1.5, 1.5].map((z) => (
        <PipeElbow
          key={z}
          position={[1.05, 1.63, z]}
          radius={0.11}
        />
      ))}

      {/* Short horizontal connections before valves */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[1.55, 1.9, z]}
          end={[1.72, 1.9, z]}
          radius={0.11}
          color="#36a1ca"
          showStartFlange={false}
          showEndFlange={false}
        />
      ))}

      {/* Outlet valves */}
      <Valve position={[2, 1.9, -1.5]} />
      <Valve position={[2, 1.9, 1.5]} />

      {/* Outlet pipes after valves */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[2.28, 1.9, z]}
          end={[4.3, 1.9, z]}
          radius={0.12}
          color="#36a1ca"
          showStartFlange={false}
          showEndFlange={false}
        />
      ))}

      {/* Main outlet collector */}
      <Pipe
        start={[4.3, 1.9, -1.5]}
        end={[4.3, 1.9, 1.5]}
        radius={0.16}
        color="#36a1ca"
        showStartFlange={false}
        showEndFlange={false}
      />

      {/* Collector junctions */}
      {[-1.5, 1.5].map((z) => (
        <mesh key={z} position={[4.3, 1.9, z]}>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshStandardMaterial
            color="#36a1ca"
            metalness={0.85}
            roughness={0.27}
          />
        </mesh>
      ))}

      {/* Control cabinet */}
      <ControlPanel position={[4.9, 0.15, 2.8]} />
    </group>
  );
}

export default WaterStation;
