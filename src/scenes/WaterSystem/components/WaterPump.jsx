function WaterPump({ position = [0, 0, 0], label }) {
  return (
    <group position={position}>
      {/* Main base */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.24, 1]} />
        <meshStandardMaterial
          color="#344958"
          metalness={0.85}
          roughness={0.35}
        />
      </mesh>

      {/* Motor body */}
      <mesh
        position={[0.35, 0.67, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.38, 0.38, 1.15, 32]} />
        <meshStandardMaterial
          color="#245f80"
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Motor rear cap */}
      <mesh position={[0.94, 0.67, 0]}>
        <cylinderGeometry args={[0.39, 0.39, 0.12, 32]} />
        <meshStandardMaterial color="#92a7b3" metalness={0.9} />
      </mesh>

      {/* Motor cooling fins */}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh
          key={i}
          position={[-0.08 + i * 0.1, 0.67, 0]}
          rotation={[0, 0, -Math.PI / 2]}
        >
          <cylinderGeometry args={[0.405, 0.405, 0.035, 32]} />
          <meshStandardMaterial
            color="#174663"
            metalness={0.85}
            roughness={0.35}
          />
        </mesh>
      ))}

      {/* Pump casing */}
      <mesh position={[-0.48, 0.67, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#2785a7"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Pump front cover */}
      <mesh position={[-0.85, 0.67, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.16, 32]} />
        <meshStandardMaterial
          color="#b0c1ca"
          metalness={0.95}
          roughness={0.25}
        />
      </mesh>

      {/* Vertical outlet */}
      <mesh position={[-0.45, 1.12, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.45, 24]} />
        <meshStandardMaterial
          color="#3d91b5"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Pump name plate */}
      <mesh position={[0.3, 1.08, 0.39]}>
        <boxGeometry args={[0.5, 0.2, 0.035]} />
        <meshStandardMaterial color="#c5d4dc" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Front bolts */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              -0.95,
              0.67 + Math.sin(angle) * 0.24,
              Math.cos(angle) * 0.24,
            ]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.035, 0.035, 0.035, 8]} />
            <meshStandardMaterial color="#d5e0e5" metalness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

export default WaterPump;
