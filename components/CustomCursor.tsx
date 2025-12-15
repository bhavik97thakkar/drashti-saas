import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on desktop/devices with fine pointer to avoid issues on mobile
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    // Initial setup: center elements
    gsap.set([cursor, follower], { xPercent: -50, yPercent: -50, opacity: 1 });

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.15; // Smoothness factor for the trailing ring

    // Quick setters for high performance updates
    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");
    const xSetFollower = gsap.quickSetter(follower, "x", "px");
    const ySetFollower = gsap.quickSetter(follower, "y", "px");

    // Mouse Move Listener
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // Dot follows immediately
      xSet(mouse.x);
      ySet(mouse.y);
    };

    // Animation Loop for physics-based follower
    const loop = () => {
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;
      xSetFollower(pos.x);
      ySetFollower(pos.y);
      requestAnimationFrame(loop);
    };
    
    // Interactive Hover Listeners
    const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        // Check if element is interactive
        const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], .cursor-hover, label');
        
        if (isInteractive) {
            // Expand and fade ring, hide dot
            gsap.to(follower, { 
                scale: 2.5, 
                backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                borderWidth: 0,
                duration: 0.3 
            });
            gsap.to(cursor, { opacity: 0, duration: 0.3 });
        } else {
            // Reset to default ring
            gsap.to(follower, { 
                scale: 1, 
                backgroundColor: 'transparent',
                borderWidth: '1px',
                duration: 0.3 
            });
            gsap.to(cursor, { opacity: 1, duration: 0.3 });
        }
    };

    const onMouseDown = () => {
        gsap.to(follower, { scale: 0.8, duration: 0.1 });
    };

    const onMouseUp = () => {
        // We don't force scale 1 here to avoid overriding the hover state if still hovering
        gsap.to(follower, { duration: 0.2 }); 
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    
    const raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Inner Dot - Hidden on Mobile */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block" 
      />
      {/* Outer Follower Ring - Hidden on Mobile */}
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-10 h-10 border border-white rounded-full pointer-events-none z-[9998] mix-blend-difference transition-opacity duration-300 hidden md:block" 
      />
    </>
  );
};