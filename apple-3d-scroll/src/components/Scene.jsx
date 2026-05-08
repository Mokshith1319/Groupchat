import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, RoundedBox, Environment, ContactShadows, Float, useScroll } from '@react-three/drei';
import * as THREE from 'three';

function Product({ position, rotation, scale, color }) {
  const ref = useRef();
  const scroll = useScroll();

  useFrame((state) => {
    // Offset gives a value between 0 and 1
    const r = scroll.range(0, 1);

    // Animate rotation based on scroll
    ref.current.rotation.y = rotation[1] + r * Math.PI * 2;
    ref.current.rotation.x = rotation[0] + r * Math.PI * 0.5;

    // Float effect
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1;
  });

  return (
    <Float floatIntensity={2} speed={2}>
      <RoundedBox
        ref={ref}
        args={[1.5, 3, 0.2]} // Width, height, depth (iPhone like proportion)
        radius={0.1}
        smoothness={4}
        position={position}
        scale={scale}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          envMapIntensity={1}
        />
      </RoundedBox>
    </Float>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      <Environment preset="city" />

      <ScrollControls pages={4} damping={0.1}>
        <Scroll>
          {/* 3D Content that scrolls with the page */}
          <Product position={[2, 0, -2]} rotation={[0, 0, 0]} scale={1} color="#2997ff" />
          <Product position={[-2, -5, -4]} rotation={[0.2, 0.5, 0]} scale={1.5} color="#1d1d1f" />
          <Product position={[1, -12, -1]} rotation={[-0.2, -0.5, 0.1]} scale={0.8} color="#f5f5f7" />
          <Product position={[-1.5, -18, -3]} rotation={[0.1, 0.2, -0.1]} scale={1.2} color="#ff9f0a" />
        </Scroll>

        <Scroll html style={{ width: '100%', height: '100%' }}>
          {/* HTML Overlay Content */}
          <div className="w-screen h-screen flex items-center justify-start px-20">
            <div className="max-w-2xl">
              <h1 className="text-8xl font-bold tracking-tighter mb-4">iPhone 15 Pro</h1>
              <p className="text-3xl text-gray-400 font-light">Titanium. So strong. So light. So Pro.</p>
            </div>
          </div>

          <div className="w-screen h-screen flex items-center justify-end px-20">
            <div className="max-w-2xl text-right">
              <h1 className="text-7xl font-bold tracking-tighter mb-4 text-white">A17 Pro chip.</h1>
              <p className="text-3xl text-gray-400 font-light">A monster win for gaming.</p>
            </div>
          </div>

          <div className="w-screen h-screen flex items-center justify-start px-20">
            <div className="max-w-2xl">
              <h1 className="text-7xl font-bold tracking-tighter mb-4">Pro camera system.</h1>
              <p className="text-3xl text-gray-400 font-light">Our most powerful camera ever.</p>
            </div>
          </div>

          <div className="w-screen h-screen flex items-center justify-center text-center px-20">
            <div className="max-w-3xl">
              <h1 className="text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                Wonderfull.
              </h1>
              <button className="bg-white text-black px-8 py-4 rounded-full text-xl font-medium hover:scale-105 transition-transform duration-300">
                Buy now
              </button>
            </div>
          </div>
        </Scroll>
      </ScrollControls>

      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
    </>
  );
}

export default function Scene() {
  return (
    <div className="w-screen h-screen fixed inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <SceneContent />
      </Canvas>
    </div>
  );
}
