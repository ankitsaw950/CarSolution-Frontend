import React, { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const Car = () => {
    const { scene } = useGLTF("/CarModel.glb");
    const ref = useRef();
    const { mouse } = useThree();

    useFrame(() => {
        if (ref.current) {
            // Map mouse x (-1 to 1) to a rotation range
            ref.current.rotation.y = mouse.x * 0.9; // smooth left-right
            ref.current.rotation.x = mouse.y * 0.24; // slight tilt up/down
        }
    });

    // Adjust scale if needed (try 0.5 or 1 if only wheels are visible)
    return (
        <primitive
            ref={ref}
            object={scene}
            scale={0.04}
            rotation={[0, 90, 0]} // 90° left on Y axis
            position={[0, -1, -1]}
        />
    );
};

const CarModel = () => {
    return (
        <div className="w-full bg-gray-400 pt-10 h-[655px]">
            <Canvas camera={{ position: [0, 3, 15], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[2, 5, 2]} intensity={1} />
                <Suspense fallback={null}>
                    <Car />
                </Suspense>
                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
};

export default CarModel;
