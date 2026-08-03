import React, { useEffect, useRef, useState } from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { Volume2, VolumeX, Sparkles, ArrowRight } from 'lucide-react';

interface IntroShaderProps {
  onComplete: () => void;
  isManualReplay?: boolean;
}

export const IntroShader: React.FC<IntroShaderProps> = ({ onComplete, isManualReplay = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(3.0);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // WebGL Shader setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    let animationFrameId: number;

    const syncSize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    syncSize();
    window.addEventListener('resize', syncSize);

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      varying vec2 v_texCoord;

      void main() {
          vec2 uv = v_texCoord;
          vec2 centered_uv = (uv * 2.0 - 1.0) * vec2(u_resolution.x / u_resolution.y, 1.0);
          
          // Background color: Medical Ivory/Navy mix (#F8F9FA Ivory)
          vec3 color = vec3(0.97, 0.98, 0.99);
          
          // Medical EKG pulse wave dynamics
          float wave = sin(centered_uv.x * 6.0 + u_time * 2.5) * 0.06;
          // Spike accent simulating heartbeat
          float spike = exp(-pow((centered_uv.x - sin(u_time * 2.0) * 0.8) * 12.0, 2.0)) * 0.15;
          
          float line = abs(centered_uv.y - (wave + spike));
          float pulse = smoothstep(0.012, 0.001, line);
          
          // Soft clinical cyan/blue glow (#3A7BD5)
          vec3 pulseColor = mix(vec3(0.0, 0.7, 0.9), vec3(0.23, 0.48, 0.84), sin(u_time) * 0.5 + 0.5);
          color = mix(color, pulseColor, pulse * 0.65);
          
          // Secondary floating DNA/microscopic particle atmosphere
          float particles = fract(sin(dot(uv + fract(u_time * 0.04), vec2(12.9898, 78.233))) * 43758.5453);
          color += smoothstep(0.992, 1.0, particles) * 0.12 * pulseColor;

          gl_FragColor = vec4(color, 1.0);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = compileShader(gl.VERTEX_SHADER, vsSource);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLocation = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLocation);
    gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');

    let startTime = performance.now();

    const render = (time: number) => {
      syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      const elapsedTime = (time - startTime) * 0.001;

      if (uTime) gl.uniform1f(uTime, elapsedTime);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', syncSize);
    };
  }, []);

  // Web Audio medical heartbeat effect
  const playHeartbeat = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(65, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
      console.log('Audio Context error', e);
    }
  };

  // 3 second timer countdown
  useEffect(() => {
    const totalMs = 3000;
    const intervalMs = 50;
    let elapsedMs = 0;

    const timer = setInterval(() => {
      elapsedMs += intervalMs;
      const remainingSec = Math.max(0, (totalMs - elapsedMs) / 1000);
      setTimeLeft(remainingSec);

      if (soundEnabled && elapsedMs % 1000 === 0 && elapsedMs < totalMs) {
        playHeartbeat();
      }

      if (elapsedMs >= totalMs) {
        clearInterval(timer);
        handleFinish();
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [soundEnabled]);

  const handleFinish = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 700);
  };

  const progressPercent = Math.min(100, Math.max(0, ((3.0 - timeLeft) / 3.0) * 100));

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f8f9fa] transition-all duration-700 ease-in-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* 4K WebGL Shader Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      />

      {/* Floating Glass Visual Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
        {/* Floating Logo Badge */}
        <div className="floating-element mb-8 relative group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-400/20 via-cyan-400/30 to-blue-600/20 blur-xl opacity-75 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative p-6 rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_20px_50px_rgba(10,25,47,0.12)]">
            <img
              src={CLINIC_CONFIG.logo}
              alt="ASHA CLINIC"
              className="w-40 h-40 md:w-52 md:h-52 object-contain filter drop-shadow-md"
            />
          </div>
        </div>

        {/* 4K Medical Title & Location */}
        <h1 className="font-display text-3xl md:text-5xl font-bold text-[#0d1c32] tracking-tight mb-3">
          {CLINIC_CONFIG.tagline}
        </h1>

        <div className="flex items-center gap-2 text-[#44474d] text-xs md:text-sm font-semibold uppercase tracking-widest bg-white/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-black/5 shadow-xs mb-6">
          <span className="material-symbols-outlined text-sm text-[#055db6]">location_on</span>
          <span>Bagalur • Hosur Highway</span>
        </div>

        {/* 3-second Progress Indicator */}
        <div className="w-64 h-1.5 bg-black/10 rounded-full overflow-hidden mb-3 relative">
          <div
            className="h-full bg-gradient-to-r from-[#055db6] via-[#65a1fe] to-[#3a7bd5] transition-all duration-75"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-[#75777e] font-medium flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#055db6] animate-pulse" />
          <span>Initializing 4K Medical Interface ({timeLeft.toFixed(1)}s)</span>
        </p>
      </div>

      {/* Top right sound toggle */}
      <button
        onClick={() => {
          setSoundEnabled(!soundEnabled);
          if (!soundEnabled) playHeartbeat();
        }}
        className="absolute top-6 right-6 z-20 glass-panel p-3 rounded-full text-[#0d1c32] hover:bg-white transition-all shadow-sm flex items-center gap-2 text-xs font-semibold"
        title="Toggle Audio Pulse"
      >
        {soundEnabled ? <Volume2 className="w-4 h-4 text-[#055db6]" /> : <VolumeX className="w-4 h-4 text-[#75777e]" />}
        <span className="hidden sm:inline">{soundEnabled ? 'Pulse Audio On' : 'Mute Audio'}</span>
      </button>

      {/* Skip Button */}
      <button
        onClick={handleFinish}
        className="absolute bottom-8 z-20 font-semibold text-xs md:text-sm text-[#44474d] hover:text-[#0d1c32] bg-white/70 hover:bg-white backdrop-blur-md px-6 py-2.5 rounded-full border border-black/5 shadow-sm transition-all flex items-center gap-2 group cursor-pointer"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-4 h-4 text-[#055db6] group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};
