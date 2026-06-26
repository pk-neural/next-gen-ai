import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrameId;

    const onMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      
      // Update position
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });

      // Check if hovering over clickable element
      const target = e.target;
      const isClickable = 
        target.closest('a') || 
        target.closest('button') || 
        window.getComputedStyle(target).cursor === 'pointer';

      setIsHovering(Boolean(isClickable));
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Tiny inner dot */}
      <div
        className="fixed pointer-events-none z-[10000] w-1.5 h-1.5 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isHovering ? 'scale(0)' : 'scale(1)'}`,
        }}
        aria-hidden="true"
      />
      
      {/* Outer ring / magnetic glow */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full border border-accent/40 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out flex items-center justify-center"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovering ? '48px' : '24px',
          height: isHovering ? '48px' : '24px',
          backgroundColor: isHovering ? 'rgba(255, 200, 1, 0.1)' : 'transparent',
          boxShadow: isHovering ? '0 0 20px rgba(255, 200, 1, 0.2)' : 'none',
        }}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
