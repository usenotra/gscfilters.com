import "./index.css";

function supportsWebGL2() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

function start() {
  const host = document.getElementById("hero-shader");
  if (!host || !supportsWebGL2()) return;
  import("./hero-shader").then(({ mountHeroShader }) => mountHeroShader(host));
}

const idle = window.requestIdleCallback ?? ((callback: () => void) => setTimeout(callback, 200));
if (document.readyState === "complete") idle(start);
else window.addEventListener("load", () => idle(start), { once: true });
