function IndustrialFloor() {
  return (
    <group>
      {/* Main floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 22]} />
        <meshStandardMaterial
          color="#142532"
          metalness={0.35}
          roughness={0.8}
        />
      </mesh>

      {/* Platform */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[13, 0.25, 9]} />
        <meshStandardMaterial
          color="#263e4c"
          metalness={0.65}
          roughness={0.5}
        />
      </mesh>

      {/* Platform top */}
      <mesh position={[0, 0.135, 0]}>
        <boxGeometry args={[12.8, 0.025, 8.8]} />
        <meshStandardMaterial color="#354e5d" metalness={0.5} roughness={0.6} />
      </mesh>

      {/* Floor grid */}
      <gridHelper
        args={[30, 30, "#294557", "#1c3444"]}
        position={[0, 0.015, 0]}
      />
    </group>
  );
}

export default IndustrialFloor;
