import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Box } from "@react-three/drei";
import * as THREE from "three";

interface EyeModelProps {
  condition: string;
}

export const EyeModel = ({ condition }: EyeModelProps) => {
  const eyeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (eyeRef.current) {
      eyeRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  const getConditionColors = (condition: string) => {
    switch (condition) {
      case "cataract":
        return {
          lens: "#f59e0b",
          iris: "#8b7355",
          pupil: "#4a4a4a",
          sclera: "#f8f8f8"
        };
      case "glaucoma":
        return {
          lens: "#ffffff",
          iris: "#ef4444",
          pupil: "#1a1a1a",
          sclera: "#fff5f5"
        };
      case "diabetic":
        return {
          lens: "#ffffff",
          iris: "#8b5cf6",
          pupil: "#1a1a1a",
          sclera: "#faf5ff"
        };
      default:
        return {
          lens: "#ffffff",
          iris: "#4ade80",
          pupil: "#1a1a1a",
          sclera: "#ffffff"
        };
    }
  };

  const colors = getConditionColors(condition);

  return (
    <group ref={eyeRef} position={[0, 0, 0]}>
      {/* Outer Eye (Sclera) */}
      <Sphere args={[1, 32, 32]} position={[0, 0, 0]}>
        <meshPhongMaterial 
          color={colors.sclera} 
          transparent 
          opacity={0.9}
          shininess={30}
        />
      </Sphere>

      {/* Iris */}
      <Sphere args={[0.4, 32, 32]} position={[0, 0, 0.95]}>
        <meshPhongMaterial 
          color={colors.iris} 
          transparent 
          opacity={0.8}
          shininess={50}
        />
      </Sphere>

      {/* Pupil */}
      <Sphere args={[0.15, 16, 16]} position={[0, 0, 0.96]}>
        <meshBasicMaterial color={colors.pupil} />
      </Sphere>

      {/* Lens (behind iris, visible in cataract condition) */}
      <Sphere args={[0.35, 32, 32]} position={[0, 0, 0.5]}>
        <meshPhongMaterial 
          color={colors.lens} 
          transparent 
          opacity={condition === "cataract" ? 0.7 : 0.1}
          shininess={100}
        />
      </Sphere>

      {/* Optic Nerve (simplified representation) */}
      <Box args={[0.1, 0.1, 0.5]} position={[0, -0.2, -0.7]}>
        <meshPhongMaterial color="#ff6b6b" transparent opacity={0.6} />
      </Box>

      {/* Disease-specific highlights */}
      {condition === "glaucoma" && (
        <Sphere args={[0.05, 16, 16]} position={[0, -0.2, -0.9]}>
          <meshBasicMaterial color="#ef4444" />
        </Sphere>
      )}

      {condition === "diabetic" && (
        <>
          <Sphere args={[0.02, 8, 8]} position={[0.3, 0.2, 0.8]}>
            <meshBasicMaterial color="#dc2626" />
          </Sphere>
          <Sphere args={[0.015, 8, 8]} position={[-0.2, -0.3, 0.85]}>
            <meshBasicMaterial color="#dc2626" />
          </Sphere>
          <Sphere args={[0.02, 8, 8]} position={[0.1, -0.4, 0.8]}>
            <meshBasicMaterial color="#dc2626" />
          </Sphere>
        </>
      )}
    </group>
  );
};