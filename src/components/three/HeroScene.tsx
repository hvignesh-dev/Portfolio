"use client";

import { useRef, useMemo, useCallback, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { rgbToThreeColor, type RGB } from "@/lib/theme";

// ─── Star Field (Night Phase) ──────────────────────────────────────

function StarField({ count = 600 }: { count?: number }) {
  const { theme } = useThemeContext();
  const pointsRef = useRef<THREE.Points>(null!);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Distribute stars in a large sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 + Math.random() * 35;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      sz[i] = Math.random() * 0.08 + 0.02;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    // Slow rotation for subtle movement
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.008;
    // Opacity follows star phase
    const material = pointsRef.current.material as THREE.PointsMaterial;
    material.opacity = theme.starOpacity;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ffffff"
        transparent
        opacity={1}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── Floating Geometry ─────────────────────────────────────────────

interface FloatingShapeProps {
  position: [number, number, number];
  type: "icosahedron" | "octahedron" | "torus";
  scale?: number;
  speed?: number;
  rotationAxis?: "x" | "y" | "z";
}

function FloatingShape({
  position,
  type,
  scale = 1,
  speed = 1,
  rotationAxis = "y",
}: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { theme } = useThemeContext();
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    // Gentle floating motion
    meshRef.current.position.y = initialY + Math.sin(t * speed * 0.5) * 0.3;

    // Slow rotation
    meshRef.current.rotation[rotationAxis] += 0.003 * speed;
    meshRef.current.rotation.x += 0.001 * speed;

    // Update color
    const material = meshRef.current.material as THREE.MeshStandardMaterial;
    material.color.setHex(rgbToThreeColor(theme.geometryColor));
  });

  const geometry = useMemo(() => {
    switch (type) {
      case "icosahedron":
        return <icosahedronGeometry args={[1, 0]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "torus":
        return <torusGeometry args={[1, 0.3, 8, 16]} />;
    }
  }, [type]);

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial
        wireframe
        transparent
        opacity={0.35}
        color={rgbToThreeColor(theme.geometryColor)}
      />
    </mesh>
  );
}

// ─── Dynamic Lighting ──────────────────────────────────────────────

function PhaseLighting() {
  const ambientRef = useRef<THREE.AmbientLight>(null!);
  const directionalRef = useRef<THREE.DirectionalLight>(null!);
  const { theme } = useThemeContext();

  useFrame(() => {
    if (!ambientRef.current || !directionalRef.current) return;

    ambientRef.current.color.setHex(rgbToThreeColor(theme.ambientColor as RGB));
    ambientRef.current.intensity = theme.ambientIntensity;

    directionalRef.current.color.setHex(
      rgbToThreeColor(theme.directionalColor as RGB),
    );
    directionalRef.current.intensity = theme.directionalIntensity;
    directionalRef.current.position.set(...theme.directionalPosition);
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.5} />
      <directionalLight
        ref={directionalRef}
        position={[5, 5, 5]}
        intensity={0.7}
      />
    </>
  );
}

// ─── Camera Rig (Mouse Parallax) ───────────────────────────────────

function CameraRig() {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1 to 1
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    // Smooth follow
    const lerp = 0.05;
    targetRef.current.x +=
      (mouseRef.current.x * 1.5 - targetRef.current.x) * lerp;
    targetRef.current.y +=
      (mouseRef.current.y * 1.0 - targetRef.current.y) * lerp;

    camera.position.x = targetRef.current.x;
    camera.position.y = targetRef.current.y;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Main Scene ────────────────────────────────────────────────────

function Scene() {
  return (
    <>
      <CameraRig />
      <PhaseLighting />
      <StarField />

      {/* Floating geometric shapes */}
      <FloatingShape
        position={[-3, 1, -2]}
        type="icosahedron"
        scale={0.8}
        speed={0.8}
        rotationAxis="y"
      />
      <FloatingShape
        position={[3.5, -0.5, -3]}
        type="octahedron"
        scale={0.6}
        speed={1.2}
        rotationAxis="z"
      />
      <FloatingShape
        position={[0.5, 2.5, -4]}
        type="torus"
        scale={0.5}
        speed={0.6}
        rotationAxis="x"
      />
      <FloatingShape
        position={[-2, -1.5, -5]}
        type="icosahedron"
        scale={0.4}
        speed={1.0}
        rotationAxis="y"
      />
      <FloatingShape
        position={[2, 1.8, -6]}
        type="octahedron"
        scale={0.3}
        speed={1.4}
        rotationAxis="z"
      />
    </>
  );
}

// ─── Exported Component ────────────────────────────────────────────

/**
 * Three.js hero scene with:
 * - Dynamic phase-aware lighting
 * - Floating wireframe geometry
 * - Star particles (night phase)
 * - Mouse-based camera parallax
 * - Performance-optimized render loop
 * - Mobile-safe fallback
 */
export function HeroScene() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 768);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0" style={{ opacity: 0.6 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: isMobile ? 55 : 45 }}
        dpr={isMobile ? 1 : Math.min(window.devicePixelRatio, 2)}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
