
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

    const direction = new THREE.Vector3()
      .subVectors(endVector, startVector);

    const length = direction.length();
    const midpoint = new THREE.Vector3()
      .addVectors(startVector, endVector)
      .multiplyScalar(0.5);

    const quaternion = new THREE.Quaternion()
      .setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize()
      );

    return {
      length,
      midpoint,
      quaternion,
      startVector,
      endVector,
    };
  }, [start, end]);

  const material = (
    <meshStandardMaterial
      color={color}
      metalness={metalness}
      roughness={0.28}
    />
  );

  return (
    <group>
      {/* Main pipe */}
      <mesh
        position={pipe.midpoint}
        quaternion={pipe.quaternion}
      >
        <cylinderGeometry
          args={[radius, radius, pipe.length, 24]}
        />
        {material}
      </mesh>

      {/* Start flange */}
      <mesh
        position={pipe.startVector}
        quaternion={pipe.quaternion}
      >
        <cylinderGeometry
          args={[radius * 1.65, radius * 1.65, 0.12, 24]}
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
      >
        <cylinderGeometry
          args={[radius * 1.65, radius * 1.65, 0.12, 24]}
        />
        <meshStandardMaterial
          color="#91a6b3"
          metalness={0.95}
          roughness={0.24}
        />
      </mesh>
    </group>
  );
}

export default Pipe;
