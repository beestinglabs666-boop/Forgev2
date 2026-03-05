@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --cyan: #00ffe7;
  --pink: #ff00c8;
  --purple: #a855f7;
  --green: #22c55e;
  --red: #ef4444;
  --bg: #020408;
  --surface: #050b14;
  --border: #1a2c42;

  --font-orbitron: 'Orbitron', system-ui, sans-serif;
  --font-fira: 'Fira Code', system-ui, monospace;
}

html,
body {
  @apply bg-[#020408] text-slate-100;
  font-family: var(--font-fira);
}

body {
  min-height: 100vh;
}

.bg-grid {
  background-image:
    linear-gradient(rgba(0, 255, 231, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 231, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
}

.scanlines {
  background-image: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 231, 0.012) 2px,
    rgba(0, 255, 231, 0.012) 4px
  );
}

.panel {
  background: rgba(5, 11, 20, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid #1a2c42;
  border-radius: 10px;
  position: relative;
}

.panel::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    180deg,
    transparent 50%,
    rgba(0, 0, 0, 0.12) 51%
  );
  background-size: 100% 4px;
  pointer-events: none;
  border-radius: 10px;
  opacity: 0.3;
}

@keyframes glow {
  0%,
  100% {
    text-shadow: 0 0 8px var(--cyan);
  }
  50% {
    text-shadow: 0 0 28px var(--pink), 0 0 14px var(--cyan);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

@keyframes borderGlow {
  0%,
  100% {
    border-color: var(--cyan);
    box-shadow: 0 0 14px rgba(0, 255, 231, 0.5);
  }
  50% {
    border-color: var(--pink);
    box-shadow: 0 0 20px rgba(255, 0, 200, 0.6);
  }
}

@keyframes assemble {
  0% {
    filter: blur(18px);
    transform: scale(0.6);
    opacity: 0;
  }
  70% {
    filter: blur(2px);
    transform: scale(1.02);
    opacity: 1;
  }
  100% {
    filter: blur(0);
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes matrixRain {
  0% {
    background-position: 0% 0%;
  }
  100% {
    background-position: 0% 1000%;
  }
}

@keyframes vialFill {
  0% {
    height: 0%;
    opacity: 0.4;
  }
  100% {
    height: 100%;
    opacity: 0.85;
  }
}

@keyframes bubbleRise {
  0% {
    bottom: 2%;
    opacity: 0;
    transform: scale(0.4);
  }
  20% {
    opacity: 0.9;
  }
  100% {
    bottom: 98%;
    opacity: 0;
    transform: scale(1.1);
  }
}

@keyframes scanline {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(100vh);
  }
}

.matrix-bg {
  background-image: linear-gradient(
    to bottom,
    rgba(0, 255, 231, 0.06),
    transparent 60%,
    rgba(255, 0, 200, 0.08)
  );
  background-size: 100% 400%;
  animation: matrixRain 16s linear infinite;
}

.cyber-scroll {
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 255, 231, 0.6) transparent;
}

.cyber-scroll::-webkit-scrollbar {
  width: 6px;
}

.cyber-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.cyber-scroll::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #00ffe7, #ff00c8);
  border-radius: 999px;
}

