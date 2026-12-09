function ControlPanel({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Main cabinet */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <boxGeometry args={[1.15, 1.9, 0.65]} />
        <meshStandardMaterial
          color="#536b79"
          metalness={0.8}
          roughness={0.35}
        />
      </mesh>

      {/* Display */}
      <mesh position={[0, 1.35, 0.335]}>
        <boxGeometry args={[0.75, 0.48, 0.025]} />
        <meshStandardMaterial
          color="#071d2b"
          emissive="#0879aa"
          emissiveIntensity={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* Indicator lights */}
      {["#25d7a0", "#f3bd45", "#ed5660"].map((color, i) => (
        <mesh key={color} position={[-0.25 + i * 0.25, 0.82, 0.34]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      {/* Control buttons */}
      {[-0.2, 0, 0.2].map((x, i) => (
        <mesh key={i} position={[x, 0.58, 0.34]}>
          <cylinderGeometry args={[0.055, 0.055, 0.06, 20]} />
          <meshStandardMaterial
            color={i === 0 ? "#25b98c" : "#aab9c2"}
            metalness={0.6}
          />
        </mesh>
      ))}

      {/* Cabinet base */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.25, 0.16, 0.72]} />
        <meshStandardMaterial color="#253a47" metalness={0.8} />
      </mesh>
    </group>
  );
}

export default ControlPanel;
