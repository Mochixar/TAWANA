"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Preload } from "@react-three/drei";
import { useAvatar } from "@/context/AvatarContext";

export default function Avatar(props) {
    const group = useRef();

    // Placeholder logic for model loading. 
    // In a real scenario, we would load the 'tawana.glb' here.
    // const { nodes, materials } = useGLTF('/model/tawana.glb');

    // Since we don't have the assets, we use a procedural 'Cyber-Entity' representation.
    const { isTalking } = useAvatar();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (group.current) {
            // Idle float
            group.current.position.y = -1 + Math.sin(t * 0.5) * 0.1;
            // Subtle rotation (breathing)
            group.current.rotation.y = Math.sin(t * 0.2) * 0.1;

            // Talking Animation (Scale modulation)
            if (isTalking) {
                const talkScale = 1 + Math.sin(t * 20) * 0.05;
                group.current.scale.setScalar(talkScale);
            } else {
                group.current.scale.setScalar(1);
            }
        }
    });

    return (
        <group ref={group} {...props} dispose={null}>
            {/* 
        This is the visual representation of TAWANA in the absence of the detailed GLB.
        It uses a sphere with a wireframe material to represent the 'Digital Ether' synthesis.
      */}
            <mesh>
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    color="#00f3ff"
                    wireframe
                    emissive="#00f3ff"
                    emissiveIntensity={0.5}
                />
            </mesh>

            {/* Inner core */}
            <mesh scale={0.8}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial
                    color="#ff00ff"
                    roughness={0.2}
                    metalness={1}
                />
            </mesh>

            {/* 'Eyes' simulated by lights or positions - abstracted here as orbiting particles */}
            <mesh position={[0.4, 0.2, 0.8]} scale={0.1}>
                <sphereGeometry />
                <meshBasicMaterial color="white" />
            </mesh>
            <mesh position={[-0.4, 0.2, 0.8]} scale={0.1}>
                <sphereGeometry />
                <meshBasicMaterial color="white" />
            </mesh>
        </group>
    );
}
