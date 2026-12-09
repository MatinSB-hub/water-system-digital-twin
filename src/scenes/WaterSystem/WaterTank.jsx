function WaterTank() {
  return (
    <group position={[-4, 0, 0]}>
      {/* Tank body */}
      <mesh position={[0, 1.85, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.2, 3.4, 64]} />
        <meshStandardMaterial
          color="#718895"
          metalness={0.85}
          roughness={0.3}
        />
      </mesh>

      {/* Tank roof */}
      <mesh position={[0, 3.58, 0]} scale={[1, 0.3, 1]} castShadow>
        <sphereGeometry args={[1.2, 48, 24]} />
        <meshStandardMaterial
          color="#8fa5b1"
          metalness={0.9}
          roughness={0.25}
        />
      </mesh>

      {/* Roof hatch */}
      <mesh position={[0, 3.97, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 24]} />
        <meshStandardMaterial color="#243d4e" metalness={0.8} />
      </mesh>

      {/* Reinforcement bands */}
      {[0.65, 1.4, 2.15, 2.9].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <torusGeometry args={[1.2, 0.045, 12, 64]} />
          <meshStandardMaterial
            color="#c1d0d7"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Bottom support ring */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.18, 48]} />
        <meshStandardMaterial
          color="#334c5c"
          metalness={0.9}
          roughness={0.35}
        />
      </mesh>

      {/* Support legs */}
      {[-0.8, 0.8].map((x) =>
        [-0.8, 0.8].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.32, z]} castShadow>
            <boxGeometry args={[0.14, 0.55, 0.14]} />
            <meshStandardMaterial
              color="#617783"
              metalness={0.9}
              roughness={0.35}
            />
          </mesh>
        )),
      )}

      {/* Ladder rails */}
      {[-0.23, 0.23].map((x) => (
        <mesh key={x} position={[x, 1.9, 1.19]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 3.2, 12]} />
          <meshStandardMaterial color="#b6c5ce" metalness={0.95} />
        </mesh>
      ))}

      {/* Ladder steps */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[-0.23, 0.55 + i * 0.25, 1.22]}>
          <cylinderGeometry args={[0.025, 0.025, 0.46, 10]} />
          <meshStandardMaterial color="#d0dce2" metalness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

export default WaterTank;
