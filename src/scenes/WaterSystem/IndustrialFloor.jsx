
function IndustrialFloor() {
  return (
    <group>
      {/* Main concrete floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial
          color="#182630"
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>

      {/* Floor grid */}
      <gridHelper
        args={[40, 40, "#304654", "#223743"]}
        position={[0, -0.14, 0]}
      />

      {/* Platform base */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[13, 0.25, 9]} />
        <meshStandardMaterial
          color="#263945"
          metalness={0.35}
          roughness={0.7}
        />
      </mesh>

      {/* Platform top surface */}
      <mesh position={[0, 0.135, 0]} receiveShadow>
        <boxGeometry args={[12.85, 0.025, 8.85]} />
        <meshStandardMaterial
          color="#3a4b55"
          metalness={0.25}
          roughness={0.8}
        />
      </mesh>

      {/* Front and back steel edge trims */}
      {[-4.48, 4.48].map((z) => (
        <mesh key={z} position={[0, 0.105, z]} castShadow>
          <boxGeometry args={[13, 0.12, 0.07]} />
          <meshStandardMaterial
            color="#81909a"
            metalness={0.85}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Side steel edge trims */}
      {[-6.48, 6.48].map((x) => (
        <mesh key={x} position={[x, 0.105, 0]} castShadow>
          <boxGeometry args={[0.07, 0.12, 9]} />
          <meshStandardMaterial
            color="#81909a"
            metalness={0.85}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Safety markings */}
      {[-4.25, 4.25].map((z) => (
        <mesh key={z} position={[0, 0.151, z]}>
          <boxGeometry args={[12.45, 0.006, 0.055]} />
          <meshStandardMaterial
            color="#d5a83d"
            metalness={0.15}
            roughness={0.7}
          />
        </mesh>
      ))}

      {[-6.25, 6.25].map((x) => (
        <mesh key={x} position={[x, 0.151, 0]}>
          <boxGeometry args={[0.055, 0.006, 8.25]} />
          <meshStandardMaterial
            color="#d5a83d"
            metalness={0.15}
            roughness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

export default IndustrialFloor;
