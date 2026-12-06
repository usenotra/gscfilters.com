import type { PaperShaderElement } from "@paper-design/shaders";
import { Dithering } from "@paper-design/shaders-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );
}

function HeroShader({ onReady }: { onReady: () => void }) {
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const shaderRef = useRef<PaperShaderElement>(null);

  useEffect(() => {
    let frame = 0;
    let attempts = 0;
    const waitForFirstFrame = () => {
      const canvas = shaderRef.current?.paperShaderMount?.canvasElement;
      const context = canvas?.getContext("webgl2");
      const drawn = canvas && context && !context.isContextLost() && canvas.width > 0;
      if (drawn) {
        frame = requestAnimationFrame(onReady);
      } else if (attempts++ < 300) {
        frame = requestAnimationFrame(waitForFirstFrame);
      }
    };
    frame = requestAnimationFrame(waitForFirstFrame);
    return () => cancelAnimationFrame(frame);
  }, [onReady]);

  return (
    <Dithering
      ref={shaderRef}
      colorBack={dark ? "#2a2140" : "#f0e9fb"}
      colorFront={dark ? "#47377a" : "#d6c5f6"}
      shape="warp"
      type="4x4"
      size={2}
      scale={1.2}
      speed={reducedMotion ? 0 : 0.25}
      frame={reducedMotion ? 4000 : 0}
      minPixelRatio={1}
      maxPixelCount={1600 * 900}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}

export function mountHeroShader(host: HTMLElement) {
  const onReady = () => host.setAttribute("data-ready", "");
  createRoot(host).render(<HeroShader onReady={onReady} />);
}
