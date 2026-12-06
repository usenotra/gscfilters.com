import { Dithering } from "@paper-design/shaders-react";
import { useSyncExternalStore } from "react";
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

  return (
    <Dithering
      ref={(element) => {
        if (element) onReady();
      }}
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
  createRoot(host).render(<HeroShader onReady={() => host.setAttribute("data-ready", "")} />);
}
