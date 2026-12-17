import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SparkRenderer, SplatMesh } from '@sparkjsdev/spark';
import { SPZ_CACHE_NAME, preloadSplatAsset } from '../utils/splatPreloader';

export { preloadSplatAsset };

const MAX_SPEED = 3.6;
const ACCELERATION = 14.0;
const FRICTION = 8.5;
const LOOK_SPEED = 0.0036;
const TURN_SPEED = 2.2;
const MAX_PITCH = Math.PI / 3.15; // Cap vertical pitch to avoid 360 zenith/nadir pinch
const SWEET_SPOT_RADIUS = 0.65;
const MAX_LEASH_RADIUS = 0.9;
const PIN_GLIDE_STEP_M = 0.45;

function toStartPos(sceneConfig) {
  return Array.isArray(sceneConfig?.startPos) && sceneConfig.startPos.length === 3
    ? sceneConfig.startPos
    : [0, 2, 1.8];
}

function toStartRotRad(sceneConfig) {
  const deg = Array.isArray(sceneConfig?.startRotDeg) && sceneConfig.startRotDeg.length === 3
    ? sceneConfig.startRotDeg
    : [0, 0, 0];
  const factor = Math.PI / 180;
  return [deg[0] * factor, deg[1] * factor, deg[2] * factor];
}

function isInteractiveTarget(target) {
  return Boolean(
    target?.closest?.('button, a, input, select, textarea, .no-camera-drag, .joystick-container')
  );
}

export default function VibeWalk3DCanvas({
  sceneConfig,
  activePin = null,
  resetNonce = 0,
  disabled = false,
  onProgress,
  onLoaded,
  onError
}) {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const activePinRef = useRef(activePin);
  const sceneConfigRef = useRef(sceneConfig);
  const disabledRef = useRef(disabled);
  const splatReadyRef = useRef(false);

  const onProgressRef = useRef(onProgress);
  const onLoadedRef = useRef(onLoaded);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  useEffect(() => {
    onLoadedRef.current = onLoaded;
  }, [onLoaded]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    activePinRef.current = activePin;
  }, [activePin]);

  useEffect(() => {
    sceneConfigRef.current = sceneConfig;
  }, [sceneConfig]);

  useEffect(() => {
    disabledRef.current = disabled;
    if (disabled && engineRef.current) {
      engineRef.current.moveState = {
        forward: false,
        backward: false,
        left: false,
        right: false,
        turnLeft: false,
        turnRight: false,
        intensity: 1.0
      };
      engineRef.current.isDragging = false;
      engineRef.current.activePointerId = null;
    }
  }, [disabled]);

  const schedulePinGlide = (pin, cfg) => {
    const engine = engineRef.current;
    if (!engine || !pin?.cameraPos || !Array.isArray(pin.cameraPos)) return;
    const startPos = toStartPos(cfg);
    const anchor = new THREE.Vector3(startPos[0], startPos[1], startPos[2]);
    const rawTarget = new THREE.Vector3(pin.cameraPos[0], pin.cameraPos[1], pin.cameraPos[2]);

    const offsetXZ = new THREE.Vector2(rawTarget.x - anchor.x, rawTarget.z - anchor.z);
    if (offsetXZ.length() > PIN_GLIDE_STEP_M) {
      offsetXZ.normalize().multiplyScalar(PIN_GLIDE_STEP_M);
    }
    const safePos = new THREE.Vector3(anchor.x + offsetXZ.x, anchor.y, anchor.z + offsetXZ.y);

    let targetLookAt = null;
    if (Array.isArray(pin.lookAt) && pin.lookAt.length === 3) {
      targetLookAt = new THREE.Vector3(pin.lookAt[0], anchor.y, pin.lookAt[2]);
    } else if (rawTarget.distanceTo(safePos) > 0.15) {
      targetLookAt = new THREE.Vector3(rawTarget.x, anchor.y, rawTarget.z);
    }

    engine.velocity.set(0, 0, 0);
    engine.rotVel.x = 0;
    engine.rotVel.y = 0;
    engine.glide = {
      active: true,
      untilMs: performance.now() + 1500,
      targetPos: safePos,
      targetLookAt,
      targetRotQuat: null,
      targetFov: 60
    };
  };

  const triggerResetGlide = () => {
    const engine = engineRef.current;
    const cfg = sceneConfigRef.current;
    if (!engine || !cfg) return;
    const startPos = toStartPos(cfg);
    const startRotRad = toStartRotRad(cfg);
    engine.velocity.set(0, 0, 0);
    engine.rotVel = { x: 0, y: 0 };
    engine.glide = {
      active: true,
      untilMs: performance.now() + 1200,
      targetPos: new THREE.Vector3(startPos[0], startPos[1], startPos[2]),
      targetLookAt: null,
      targetRotQuat: new THREE.Quaternion().setFromEuler(
        new THREE.Euler(startRotRad[0], startRotRad[1], startRotRad[2], 'XYZ')
      ),
      targetFov: 75
    };
  };

  // Mount Three.js + SparkRenderer once while modal 3D session is active
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'none';
    container.replaceChildren(canvas);

    let isDisposing = false;
    let renderer;
    let spark;
    try {
      const isMobile =
        typeof window !== 'undefined' &&
        (window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent));
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width || window.innerWidth));
      const height = Math.max(1, Math.floor(rect.height || window.innerHeight));
      renderer.setSize(width, height, false);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#080e1a');

      const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 5000);
      spark = new SparkRenderer({
        renderer,
        autoUpdate: true,
        focalAdjustment: 1.0,
        minPixelRadius: 0.8,
        preBlurAmount: 0.08,
        blurAmount: 0.0,
        maxStdDev: Math.sqrt(8)
      });
      scene.add(spark);

      const initPos = toStartPos(sceneConfigRef.current);
      const engine = {
        renderer,
        scene,
        camera,
        spark,
        splatMesh: null,
        anchorPos: new THREE.Vector3(initPos[0], initPos[1], initPos[2]),
        velocity: new THREE.Vector3(0, 0, 0),
        moveState: {
          forward: false,
          backward: false,
          left: false,
          right: false,
          turnLeft: false,
          turnRight: false,
          intensity: 1.0
        },
        isDragging: false,
        activePointerId: null,
        prevPointer: { x: 0, y: 0 },
        dragDistance: 0,
        orbitDispatched: false,
        rotVel: { x: 0, y: 0 },
        glide: {
          active: false,
          untilMs: 0,
          targetPos: null,
          targetLookAt: null,
          targetRotQuat: null,
          targetFov: null
        },
        lastTime: performance.now(),
        rafId: 0
      };
      engineRef.current = engine;

      const handleContextLost = (e) => {
        e.preventDefault();
        if (isDisposing) return;
        onErrorRef.current?.('webgl_context_lost');
      };

      const handlePointerDown = (e) => {
        if (disabledRef.current) return;
        if (e.button !== undefined && e.button !== 0) return;
        if (isInteractiveTarget(e.target)) return;
        engine.isDragging = true;
        engine.activePointerId = e.pointerId;
        engine.prevPointer = { x: e.clientX, y: e.clientY };
        engine.dragDistance = 0;
        engine.orbitDispatched = false;
        engine.rotVel = { x: 0, y: 0 };
        engine.glide.active = false;
        container.style.cursor = 'grabbing';
        window.dispatchEvent(
          new CustomEvent('scene-orbit-active', { detail: { isOrbiting: true } })
        );
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {}
      };

      const handlePointerMove = (e) => {
        if (
          !engine.isDragging ||
          disabledRef.current ||
          (engine.activePointerId !== null && e.pointerId !== engine.activePointerId)
        ) {
          return;
        }
        const dx = e.clientX - engine.prevPointer.x;
        const dy = e.clientY - engine.prevPointer.y;
        engine.prevPointer = { x: e.clientX, y: e.clientY };
        engine.dragDistance += Math.hypot(dx, dy);

        if (!engine.orbitDispatched && engine.dragDistance > 6) {
          engine.orbitDispatched = true;
          window.dispatchEvent(new CustomEvent('scene-orbit-start'));
        }

        engine.rotVel.y = -dx * LOOK_SPEED * 1.4;
        engine.rotVel.x = -dy * LOOK_SPEED * 1.4;

        const euler = new THREE.Euler(0, 0, 0, 'YXZ').setFromQuaternion(camera.quaternion);
        euler.y -= dx * LOOK_SPEED;
        euler.x = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, euler.x - dy * LOOK_SPEED));
        euler.z = 0;
        camera.quaternion.setFromEuler(euler);
      };

      const handlePointerUp = (e) => {
        if (engine.activePointerId !== null && e.pointerId === engine.activePointerId) {
          engine.isDragging = false;
          engine.activePointerId = null;
          container.style.cursor = 'grab';
          window.dispatchEvent(
            new CustomEvent('scene-orbit-active', { detail: { isOrbiting: false } })
          );
          try {
            canvas.releasePointerCapture(e.pointerId);
          } catch {}
        }
      };

      const handleWheel = (e) => {
        if (disabledRef.current || isInteractiveTarget(e.target)) return;
        e.preventDefault();
        engine.glide.active = false;

        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        camDir.y = 0;
        if (camDir.lengthSq() > 0.0001) {
          camDir.normalize();
        } else {
          camDir.set(0, 0, -1);
        }

        const scrollDir = e.deltaY < 0 ? 1 : -1;
        const scrollSpeed = Math.min(Math.max(Math.abs(e.deltaY) * 0.015, 0.25), 1.2);
        engine.velocity.addScaledVector(camDir, scrollDir * scrollSpeed * 6.0);
        window.dispatchEvent(new CustomEvent('player-moved'));
      };

      const handleKeyDown = (e) => {
        if (disabledRef.current) return;
        if (e.metaKey || e.ctrlKey) return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;

        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }

        let moved = false;
        switch (e.code) {
          case 'KeyW':
          case 'ArrowUp':
            engine.moveState.forward = true;
            moved = true;
            break;
          case 'KeyS':
          case 'ArrowDown':
            engine.moveState.backward = true;
            moved = true;
            break;
          case 'KeyA':
            engine.moveState.left = true;
            moved = true;
            break;
          case 'KeyD':
            engine.moveState.right = true;
            moved = true;
            break;
          case 'ArrowLeft':
          case 'KeyQ':
            engine.moveState.turnLeft = true;
            moved = true;
            break;
          case 'ArrowRight':
          case 'KeyE':
            engine.moveState.turnRight = true;
            moved = true;
            break;
          default:
            break;
        }

        if (moved) {
          engine.glide.active = false;
          engine.moveState.intensity = 1.0;
          window.dispatchEvent(new CustomEvent('player-moved'));
        }
      };

      const handleKeyUp = (e) => {
        switch (e.code) {
          case 'KeyW':
          case 'ArrowUp':
            engine.moveState.forward = false;
            break;
          case 'KeyS':
          case 'ArrowDown':
            engine.moveState.backward = false;
            break;
          case 'KeyA':
            engine.moveState.left = false;
            break;
          case 'KeyD':
            engine.moveState.right = false;
            break;
          case 'ArrowLeft':
          case 'KeyQ':
            engine.moveState.turnLeft = false;
            break;
          case 'ArrowRight':
          case 'KeyE':
            engine.moveState.turnRight = false;
            break;
          default:
            break;
        }
      };

      const handleBlur = () => {
        engine.moveState = {
          forward: false,
          backward: false,
          left: false,
          right: false,
          turnLeft: false,
          turnRight: false,
          intensity: 1.0
        };
        if (engine.isDragging) {
          engine.isDragging = false;
          engine.activePointerId = null;
          container.style.cursor = 'grab';
          window.dispatchEvent(
            new CustomEvent('scene-orbit-active', { detail: { isOrbiting: false } })
          );
        }
      };

      const handleJoystickMove = (e) => {
        if (disabledRef.current) return;
        const { x = 0, y = 0 } = e.detail || {};
        engine.glide.active = false;
        engine.moveState.forward = y < -0.1;
        engine.moveState.backward = y > 0.1;
        engine.moveState.left = x < -0.1;
        engine.moveState.right = x > 0.1;
        engine.moveState.intensity = Math.min(1.0, Math.hypot(x, y));
        window.dispatchEvent(new CustomEvent('player-moved'));
      };

      const handleJoystickEnd = () => {
        engine.moveState.forward = false;
        engine.moveState.backward = false;
        engine.moveState.left = false;
        engine.moveState.right = false;
        engine.moveState.intensity = 1.0;
      };

      const handleForceReset = () => {
        triggerResetGlide();
      };

      canvas.addEventListener('webglcontextlost', handleContextLost, false);
      canvas.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
      canvas.addEventListener('wheel', handleWheel, { passive: false });
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      window.addEventListener('blur', handleBlur);
      window.addEventListener('joystick-move', handleJoystickMove);
      window.addEventListener('joystick-end', handleJoystickEnd);
      window.addEventListener('force-camera-reset', handleForceReset);

      const resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
      resizeObserver.observe(container);

      const lookMatrix = new THREE.Matrix4();
      const targetQuat = new THREE.Quaternion();
      const camDir = new THREE.Vector3();
      const camUpFallback = new THREE.Vector3();
      const strafeVec = new THREE.Vector3();
      const inputVec = new THREE.Vector3();
      const debugEuler = new THREE.Euler(0, 0, 0, 'YXZ');

      const animate = () => {
        engine.rafId = requestAnimationFrame(animate);
        const now = performance.now();
        const delta = Math.min(0.05, Math.max(0.001, (now - engine.lastTime) / 1000));
        engine.lastTime = now;

        if (!engine.isDragging && engine.glide.active) {
          if (now < engine.glide.untilMs) {
            const glideAlpha = 1 - Math.exp(-5.5 * delta);
            if (engine.glide.targetPos) {
              camera.position.lerp(engine.glide.targetPos, glideAlpha);
            }
            if (engine.glide.targetLookAt) {
              lookMatrix.lookAt(camera.position, engine.glide.targetLookAt, camera.up);
              targetQuat.setFromRotationMatrix(lookMatrix);
              camera.quaternion.slerp(targetQuat, glideAlpha);
            } else if (engine.glide.targetRotQuat) {
              camera.quaternion.slerp(engine.glide.targetRotQuat, glideAlpha);
            }
            if (engine.glide.targetFov && Math.abs(camera.fov - engine.glide.targetFov) > 0.05) {
              camera.fov = THREE.MathUtils.lerp(camera.fov, engine.glide.targetFov, glideAlpha);
              camera.updateProjectionMatrix();
            }
          } else {
            if (engine.glide.targetPos) {
              camera.position.copy(engine.glide.targetPos);
            }
            if (engine.glide.targetLookAt) {
              lookMatrix.lookAt(camera.position, engine.glide.targetLookAt, camera.up);
              targetQuat.setFromRotationMatrix(lookMatrix);
              camera.quaternion.copy(targetQuat);
            } else if (engine.glide.targetRotQuat) {
              camera.quaternion.copy(engine.glide.targetRotQuat);
            }
            if (engine.glide.targetFov && Math.abs(camera.fov - engine.glide.targetFov) > 0.05) {
              camera.fov = engine.glide.targetFov;
              camera.updateProjectionMatrix();
            }
            engine.glide.active = false;
          }
        } else {
          // 1. Rotational inertia after pointer drag
          if (
            !engine.isDragging &&
            (Math.abs(engine.rotVel.x) > 0.0001 || Math.abs(engine.rotVel.y) > 0.0001)
          ) {
            const euler = new THREE.Euler(0, 0, 0, 'YXZ').setFromQuaternion(camera.quaternion);
            euler.y += engine.rotVel.y;
            euler.x = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, euler.x + engine.rotVel.x));
            euler.z = 0;
            camera.quaternion.setFromEuler(euler);
            engine.rotVel.x *= 0.94;
            engine.rotVel.y *= 0.94;
          }

          // 2. Smooth keyboard turning (ArrowLeft / ArrowRight / Q / E)
          const { forward, backward, left, right, turnLeft, turnRight, intensity } = engine.moveState;
          if (turnLeft || turnRight) {
            const euler = new THREE.Euler(0, 0, 0, 'YXZ').setFromQuaternion(camera.quaternion);
            if (turnLeft) euler.y += TURN_SPEED * delta;
            if (turnRight) euler.y -= TURN_SPEED * delta;
            euler.z = 0;
            camera.quaternion.setFromEuler(euler);
          }

          // 3. First-person WASD / Arrows / Joystick / Wheel walking within Elastic Sweet-Spot Leash
          if (forward || backward || left || right) {
            camera.getWorldDirection(camDir);
            camDir.y = 0;
            if (camDir.lengthSq() > 0.0001) {
              camDir.normalize();
            } else {
              camUpFallback.set(0, 1, 0).applyQuaternion(camera.quaternion);
              camUpFallback.y = 0;
              if (camUpFallback.lengthSq() > 0.0001) {
                camDir.copy(camUpFallback).normalize();
              } else {
                camDir.set(0, 0, -1);
              }
            }

            strafeVec.set(1, 0, 0).applyQuaternion(camera.quaternion);
            strafeVec.y = 0;
            if (strafeVec.lengthSq() > 0.0001) strafeVec.normalize();

            inputVec.set(0, 0, 0);
            if (forward) inputVec.add(camDir);
            if (backward) inputVec.sub(camDir);
            if (left) inputVec.sub(strafeVec);
            if (right) inputVec.add(strafeVec);

            if (inputVec.lengthSq() > 0) {
              inputVec.normalize();
              engine.velocity.addScaledVector(inputVec, ACCELERATION * (intensity || 1) * delta);
            }
          }

          const damping = Math.exp(-FRICTION * delta);
          engine.velocity.multiplyScalar(damping);
          if (engine.velocity.length() > MAX_SPEED) {
            engine.velocity.setLength(MAX_SPEED);
          }
          if (engine.velocity.lengthSq() < 0.001) {
            engine.velocity.set(0, 0, 0);
          }

          if (engine.velocity.lengthSq() > 0) {
            const moveStep = engine.velocity.clone().multiplyScalar(delta);
            const candidatePos = camera.position.clone().add(moveStep);
            const anchor = engine.anchorPos;
            const dx = candidatePos.x - anchor.x;
            const dz = candidatePos.z - anchor.z;
            const distXZ = Math.hypot(dx, dz);

            if (distXZ > MAX_LEASH_RADIUS) {
              const angle = Math.atan2(dz, dx);
              candidatePos.x = anchor.x + Math.cos(angle) * MAX_LEASH_RADIUS;
              candidatePos.z = anchor.z + Math.sin(angle) * MAX_LEASH_RADIUS;
              engine.velocity.multiplyScalar(0.35);
              camera.position.copy(candidatePos);
            } else if (distXZ > SWEET_SPOT_RADIUS) {
              const resist =
                1.0 -
                Math.min(
                  0.85,
                  ((distXZ - SWEET_SPOT_RADIUS) / (MAX_LEASH_RADIUS - SWEET_SPOT_RADIUS)) * 0.85
                );
              camera.position.addScaledVector(moveStep, resist);
            } else {
              camera.position.add(moveStep);
            }
          }

          // Hard safety clamp around splat core
          const curDx = camera.position.x - engine.anchorPos.x;
          const curDz = camera.position.z - engine.anchorPos.z;
          const curDistXZ = Math.hypot(curDx, curDz);
          if (curDistXZ > MAX_LEASH_RADIUS) {
            const clampAngle = Math.atan2(curDz, curDx);
            camera.position.x = engine.anchorPos.x + Math.cos(clampAngle) * MAX_LEASH_RADIUS;
            camera.position.z = engine.anchorPos.z + Math.sin(clampAngle) * MAX_LEASH_RADIUS;
          }
        }

        if (typeof window !== 'undefined') {
          debugEuler.setFromQuaternion(camera.quaternion, 'YXZ');
          window.__VIBE_WALK_CAMERA__ = {
            sceneId: sceneConfigRef.current?.id || null,
            pos: [
              Number(camera.position.x.toFixed(4)),
              Number(camera.position.y.toFixed(4)),
              Number(camera.position.z.toFixed(4))
            ],
            yaw: Number(debugEuler.y.toFixed(4)),
            pitch: Number(debugEuler.x.toFixed(4)),
            fov: Number(camera.fov.toFixed(2)),
            loaded: splatReadyRef.current
          };
        }

        renderer.render(scene, camera);
      };

      engine.rafId = requestAnimationFrame(animate);

      return () => {
        isDisposing = true;
        cancelAnimationFrame(engine.rafId);
        resizeObserver.disconnect();
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
        canvas.removeEventListener('wheel', handleWheel);
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        window.removeEventListener('blur', handleBlur);
        window.removeEventListener('joystick-move', handleJoystickMove);
        window.removeEventListener('joystick-end', handleJoystickEnd);
        window.removeEventListener('force-camera-reset', handleForceReset);
        if (typeof window !== 'undefined') {
          delete window.__VIBE_WALK_CAMERA__;
        }

        if (engine.splatMesh) {
          scene.remove(engine.splatMesh);
          try {
            engine.splatMesh.dispose?.();
          } catch {}
          engine.splatMesh = null;
        }
        try {
          spark.geometry?.dispose?.();
          spark.material?.dispose?.();
        } catch {}
        try {
          renderer.dispose();
        } catch {}
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
        engineRef.current = null;
      };
    } catch (err) {
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
      onErrorRef.current?.(err?.message || 'webgl_init_failed');
      return undefined;
    }
  }, []);

  // Load .spz scene on mount or scene switch
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || !sceneConfig?.splatUrl) return undefined;

    splatReadyRef.current = false;
    const { scene, camera, renderer } = engine;
    const startPos = toStartPos(sceneConfig);
    const startRotRad = toStartRotRad(sceneConfig);

    engine.anchorPos.set(startPos[0], startPos[1], startPos[2]);
    engine.velocity.set(0, 0, 0);
    camera.position.set(startPos[0], startPos[1], startPos[2]);
    camera.rotation.order = 'XYZ';
    camera.rotation.set(startRotRad[0], startRotRad[1], startRotRad[2]);
    camera.fov = 75;
    camera.updateProjectionMatrix();
    engine.rotVel = { x: 0, y: 0 };
    engine.glide.active = false;

    if (engine.splatMesh) {
      scene.remove(engine.splatMesh);
      try {
        engine.splatMesh.dispose?.();
      } catch {}
      engine.splatMesh = null;
    }

    const abortController = new AbortController();
    let mountedMesh = null;

    const loadSplat = async () => {
      try {
        onProgressRef.current?.(0);
        let bytes = null;

        if (typeof window !== 'undefined' && 'caches' in window) {
          try {
            const diskCache = await window.caches.open(SPZ_CACHE_NAME);
            const cachedRes = await diskCache.match(sceneConfig.splatUrl);
            if (cachedRes && cachedRes.ok) {
              const buf = await cachedRes.arrayBuffer();
              bytes = new Uint8Array(buf);
              onProgressRef.current?.(100);
            }
          } catch {}
        }

        if (abortController.signal.aborted) return;

        if (!bytes) {
          const response = await fetch(sceneConfig.splatUrl, {
            mode: 'cors',
            credentials: 'omit',
            signal: abortController.signal
          });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status} fetching splat`);
          }

          const contentLength = Number(response.headers.get('Content-Length') || 0);
          if (response.body?.getReader) {
            const reader = response.body.getReader();
            const chunks = [];
            let received = 0;

            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (abortController.signal.aborted) {
                try {
                  await reader.cancel();
                } catch {}
                return;
              }
              if (value) {
                chunks.push(value);
                received += value.byteLength;
                if (contentLength > 0) {
                  onProgressRef.current?.(Math.min(99, Math.round((received / contentLength) * 100)));
                }
              }
            }

            const combined = new Uint8Array(received);
            let offset = 0;
            for (const chunk of chunks) {
              combined.set(chunk, offset);
              offset += chunk.byteLength;
            }
            bytes = combined;
          } else {
            const buf = await response.arrayBuffer();
            bytes = new Uint8Array(buf);
          }

          if (abortController.signal.aborted) return;

          if (typeof window !== 'undefined' && 'caches' in window && bytes?.byteLength > 0) {
            try {
              const diskCache = await window.caches.open(SPZ_CACHE_NAME);
              await diskCache.put(
                sceneConfig.splatUrl,
                new Response(bytes, {
                  headers: {
                    'Content-Type': 'application/octet-stream',
                    'Cache-Control': 'public, max-age=31536000'
                  }
                })
              );
            } catch {}
          }
        }

        if (abortController.signal.aborted || !engineRef.current) return;

        const isMobile =
          typeof window !== 'undefined' &&
          (window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent));
        mountedMesh = new SplatMesh({
          fileBytes: bytes,
          fileType: 'spz',
          fileName: sceneConfig.splatFileName || 'scene.spz',
          maxSplats: isMobile ? 1200000 : 3000000
        });
        try {
          mountedMesh.maxSh = 2;
        } catch {}

        scene.add(mountedMesh);
        engine.splatMesh = mountedMesh;

        await mountedMesh.initialized;

        if (abortController.signal.aborted || !engineRef.current) {
          scene.remove(mountedMesh);
          try {
            mountedMesh.dispose?.();
          } catch {}
          if (engine.splatMesh === mountedMesh) engine.splatMesh = null;
          return;
        }

        splatReadyRef.current = true;
        onProgressRef.current?.(100);
        renderer.render(scene, camera);
        onLoadedRef.current?.();

        if (activePinRef.current) {
          schedulePinGlide(activePinRef.current, sceneConfig);
        }
      } catch (err) {
        if (abortController.signal.aborted || err?.name === 'AbortError') return;
        onErrorRef.current?.(err?.message || 'splat_load_failed');
      }
    };

    loadSplat();

    return () => {
      abortController.abort();
      splatReadyRef.current = false;
      if (mountedMesh && engineRef.current) {
        engineRef.current.scene.remove(mountedMesh);
        try {
          mountedMesh.dispose?.();
        } catch {}
        if (engineRef.current.splatMesh === mountedMesh) {
          engineRef.current.splatMesh = null;
        }
      }
    };
  }, [sceneConfig?.id, sceneConfig?.splatUrl]);

  // Safe-core camera glide whenever user taps a Scout Pin
  useEffect(() => {
    if (!activePin || !splatReadyRef.current) return;
    schedulePinGlide(activePin, sceneConfig);
  }, [activePin?.id, sceneConfig?.id]);

  // Smooth camera re-centre when Re-Centre / Reset View is tapped
  useEffect(() => {
    if (!resetNonce || !engineRef.current || !sceneConfig) return;
    triggerResetGlide();
  }, [resetNonce, sceneConfig?.id]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        touchAction: 'none',
        cursor: 'grab'
      }}
    />
  );
}
