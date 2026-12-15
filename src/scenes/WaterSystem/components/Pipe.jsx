
import { useMemo } from "react";
import * as THREE from "three";

function Pipe({
  start,
  end,
  radius = 0.12,
  color = "#258bb5",
  metalness = 0.8,
}) {
  const pipe = useMemo(() => {
    const startVector = new THREE.Vector3(...start);
    const endVector = new THREE.Vector3(...end);

    const direction = new THREE.Vector3().subVectors(
      endVector,
      startVector
    );

    const length = direction.length();

    if (length < 0.2) return null;

    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );

    const midpoint = new THREE.Vector3()
      .addVectors(startVector, endVector)
      .multiplyScalar(0.5);

    return {
      length: length - 0.16,
      midpoint,
      quaternion,
      startVector,
      endVector,
    };
  }, [start, end]);

  if (!pipe) return null;

  const flangeRadius = radius * 1.65;

  const flangeBolts = (position, keyPrefix) => (
    <group
      position={position}
      quaternion={pipe.quaternion}
    >
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;

        return (
          <mesh
            key={`${keyPrefix}-${i}`}
            position={[
              Math.cos(angle) * flangeRadius * 0.72,
              0.075,
              Math.sin(angle) * flangeRadius * 0.72,
            ]}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.035, 8]} />
            <meshStandardMaterial
              color="#d5e0e5"
              metalness={1}
              roughness={0.25}
            />
          </mesh>
        );
      })}
    </group>
  );

  return (
    <group>
      {/* Main pipe */}
      <mesh
        position={pipe.midpoint}
        quaternion={pipe.quaternion}
        castShadow
        receiveShadow
      >
        <cylinderGeometry
          args={[radius, radius, pipe.length, 32]}
        />
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={0.28}
        />
      </mesh>

      {/* Start flange */}
      <mesh
        position={pipe.startVector}
        quaternion={pipe.quaternion}
        castShadow
      >
        <cylinderGeometry
          args={[flangeRadius, flangeRadius, 0.12, 32]}
        />
        <meshStandardMaterial
          color="#91a6b3"
          metalness={0.95}
          roughness={0.24}
        />
      </mesh>

      {/* End flange */}
      <mesh
        position={pipe.endVector}
        quaternion={pipe.quaternion}
        castShadow
      >
        <cylinderGeometry
          args={[flangeRadius, flangeRadius, 0.12, 32]}
        />
        <meshStandardMaterial
          color="#91a6b3"
          metalness={0.95}
          roughness={0.24}
        />
      </mesh>

      {/* Flange bolts */}
      {flangeBolts(pipe.startVector, "start")}
      {flangeBolts(pipe.endVector, "end")}
    </group>
  );
}

export default Pipe;
