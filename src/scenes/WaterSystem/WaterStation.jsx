import WaterTank from "./WaterTank";
import WaterPump from "./components/WaterPump";
import Pipe from "./components/Pipe";
import ControlPanel from "./components/ControlPanel";

function Valve({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Valve body */}
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial
          color="#a4b6c0"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Valve stem */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.5, 12]} />
        <meshStandardMaterial color="#d0dce2" metalness={0.95} />
      </mesh>

      {/* Handwheel */}
      <mesh position={[0, 0.62, 0]}>
        <torusGeometry args={[0.22, 0.035, 12, 32]} />
        <meshStandardMaterial
          color="#c1d0d7"
          metalness={0.95}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.08, 12]} />
        <meshStandardMaterial color="#c1d0d7" metalness={0.9} />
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

      {/* Tank outlet */}
      <Pipe start={[-2.8, 1.05, 0]} end={[-1.7, 1.05, 0]} radius={0.15} />

      {/* Main inlet manifold */}
      <Pipe start={[-1.7, 1.05, -1.5]} end={[-1.7, 1.05, 1.5]} radius={0.15} />

      {/* Tank connection to manifold */}
      <Pipe start={[-1.7, 1.05, 0]} end={[-1.7, 1.05, 0.001]} radius={0.15} />

      {/* Pump inlet branches */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[-1.7, 1.05, z]}
          end={[0.65, 0.95, z]}
          radius={0.11}
        />
      ))}

      {/* Pump outlet risers */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[1.05, 1.15, z]}
          end={[1.05, 1.9, z]}
          radius={0.11}
          color="#36a1ca"
        />
      ))}

      {/* Outlet pipes */}
      {[-1.5, 1.5].map((z) => (
        <Pipe
          key={z}
          start={[1.05, 1.9, z]}
          end={[4.3, 1.9, z]}
          radius={0.12}
          color="#36a1ca"
        />
      ))}

      {/* Outlet collector */}
      <Pipe
        start={[4.3, 1.9, -1.5]}
        end={[4.3, 1.9, 1.5]}
        radius={0.16}
        color="#36a1ca"
      />

      {/* Valves */}
      <Valve position={[-1.1, 1.05, -1.5]} />
      <Valve position={[-1.1, 1.05, 1.5]} />

      {/* Control cabinet */}
      <ControlPanel position={[4.9, 0.15, 2.8]} />
    </group>
  );
}

export default WaterStation;
