"use client";

import { useEffect, useMemo, type RefObject } from "react";
import { RoundedBox } from "@react-three/drei";
import { ExtrudeGeometry, MeshBasicMaterial, Shape, type Group } from "three";
import { LIGHT_POSITION, ROBOT, ROBOT_COLORS } from "@/constants/globe-constants";

/** Flat rounded rectangle, extruded a little, centred on the origin. */
const roundedPanel = (width: number, height: number, radius: number, depth: number) => {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 16,
  });
};

export interface RobotBustRefs {
  head: RefObject<Group | null>;
  torso: RefObject<Group | null>;
  eyes: RefObject<Group | null>;
  glow: RefObject<MeshBasicMaterial | null>;
}

/**
 * Friendly robot that replaced the old spiky globe in the page background:
 * a wide, rounded-square head with a black face screen and glowing arc
 * eyes, big ear pods with glowing rings, and a white torso with arms.
 * About 2 units in radius around the origin (like the globe), facing +z.
 * The scene turns the head and slides the eyes toward the cursor
 * (globe-scene.tsx).
 */
export const RobotBust = ({ head, torso, eyes, glow: glowRef }: RobotBustRefs) => {
  const shell = (
    <meshPhysicalMaterial
      color={ROBOT_COLORS.shell}
      roughness={0.3}
      metalness={0.1}
      clearcoat={0.8}
      clearcoatRoughness={0.25}
    />
  );
  const dark = (
    <meshStandardMaterial color={ROBOT_COLORS.dark} roughness={0.5} metalness={0.55} />
  );
  // One material for both ear rings, so the scene can pulse them together.
  const ringMaterial = useMemo(
    () => new MeshBasicMaterial({ toneMapped: false }),
    []
  );
  // Face screen and its light rim, with well-rounded corners.
  const screenRim = useMemo(() => roundedPanel(1.8, 1.2, 0.34, 0.06), []);
  const screen = useMemo(() => roundedPanel(1.68, 1.08, 0.3, 0.06), []);
  useEffect(
    () => () => {
      screenRim.dispose();
      screen.dispose();
    },
    [screenRim, screen]
  );

  useEffect(() => {
    ringMaterial.color.setRGB(...ROBOT_COLORS.glow);
    glowRef.current = ringMaterial;
    return () => ringMaterial.dispose();
  }, [ringMaterial, glowRef]);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={LIGHT_POSITION.toArray()} intensity={2.3} />
      <directionalLight position={[3, 1.5, -3]} intensity={1.5} color={ROBOT_COLORS.rim} />
      <directionalLight position={[-3, -1, -2]} intensity={1} color={ROBOT_COLORS.accent} />

      <group position={[0, 0.15, 0]}>
        {/* body: turns a little toward the cursor */}
        <group ref={torso}>
          <mesh position={[0, -0.6, 0]}>
            <cylinderGeometry args={[0.26, 0.32, 0.4, 24]} />
            {dark}
          </mesh>
          <RoundedBox args={[1.35, 1.25, 0.95]} radius={0.38} smoothness={6} position={[0, -1.45, 0]}>
            {shell}
          </RoundedBox>
          <mesh position={[0, -2.1, 0]}>
            <cylinderGeometry args={[0.5, 0.42, 0.25, 32]} />
            {dark}
          </mesh>
          {/* arms hanging at the sides */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.85, -1.0, 0]}>
              <mesh>
                <sphereGeometry args={[0.24, 24, 24]} />
                {dark}
              </mesh>
              <mesh position={[side * 0.12, -0.45, 0.05]} rotation={[0.1, 0, side * 0.22]}>
                <capsuleGeometry args={[0.2, 0.55, 8, 20]} />
                {shell}
              </mesh>
              <mesh position={[side * 0.22, -0.92, 0.12]}>
                <sphereGeometry args={[0.17, 20, 20]} />
                {dark}
              </mesh>
            </group>
          ))}
        </group>

        {/* head: looks at the cursor */}
        <group ref={head} position={[0, 0.5, 0]}>
          <RoundedBox args={[2.1, 1.5, 1.45]} radius={0.62} smoothness={10}>
            {shell}
          </RoundedBox>
          {/* face screen with a light rim */}
          <mesh geometry={screenRim} position={[0, -0.02, 0.66]}>
            <meshStandardMaterial color={ROBOT_COLORS.rimLight} roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh geometry={screen} position={[0, -0.02, 0.7]}>
            <meshStandardMaterial color={ROBOT_COLORS.screen} roughness={0.12} metalness={0.6} />
          </mesh>
          {/* happy arc eyes: slide across the screen */}
          <group ref={eyes} position={[0, ROBOT.eyeBaseY, 0.82]}>
            {[-0.33, 0.33].map((x) => (
              <mesh key={x} position={[x, 0, 0]}>
                <torusGeometry args={[0.2, 0.06, 16, 48, Math.PI]} />
                <meshBasicMaterial color={ROBOT_COLORS.eye} toneMapped={false} />
              </mesh>
            ))}
          </group>
          {/* ear pods with glowing rings */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 1.08, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.42, 0.42, 0.32, 40]} />
                {shell}
              </mesh>
              <mesh position={[0, side * -0.165, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 0.02, 40]} />
                {dark}
              </mesh>
              <mesh position={[0, side * -0.18, 0]} rotation={[Math.PI / 2, 0, 0]} material={ringMaterial}>
                <torusGeometry args={[0.3, 0.03, 12, 48]} />
              </mesh>
              <mesh position={[0, side * -0.18, 0]} rotation={[(side * Math.PI) / 2, 0, 0]}>
                <circleGeometry args={[0.06, 24]} />
                <meshBasicMaterial color={ROBOT_COLORS.eye} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
};
