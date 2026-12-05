"use client";

import { useRef, type FC } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import {
  type Group,
  type MeshBasicMaterial,
  type PerspectiveCamera,
} from "three";
import {
  GLOBE,
  GLOBE_OUTER_RADIUS,
  ROBOT,
  ROBOT_COLORS,
  SECTION_KEYS,
} from "@/constants/globe-constants";
import { clamp01, damp, smoothstep, type Damped } from "@/helpers/math-helpers";
import { useGlobePath } from "@/hooks/use-globe-path";
import { useGlobePostprocessing } from "@/hooks/use-globe-postprocessing";
import { useNormalizedPointer } from "@/hooks/use-normalized-pointer";
import { type GlobeKey, type GlobeSceneProps } from "@/types/globe-types";
import { RobotBust } from "./robot-bust";

const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

/**
 * Background robot. It travels between sections along the same path the
 * globe used (SECTION_KEYS), and turns its head and eyes toward the cursor.
 */
export const GlobeScene: FC<GlobeSceneProps> = ({
  paused,
  compact,
  thanks,
}) => {
  const dormant = useRef(false);
  const idleFrames = useRef(0);

  useGlobePostprocessing(dormant);

  const robot = useRef<Group>(null);
  const head = useRef<Group>(null);
  const torso = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const glow = useRef<MeshBasicMaterial>(null);
  const pointer = useNormalizedPointer();
  const elapsed = useRef(0);
  const intro = useRef(0);
  const look = useRef({ yaw: 0, pitch: 0, eyeX: 0, eyeY: 0 });
  const hover = useRef(0);
  // Speech bubble at the end of the page (0 hidden, 1 shown).
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleTail = useRef<HTMLSpanElement>(null);
  const bubbleAnchor = useRef<Group>(null);
  const contactSection = useRef<HTMLElement | null>(null);
  const thanksShown = useRef(0);

  const travel = useRef<Record<keyof GlobeKey, Damped>>({
    x: { value: SECTION_KEYS[0].x, velocity: 0 },
    y: { value: SECTION_KEYS[0].y, velocity: 0 },
    scale: { value: SECTION_KEYS[0].scale, velocity: 0 },
    presence: { value: SECTION_KEYS[0].presence, velocity: 0 },
  });

  const snap = useRef(true);
  const pathTarget = useGlobePath(snap);

  const viewport = useThree((state) => state.viewport);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useFrame((_, delta) => {
    const step = Math.min(delta, 1 / 30);
    if (!paused) elapsed.current += step;
    const time = elapsed.current;

    intro.current = Math.min(1, intro.current + step / GLOBE.introDuration);
    const eased = 1 - Math.pow(1 - intro.current, 3);

    const sampled = pathTarget.current;
    const path = compact
      ? {
          x: sampled.x,
          y: sampled.y + GLOBE.compactDrop,
          scale: sampled.scale * GLOBE.compactScale,
          presence: sampled.presence,
        }
      : sampled;

    if (snap.current) {
      snap.current = false;
      for (const channel of ["x", "y", "scale", "presence"] as const) {
        travel.current[channel].value = path[channel];
        travel.current[channel].velocity = 0;
      }
    } else {
      const stiffness = GLOBE.travelStiffness;
      damp(travel.current.x, path.x, stiffness, step);
      damp(travel.current.y, path.y, stiffness, step);
      damp(travel.current.scale, path.scale, stiffness, step);
      damp(travel.current.presence, path.presence, stiffness, step);
    }

    const offsetX = travel.current.x.value;
    const offsetY = travel.current.y.value;
    const presence = clamp01(travel.current.presence.value);

    const fit =
      (Math.min(viewport.width, viewport.height) *
        GLOBE.fitFraction *
        Math.max(0.05, travel.current.scale.value) *
        presence) /
      GLOBE_OUTER_RADIUS;
    const worldRadius = GLOBE_OUTER_RADIUS * fit;
    const centreX = viewport.width * offsetX;
    const centreY = viewport.height * offsetY;

    const lens = camera as PerspectiveCamera;
    if (lens.isPerspectiveCamera) {
      lens.setViewOffset(
        size.width,
        size.height,
        -offsetX * size.width,
        offsetY * size.height,
        size.width,
        size.height,
      );
      lens.updateProjectionMatrix();
    }

    // Cursor relative to the robot, in robot radii (x right, y up).
    const ndcRadiusX = Math.max(1e-4, worldRadius / (viewport.width / 2));
    const ndcRadiusY = Math.max(1e-4, worldRadius / (viewport.height / 2));
    const dx =
      (pointer.current.x - centreX / (viewport.width / 2)) / ndcRadiusX;
    const dy =
      (pointer.current.y - centreY / (viewport.height / 2)) / ndcRadiusY;
    const reach = Math.sqrt(dx * dx + dy * dy);
    const hoverTarget = (1 - smoothstep(0.7, 1.4, reach)) * presence;
    hover.current +=
      (hoverTarget - hover.current) * Math.min(1, step / GLOBE.hoverSmoothing);

    if (!robot.current) return;

    // Look at the cursor: full turn about 3 radii away, softer up close.
    const soft = Math.min(1, reach / 3);
    const dirX = reach > 1e-3 ? dx / reach : 0;
    const dirY = reach > 1e-3 ? dy / reach : 0;
    const target = {
      yaw: clamp(dirX * soft * ROBOT.maxYaw * 1.2, ROBOT.maxYaw),
      pitch: clamp(-dirY * soft * ROBOT.maxPitch * 1.2, ROBOT.maxPitch),
      eyeX: dirX * Math.min(1, reach / 1.5) * ROBOT.eyeRangeX,
      eyeY: dirY * Math.min(1, reach / 1.5) * ROBOT.eyeRangeY,
    };
    const follow = Math.min(1, step * ROBOT.lookStiffness);
    for (const key of ["yaw", "pitch", "eyeX", "eyeY"] as const) {
      look.current[key] += (target[key] - look.current[key]) * follow;
    }

    if (head.current) {
      head.current.rotation.set(look.current.pitch, look.current.yaw, 0);
    }
    if (torso.current) {
      torso.current.rotation.set(
        look.current.pitch * ROBOT.torsoFollow * 0.5,
        look.current.yaw * ROBOT.torsoFollow,
        0,
      );
    }
    if (eyes.current) {
      eyes.current.position.x = look.current.eyeX;
      eyes.current.position.y = ROBOT.eyeBaseY + look.current.eyeY;
      // Quick blink every few seconds.
      const phase = paused ? 1 : (time % ROBOT.blinkEvery) / ROBOT.blinkEvery;
      const blink = phase > 0.96 ? Math.abs(phase - 0.98) / 0.02 : 1;
      eyes.current.scale.y = Math.max(0.12, blink);
    }
    if (glow.current) {
      const pulse = paused ? 1 : 0.85 + 0.15 * Math.sin(time * 2.2);
      const [r, g, b] = ROBOT_COLORS.glow;
      const boost = 1 + hover.current * 0.5;
      glow.current.color.setRGB(
        r * pulse * boost,
        g * pulse * boost,
        b * pulse * boost,
      );
    }

    const bob = paused
      ? 0
      : Math.sin(time * ROBOT.bobSpeed) * ROBOT.bobAmplitude;
    robot.current.position.set(0, bob * fit, 0);
    robot.current.scale.setScalar(fit * (0.6 + 0.4 * eased));

    // "Thanks for the visit!" from the Contact section to the end of the page.
    contactSection.current ??= document.getElementById("contact");
    const contactTop =
      contactSection.current?.getBoundingClientRect().top ?? Infinity;
    const want =
      contactTop < window.innerHeight * 0.6 && presence > 0.3 ? 1 : 0;
    thanksShown.current +=
      (want - thanksShown.current) * Math.min(1, delta * 7);
    // The bubble sits on the side of the head that faces the middle of the screen.
    const onLeft = offsetX < 0;
    bubbleAnchor.current?.position.set(onLeft ? 0.85 : -0.75, 1.55, 0.4);
    if (bubble.current && bubbleTail.current) {
      const v = thanksShown.current;
      bubble.current.style.opacity = v.toFixed(3);
      bubble.current.style.transformOrigin = onLeft ? "0% 100%" : "100% 100%";
      bubble.current.style.transform = `translate(${onLeft ? "0%" : "-100%"}, -100%) scale(${0.7 + 0.3 * v})`;
      bubbleTail.current.style.left = onLeft ? "1.25rem" : "auto";
      bubbleTail.current.style.right = onLeft ? "auto" : "1.25rem";
    }

    const showing = presence > 0.005;
    robot.current.visible = showing;
    idleFrames.current = showing ? 0 : idleFrames.current + 1;
    dormant.current = idleFrames.current > 2;
  });

  return (
    <group ref={robot}>
      <RobotBust head={head} torso={torso} eyes={eyes} glow={glow} />
      <group ref={bubbleAnchor}>
        <Html zIndexRange={[2, 0]} pointerEvents="none">
          <div
            ref={bubble}
            aria-hidden
            style={{ opacity: 0 }}
            className="pointer-events-none relative whitespace-nowrap rounded-2xl bg-white px-4 py-2.5 text-base font-semibold text-[#0b1226] shadow-[0_8px_30px_rgba(59,130,246,0.35)] md:text-lg"
          >
            {thanks}
            <span
              ref={bubbleTail}
              className="absolute -bottom-2 h-4 w-4 rotate-45 rounded-sm bg-white"
            />
          </div>
        </Html>
      </group>
    </group>
  );
};
