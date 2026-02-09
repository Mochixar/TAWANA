"use client";

import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import Avatar from "./Avatar";
import { Suspense } from "react";

export default function Scene() {
    return (
        <Canvas camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: false }}>
            <color attach="background" args={["#050505"]} />

            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00f3ff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#ff00ff" />

            <Suspense fallback={null}>
                <Avatar position={[0, -1, 0]} />
            </Suspense>

            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} radius={0.5} />
                <ChromaticAberration offset={[0.002, 0.002]} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>

            {/* Grid Floor for depth */}
            <gridHelper args={[20, 20, 0x00f3ff, 0x222222]} position={[0, -2, 0]} />
        </Canvas>
    );
}
