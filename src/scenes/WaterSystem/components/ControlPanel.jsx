
function ControlPanel({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Main cabinet */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 1.9, 0.65]} />
        <meshStandardMaterial
          color="#536b79"
          metalness={0.8}
          roughness={0.35}
        />
      </mesh>

      {/* Front door */}
      <mesh position={[0, 1.05, 0.335]} castShadow>
        <boxGeometry args={[1.04, 1.72, 0.035]} />
        <meshStandardMaterial
          color="#718792"
          metalness={0.75}
          roughness={0.38}
        />
      </mesh>

      {/* Display frame */}
      <mesh position={[0, 1.38, 0.36]}>
        <boxGeometry args={[0.78, 0.52, 0.035]} />
        <meshStandardMaterial
          color="#172d39"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>

      {/* Display screen */}
      <mesh position={[0, 1.38, 0.382]}>
        <boxGeometry args={[0.69, 0.42, 0.012]} />
        <meshStandardMaterial
          color="#071d2b"
          emissive="#0879aa"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Screen indicators */}
      {[-0.22, -0.07, 0.08, 0.23].map((x, i) => (
        <mesh key={i} position={[x, 1.52, 0.392]}>
          <boxGeometry args={[0.07, 0.025, 0.008]} />
          <meshStandardMaterial
            color={i === 0 ? "#25d7a0" : "#43819b"}
            emissive={i === 0 ? "#25d7a0" : "#43819b"}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Indicator lights */}
      {["#25d7a0", "#f3bd45", "#ed5660"].map((color, i) => (
        <mesh
          key={color}
          position={[-0.25 + i * 0.25, 0.85, 0.38]}
        >
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      {/* Control buttons */}
      {[-0.2, 0, 0.2].map((x, i) => (
        <group key={i} position={[x, 0.59, 0.38]}>
          <mesh>
            <cylinderGeometry args={[0.065, 0.065, 0.045, 24]} />
            <meshStandardMaterial
              color="#263d49"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.035, 24]} />
            <meshStandardMaterial
              color={i === 0 ? "#25b98c" : "#aab9c2"}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Door handle */}
      <mesh position={[0.43, 1.02, 0.39]}>
        <boxGeometry args={[0.045, 0.28, 0.055]} />
        <meshStandardMaterial
          color="#d0dce2"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Hinges */}
      {[0.3, 1.05, 1.8].map((y) => (
        <mesh key={y} position={[-0.53, y, 0.37]}>
          <boxGeometry args={[0.07, 0.13, 0.06]} />
          <meshStandardMaterial
            color="#b4c1c8"
            metalness={0.95}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Cabinet base */}
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[1.25, 0.16, 0.72]} />
        <meshStandardMaterial
          color="#253a47"
          metalness={0.8}
          roughness={0.35}
        />
      </mesh>

      {/* Top ventilation slots */}
      {[-0.2, -0.1, 0, 0.1, 0.2].map((x) => (
        <mesh key={x} position={[x, 1.98, 0.12]}>
          <boxGeometry args={[0.045, 0.018, 0.3]} />
          <meshStandardMaterial
            color="#263d49"
            metalness={0.8}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export default ControlPanel;
