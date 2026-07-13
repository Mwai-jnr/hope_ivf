import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const COLORS = ["#E91E63", "#9C27B0", "#3F51B5", "#00BCD4", "#4CAF50", "#FF9800"];

const COUNT  = 60;
const RADIUS = 1.6;
const HEIGHT = 12;
const TURNS  = 3;

const colors1    = Array.from({ length: COUNT }, (_, i) => COLORS[i % COLORS.length]);
const colors2    = Array.from({ length: COUNT }, (_, i) => COLORS[(i + 3) % COLORS.length]);
const rungIndices = Array.from({ length: COUNT }, (_, i) => i).filter(i => i % 3 === 0);

const _start = new THREE.Vector3();
const _end   = new THREE.Vector3();
const _dir   = new THREE.Vector3();
const _mid   = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);

function HelixMesh() {
  const phase     = useRef(0);
  const beadRefs1 = useRef([]);
  const beadRefs2 = useRef([]);
  const rungRefs  = useRef([]);

  useFrame((_, delta) => {
    phase.current += delta * 0.5;
    const p = phase.current;

    for (let i = 0; i < COUNT; i++) {
      const t = (i / COUNT) * Math.PI * 2 * TURNS + p;
      const y = (i / COUNT) * HEIGHT - HEIGHT / 2;
      beadRefs1.current[i]?.position.set(Math.cos(t) * RADIUS, y, Math.sin(t) * RADIUS);
      beadRefs2.current[i]?.position.set(Math.cos(t + Math.PI) * RADIUS, y, Math.sin(t + Math.PI) * RADIUS);
    }

    rungIndices.forEach((beadIdx, rungIdx) => {
      const mesh = rungRefs.current[rungIdx];
      if (!mesh) return;
      const t = (beadIdx / COUNT) * Math.PI * 2 * TURNS + p;
      const y = (beadIdx / COUNT) * HEIGHT - HEIGHT / 2;
      _start.set(Math.cos(t) * RADIUS, y, Math.sin(t) * RADIUS);
      _end.set(Math.cos(t + Math.PI) * RADIUS, y, Math.sin(t + Math.PI) * RADIUS);
      _dir.subVectors(_end, _start).normalize();
      _mid.addVectors(_start, _end).multiplyScalar(0.5);
      mesh.position.copy(_mid);
      mesh.quaternion.setFromUnitVectors(_yAxis, _dir);
    });
  });

  return (
    <group rotation={[0, 0, Math.PI / 3]}>

      {Array.from({ length: COUNT }, (_, i) => (
        <mesh key={`s1-${i}`} ref={el => beadRefs1.current[i] = el}>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial
            color={colors1[i]}
            emissive={colors1[i]}
            emissiveIntensity={0.7}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      ))}

      {Array.from({ length: COUNT }, (_, i) => (
        <mesh key={`s2-${i}`} ref={el => beadRefs2.current[i] = el}>
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial
            color={colors2[i]}
            emissive={colors2[i]}
            emissiveIntensity={0.7}
            roughness={0.2}
            metalness={0.4}
          />
        </mesh>
      ))}

      {rungIndices.map((_, rungIdx) => (
        <mesh key={`rung-${rungIdx}`} ref={el => rungRefs.current[rungIdx] = el}>
          <cylinderGeometry args={[0.035, 0.035, RADIUS * 2, 6]} />
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.25}
            emissive="#ffffff"
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}

    </group>
  );
}

export default function DNAHelix() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]}   intensity={2}   color="#E91E63" />
        <pointLight position={[-5, -5, 5]} intensity={1.5} color="#9C27B0" />
        <pointLight position={[0, 0, 8]}   intensity={1}   color="#00BCD4" />
        <HelixMesh />
      </Canvas>
    </div>
  );
}
