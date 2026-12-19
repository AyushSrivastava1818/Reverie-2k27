import React, { useRef, useEffect } from 'react';

/**
 * Tilt3DCard
 * Hardware-accelerated 3D perspective tilt with ref-driven rAF updates (zero React re-renders).
 * Leaves touch scrolling completely unobstructed on mobile devices.
 */
export function Tilt3DCard({
  children,
  className = '',
  style = {},
  maxTilt = 15,
  perspective = 1000,
  scale = 1.04,
  glare = true,
  glareOpacity = 0.35,
  ambientFloat: _ambientFloat = true,
  enableGyro = true,
  onClick = null,
  ...rest
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const isHoveredRef = useRef(false);
  const rafRef = useRef(null);
  const pendingRef = useRef(null);

  const applyTransform = (rotX, rotY, scl, gx, gy, gAlpha, interacting) => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = interacting
      ? 'transform 0.08s ease-out'
      : 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
    card.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(${scl}, ${scl}, ${scl})`;

    if (glareRef.current) {
      glareRef.current.style.opacity = String(gAlpha);
      if (gAlpha > 0) {
        glareRef.current.style.background = `radial-gradient(circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 80%)`;
      }
    }
  };

  const scheduleApply = (rotX, rotY, scl, gx, gy, gAlpha, interacting) => {
    pendingRef.current = { rotX, rotY, scl, gx, gy, gAlpha, interacting };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const p = pendingRef.current;
      if (p) {
        applyTransform(p.rotX, p.rotY, p.scl, p.gx, p.gy, p.gAlpha, p.interacting);
      }
    });
  };

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e) => {
    if (!cardRef.current || isReducedMotion()) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const normX = (x - centerX) / centerX;
    const normY = (y - centerY) / centerY;

    scheduleApply(
      -normY * maxTilt,
      normX * maxTilt,
      scale,
      (x / rect.width) * 100,
      (y / rect.height) * 100,
      glareOpacity,
      true
    );
  };

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    scheduleApply(0, 0, 1, 50, 50, 0, false);
  };

  // Optional gentle gyroscope tilt only on coarse-pointer (mobile) devices
  useEffect(() => {
    if (!enableGyro || typeof window === 'undefined' || isReducedMotion()) return;
    const isTouchDevice = window.matchMedia?.('(pointer: coarse)').matches;
    if (!isTouchDevice) return;

    const handleOrientation = (e) => {
      if (isHoveredRef.current) return;
      const { gamma, beta } = e;
      if (gamma === null || beta === null) return;

      const clampedGamma = Math.max(-30, Math.min(30, gamma));
      const clampedBeta = Math.max(-30, Math.min(30, beta - 45));
      const targetRotY = (clampedGamma / 30) * (maxTilt * 0.7);
      const targetRotX = -(clampedBeta / 30) * (maxTilt * 0.7);
      const alpha = Math.abs(clampedGamma) > 5 || Math.abs(clampedBeta) > 5 ? glareOpacity * 0.6 : 0;

      scheduleApply(
        targetRotX,
        targetRotY,
        1,
        50 + (clampedGamma / 30) * 35,
        50 + (clampedBeta / 30) * 35,
        alpha,
        false
      );
    };

    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [enableGyro, maxTilt, glareOpacity]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transform-gpu ${className}`}
      style={{
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d',
        transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
        transition: 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)',
        ...style
      }}
      {...rest}
    >
      <div
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>

      {glare && (
        <div
          ref={glareRef}
          className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden transition-opacity duration-300"
          style={{
            opacity: 0,
            mixBlendMode: 'overlay',
            zIndex: 30
          }}
        />
      )}
    </div>
  );
}
