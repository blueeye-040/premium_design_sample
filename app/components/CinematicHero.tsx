"use client";
import { useRef, useEffect, useState } from "react";

const FRAME_COUNT = 120;
const PRELOAD_BATCH_SIZE = 20;

export default function CinematicHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedFrames, setLoadedFrames] = useState(0);

  // Preload images
  useEffect(() => {
    let isCancelled = false;
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      
      for (let i = 1; i <= FRAME_COUNT; i++) {
        if (isCancelled) break;
        const img = new Image();
        const frameNum = i.toString().padStart(4, "0");
        img.src = `/frames/kitchen_${frameNum}.jpg`;
        
        await new Promise<void>((resolve) => {
          img.onload = () => {
            loadedImages.push(img);
            setLoadedFrames((prev) => prev + 1);
            resolve();
          };
          img.onerror = () => resolve(); // Skip on error
        });
      }
      
      if (!isCancelled) {
        setImages(loadedImages);
      }
    };
    
    loadImages();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Handle scroll and draw to canvas
  useEffect(() => {
    if (images.length === 0) return;
    
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    // Draw initial frame
    if (images[0]) {
      context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
    }

    let animationFrameId: number;

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Calculate scroll progress based on the container's position relative to viewport
      const maxScroll = el.scrollHeight - window.innerHeight;
      let progress = 0;
      
      if (rect.top < 0) {
        progress = Math.min(1, Math.abs(rect.top) / maxScroll);
      }
      
      // Calculate which frame to show
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * FRAME_COUNT))
      );

      // Only draw if image is available
      if (images[frameIndex]) {
        animationFrameId = requestAnimationFrame(() => {
          // Add a subtle darkening filter
          context.fillStyle = "black";
          context.fillRect(0, 0, canvas.width, canvas.height);
          
          context.globalAlpha = 0.85; // Slightly darken the image
          context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
          context.globalAlpha = 1.0;
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Trigger initial render
    onScroll();
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images]);

  return (
    <div ref={containerRef} style={{ position: "relative", height: "500vh", backgroundColor: "#000" }}>
      {/* Sticky Canvas Container */}
      <div 
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#000",
          zIndex: 0
        }}
      >
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loadedFrames > 0 ? 1 : 0,
            transition: "opacity 1s ease"
          }}
        />
        
        {/* Loading State Overlay */}
        {loadedFrames < PRELOAD_BATCH_SIZE && (
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#000",
            color: "#fff",
            zIndex: 10,
            fontFamily: "system-ui, -apple-system, sans-serif"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px", opacity: 0.7 }}>Loading Experience</div>
              <div style={{ 
                width: "200px", 
                height: "2px", 
                background: "rgba(255,255,255,0.2)",
                borderRadius: "2px",
                overflow: "hidden"
              }}>
                <div style={{ 
                  height: "100%", 
                  width: `${(loadedFrames / FRAME_COUNT) * 100}%`,
                  background: "#fff",
                  transition: "width 0.2s linear"
                }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scrolling Text Sections */}
      <div 
        ref={textContainerRef}
        style={{ 
          position: "absolute", 
          top: 0, 
          left: 0, 
          width: "100%", 
          zIndex: 1,
          pointerEvents: "none"
        }}
      >
        {/* Stage 1 */}
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", padding: "0 20px" }}>
            <h1 style={{
              fontFamily: "'SF Pro Display', system-ui, -apple-system, sans-serif",
              fontSize: "clamp(3rem, 8vw, 7rem)",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              color: "#fff",
              lineHeight: 1.1,
              textShadow: "0 4px 24px rgba(0,0,0,0.4)",
              margin: 0
            }}>
              The Art of Living.
            </h1>
            <p style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "clamp(1.2rem, 2vw, 1.8rem)",
              fontWeight: 400,
              color: "rgba(255,255,255,0.8)",
              marginTop: "24px",
              textShadow: "0 2px 12px rgba(0,0,0,0.5)"
            }}>
              A revolution in modular design.
            </p>
          </div>
        </div>

        {/* Stage 2 */}
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "flex-start", paddingLeft: "10vw" }}>
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{
              fontFamily: "'SF Pro Display', system-ui, -apple-system, sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              color: "#fff",
              lineHeight: 1.1,
              margin: 0
            }}>
              Precision Engineering
            </h2>
            <p style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "1.25rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.7)",
              marginTop: "24px"
            }}>
              Every millimeter matters. German hardware meets Indian craftsmanship, delivering a profound sense of perfection in every joint, hinge, and surface.
            </p>
          </div>
        </div>

        {/* Stage 3 */}
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: "10vw" }}>
          <div style={{ maxWidth: "600px", textAlign: "right" }}>
            <h2 style={{
              fontFamily: "'SF Pro Display', system-ui, -apple-system, sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              color: "#fff",
              lineHeight: 1.1,
              margin: 0
            }}>
              Premium Materials
            </h2>
            <p style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "1.25rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.7)",
              marginTop: "24px",
              marginLeft: "auto"
            }}>
              Marine-ply carcasses, solid wood fronts, stone surfaces that last generations. We source the finest materials on earth.
            </p>
          </div>
        </div>

        {/* Stage 4 */}
        <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", maxWidth: "800px", padding: "0 20px" }}>
            <h2 style={{
              fontFamily: "'SF Pro Display', system-ui, -apple-system, sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              color: "#fff",
              lineHeight: 1.1,
              margin: 0
            }}>
              Seamless Integration
            </h2>
            <p style={{
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontSize: "1.5rem",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.7)",
              marginTop: "32px",
              maxWidth: "600px",
              marginInline: "auto"
            }}>
              Handle-less design, soft-close mechanisms, lighting that transforms spaces. This is the future of your home.
            </p>
          </div>
        </div>

        {/* Padding at the bottom for smooth scroll out */}
        <div style={{ height: "100vh" }} />
      </div>
    </div>
  );
}
