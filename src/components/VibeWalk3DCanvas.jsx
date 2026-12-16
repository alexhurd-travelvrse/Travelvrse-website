import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SparkRenderer, SplatMesh } from '@sparkjsdev/spark';

const SPZ_CACHE_NAME = 'travelvrse-vibe-walk-spz-v1';
const LOOK_SPEED = 0.0036;
const MAX_PITCH = Math.PI / 3.15; // Cap vertical pitch to avoid 360 zenith/nadir pinch
const MAX_SAFE_STEP_M = 0.2;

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

export default function VibeWalk3DCanvas({
  sceneConfig,
  activePin = null,
  resetNonce = 0,
  onProgress,
  onLoaded,
  onError
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const activePinRef = useRef(activePin);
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

  const schedulePinGlide = (pin, cfg) => {
    const engine = engineRef.current;
    if (!engine || !pin?.cameraPos || !Array.isArray(pin.cameraPos)) return;
    const startPos = toStartPos(cfg);
    const anchor = new THREE.Vector3(startPos[0], startPos[1], startPos[2]);
    const rawTarget = new THREE.Vector3(pin.cameraPos[0], pin.cameraPos[1], pin.cameraPos[2]);

    const offsetXZ = new THREE.Vector2(rawTarget.x - anchor.x, rawTarget.z - anchor.z);
    if (offsetXZ.length() > MAX_SAFE_STEP_M) {
      offsetXZ.normalize().multiplyScalar(MAX_SAFE_STEP_M);
    }
    const safePos = new THREE.Vector3(anchor.x + offsetXZ.x, anchor.y, anchor.z + offsetXZ.y);

    let targetLookAt = null;
    if (Array.isArray(pin.lookAt) && pin.lookAt.length === 3) {
      targetLookAt = new THREE.Vector3(pin.lookAt[0], anchor.y, pin.lookAt[2]);
    } else if (rawTarget.distanceTo(safePos) > 0.15) {
      targetLookAt = new THREE.Vector3(rawTarget.x, anchor.y, rawTarget.z);
    }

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

  // Mount Three.js + SparkRenderer once while modal 3D session is active
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let renderer;
    let spark;
    try {
      const isMobile = typeof window !== 'undefined' && (window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent));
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

      const engine = {
        renderer,
        scene,
        camera,
        spark,
        splatMesh: null,
        isDragging: false,
        activePointerId: null,
        prevPointer: { x: 0, y: 0 },
        rotVel: { x: 0, y: 0 },
        glide: {
          active: false,
          untilMs: 0,
          targetPos: null,
          targetLookAt: null,
          targetRotQuat: null,
          targetFov: null
        },
        rafId: 0
      };
      engineRef.current = engine;

      const handleContextLost = (e) => {
        e.preventDefault();
        onErrorRef.current?.('webgl_context_lost');
      };

      const handlePointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target?.closest?.('button, a, input, select, textarea, .no-camera-drag')) return;
        engine.isDragging = true;
        engine.activePointerId = e.pointerId;
        engine.prevPointer = { x: e.clientX, y: e.clientY };
        engine.rotVel = { x: 0, y: 0 };
        engine.glide.active = false;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {}
      };

      const handlePointerMove = (e) => {
        if (!engine.isDragging || (engine.activePointerId !== null && e.pointerId !== engine.activePointerId)) return;
        const dx = e.clientX - engine.prevPointer.x;
        const dy = e.clientY - engine.prevPointer.y;
        engine.prevPointer = { x: e.clientX, y: e.clientY };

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
          try {
            canvas.releasePointerCapture(e.pointerId);
          } catch {}
        }
      };

      const handleWheel = (e) => {
        if (e.target?.closest?.('.no-camera-drag, button, a')) return;
        e.preventDefault();
        engine.glide.active = false;
        const nextFov = Math.max(50, Math.min(82, camera.fov + (e.deltaY > 0 ? 1.8 : -1.8)));
        if (Math.abs(nextFov - camera.fov) > 0.01) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }
      };

      canvas.addEventListener('webglcontextlost', handleContextLost, false);
      canvas.addEventListener('pointerdown', handlePointerDown);
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
      canvas.addEventListener('wheel', handleWheel, { passive: false });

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

      const animate = () => {
        engine.rafId = requestAnimationFrame(animate);
        const now = performance.now();

        if (!engine.isDragging && engine.glide.active) {
          if (now < engine.glide.untilMs) {
            if (engine.glide.targetPos) {
              camera.position.lerp(engine.glide.targetPos, 0.08);
            }
            if (engine.glide.targetLookAt) {
              lookMatrix.lookAt(camera.position, engine.glide.targetLookAt, camera.up);
              targetQuat.setFromRotationMatrix(lookMatrix);
              camera.quaternion.slerp(targetQuat, 0.08);
            } else if (engine.glide.targetRotQuat) {
              camera.quaternion.slerp(engine.glide.targetRotQuat, 0.08);
            }
            if (engine.glide.targetFov && Math.abs(camera.fov - engine.glide.targetFov) > 0.05) {
              camera.fov = THREE.MathUtils.lerp(camera.fov, engine.glide.targetFov, 0.08);
              camera.updateProjectionMatrix();
            }
          } else {
            engine.glide.active = false;
          }
        } else if (
          !engine.isDragging &&
          (Math.abs(engine.rotVel.x) > 0.0001 || Math.abs(engine.rotVel.y) > 0.0001)
        ) {
          const euler = new THREE.Euler(0, 0, 0, 'YXZ').setFromQuaternion(camera.quaternion);
          euler.y += engine.rotVel.y;
          euler.x = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, euler.x + engine.rotVel.x));
          euler.z = 0;
          camera.quaternion.setFromEuler(euler);
          engine.rotVel.x *= 0.92;
          engine.rotVel.y *= 0.92;
        }

        renderer.render(scene, camera);
      };

      engine.rafId = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(engine.rafId);
        resizeObserver.disconnect();
        canvas.removeEventListener('webglcontextlost', handleContextLost);
        canvas.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        window.removeEventListener('pointercancel', handlePointerUp);
        canvas.removeEventListener('wheel', handleWheel);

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
          renderer.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {}
        engineRef.current = null;
      };
    } catch (err) {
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

        const isMobile = typeof window !== 'undefined' && (window.innerWidth <= 768 || /Mobi|Android/i.test(navigator.userAgent));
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

  // Smooth camera re-centre when Reset View is tapped
  useEffect(() => {
    if (!resetNonce || !engineRef.current || !sceneConfig) return;
    const engine = engineRef.current;
    const startPos = toStartPos(sceneConfig);
    const startRotRad = toStartRotRad(sceneConfig);
    engine.rotVel = { x: 0, y: 0 };
    engine.glide = {
      active: true,
      untilMs: performance.now() + 1500,
      targetPos: new THREE.Vector3(startPos[0], startPos[1], startPos[2]),
      targetLookAt: null,
      targetRotQuat: new THREE.Quaternion().setFromEuler(
        new THREE.Euler(startRotRad[0], startRotRad[1], startRotRad[2], 'XYZ')
      ),
      targetFov: 75
    };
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
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          touchAction: 'none'
        }}
      />
    </div>
  );
}
