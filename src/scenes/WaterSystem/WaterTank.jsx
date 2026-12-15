function WaterTank() {
  const metalMaterial = {
    color: "#8799a3",
    metalness: 0.8,
    roughness: 0.38,
  };

  return (
    <group position={[-4, 0, 0]}>
      {/* Tank body */}
      <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.2, 3.4, 64, 1]} />
        <meshStandardMaterial {...metalMaterial} />
      </mesh>

      {/* Vertical reinforcement ribs */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.205, 1.85, Math.sin(angle) * 1.205]}
            rotation={[0, -angle, 0]}
            castShadow
          >
            <boxGeometry args={[0.045, 3.05, 0.055]} />
            <meshStandardMaterial
              color="#a6b5bc"
              metalness={0.85}
              roughness={0.32}
            />
          </mesh>
        );
      })}

      {/* Tank roof */}
      <mesh position={[0, 3.58, 0]} scale={[1, 0.3, 1]} castShadow>
        <sphereGeometry args={[1.2, 48, 24]} />
        <meshStandardMaterial
          color="#9aabb3"
          metalness={0.8}
          roughness={0.35}
        />
      </mesh>

      {/* Roof perimeter rim */}
      <mesh position={[0, 3.52, 0]}>
        <torusGeometry args={[1.19, 0.055, 12, 64]} />
        <meshStandardMaterial
          color="#c0cbd0"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Roof hatch base */}
      <mesh position={[0, 3.96, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.12, 32]} />
        <meshStandardMaterial color="#536b79" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* Roof hatch cover */}
      <mesh position={[0, 4.04, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.08, 32]} />
        <meshStandardMaterial
          color="#aebbc2"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* Reinforcement bands */}
      {[0.65, 1.4, 2.15, 2.9].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0]}>
            <torusGeometry args={[1.2, 0.045, 12, 64]} />
            <meshStandardMaterial
              color="#c0cbd0"
              metalness={0.95}
              roughness={0.24}
            />
          </mesh>

          {/* Band connection bolts */}
          {Array.from({ length: 16 }, (_, i) => {
            const angle = (i / 16) * Math.PI * 2;

            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1.235, y, Math.sin(angle) * 1.235]}
              >
                <sphereGeometry args={[0.025, 8, 8]} />
                <meshStandardMaterial
                  color="#d2dbe0"
                  metalness={0.95}
                  roughness={0.25}
                />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Bottom support ring */}
      <mesh position={[0, 0.15, 0]} castShadow>
        <cylinderGeometry args={[1.3, 1.3, 0.18, 48]} />
        <meshStandardMaterial
          color="#405967"
          metalness={0.85}
          roughness={0.4}
        />
      </mesh>

      {/* Support legs */}
      {[-0.8, 0.8].map((x) =>
        [-0.8, 0.8].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.32, z]} castShadow>
            <boxGeometry args={[0.14, 0.55, 0.14]} />
            <meshStandardMaterial
              color="#71838d"
              metalness={0.85}
              roughness={0.38}
            />
          </mesh>
        )),
      )}

      {/* Ladder rails */}
      {[-0.23, 0.23].map((x) => (
        <mesh key={x} position={[x, 1.9, 1.19]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 3.2, 16]} />
          <meshStandardMaterial
            color="#c0cbd0"
            metalness={0.95}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Ladder steps */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[-0.23, 0.55 + i * 0.25, 1.22]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.46, 12]} />
          <meshStandardMaterial
            color="#d0dce2"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

export default WaterTank;
