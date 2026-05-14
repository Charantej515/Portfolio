import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function BitmojiModel({ isHolding, side }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const torsoRef = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Default breathing
    torsoRef.current.position.y = Math.sin(t * 2) * 0.03;
    headRef.current.position.y = 0.8 + Math.sin(t * 2) * 0.04;

    // Mouse tracking for head and eyes
    const mouse = state.mouse;
    
    let targetHeadY = mouse.x * 0.6;
    if (isHolding) {
      if (side === 'left') targetHeadY = 0.6; // Look right towards book
      if (side === 'right') targetHeadY = -0.6; // Look left towards book
    }
    
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadY, 0.1);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -mouse.y * 0.4, 0.1);

    if (eyeLeftRef.current && eyeRightRef.current) {
      eyeLeftRef.current.position.x = -0.1 + mouse.x * 0.03;
      eyeLeftRef.current.position.y = 0.05 + mouse.y * 0.03;
      
      eyeRightRef.current.position.x = 0.1 + mouse.x * 0.03;
      eyeRightRef.current.position.y = 0.05 + mouse.y * 0.03;
    }

    // Shift to side based on prop
    let targetX = 0;
    if (side === 'left') targetX = -1.2;
    if (side === 'right') targetX = 1.2;
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);

    // Holding Pose
    if (isHolding) {
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0.5, 0.1);
      
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -Math.PI / 3, 0.1);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.4, 0.1);
      
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -Math.PI / 3, 0.1);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.4, 0.1);
    } else {
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0, 0.1);

      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.2, 0.1);
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.2, 0.1);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]} scale={0.65}>
      {/* Torso */}
      <mesh ref={torsoRef} position={[0, 0.2, 0]}>
        <capsuleGeometry args={[0.18, 0.6, 4, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Head */}
      <mesh ref={headRef} position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
        
        {/* Eyes Base */}
        <mesh position={[-0.1, 0.05, 0.28]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.1, 0.05, 0.28]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Pupils */}
        <mesh ref={eyeLeftRef} position={[-0.1, 0.05, 0.33]}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh ref={eyeRightRef} position={[0.1, 0.05, 0.33]}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.25, 0.4, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.04, 0.3, 4, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.25, 0.4, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.04, 0.3, 4, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Left Leg */}
      <group position={[-0.15, -0.3, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.05, 0.4, 4, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.45, 0.05]}>
          <boxGeometry args={[0.08, 0.05, 0.15]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.15, -0.3, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.05, 0.4, 4, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.45, 0.05]}>
          <boxGeometry args={[0.08, 0.05, 0.15]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  );
}

export default function Humanoid3D({ isHolding, side }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[0, 5, 5]} intensity={1} />
        <BitmojiModel isHolding={isHolding} side={side} />
      </Canvas>
    </div>
  );
}
