import React, { useEffect, useRef, useState } from "react";
import { FaRocket, FaSatellite, FaChartLine, FaRobot, FaUserAstronaut, FaMeteor } from "react-icons/fa";
import { Link } from "react-router-dom";

const AstraNexInterface = () => {
  const canvasRef = useRef(null);
  const solarSystemRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particles = [];
    const particleCount = 200;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.alpha = Math.random() * 0.7 + 0.3;
        this.shine = Math.random() * 10;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
        this.shine += 0.03;
      }
      draw() {
        const shineFactor = Math.sin(this.shine) * 0.3 + 0.7;
        ctx.fillStyle = `rgba(255,255,255,${Math.min(
          1,
          this.alpha * shineFactor
        )})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grd = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        10,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.7
      );
      grd.addColorStop(0, "rgba(14, 22, 48, 0.02)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // Initialize 3D solar system
  useEffect(() => {
    const container = solarSystemRef.current;
    if (!container) return;

    // Create the 3D solar system elements
    const createSolarSystem = () => {
      container.innerHTML = `
        <div class="solar-system">
          <div class="sun"></div>
          <div class="orbit mercury-orbit">
            <div class="planet mercury"></div>
          </div>
          <div class="orbit venus-orbit">
            <div class="planet venus"></div>
          </div>
          <div class="orbit earth-orbit">
            <div class="planet earth"></div>
          </div>
          <div class="orbit mars-orbit">
            <div class="planet mars"></div>
          </div>
          <div class="orbit jupiter-orbit">
            <div class="planet jupiter"></div>
          </div>
          <div class="orbit saturn-orbit">
            <div class="planet saturn">
              <div class="saturn-ring"></div>
            </div>
          </div>
          <div class="orbit uranus-orbit">
            <div class="planet uranus"></div>
          </div>
          <div class="orbit neptune-orbit">
            <div class="planet neptune"></div>
          </div>
          <div class="asteroid-belt">
            ${Array.from({ length: 50 }, (_, i) => 
              `<div class="asteroid" style="--i: ${i}"></div>`
            ).join('')}
          </div>
        </div>
      `;
    };

    createSolarSystem();
  }, []);

  const moduleItems = [
    {
      name: "Solar System Map",
      icon: "/assets/icons/map.png",
      description: "Explore in 3D",
      color: "from-blue-900/30 to-indigo-900/30",
      path: "/solar-system",
    },
    {
      name: "Impact Simulator",
      icon: "/assets/icons/Risk.gif",
      description: "Asteroid impact sim",
      color: "from-purple-900/30 to-red-900/30",
      path: "/impact",
    },
    {
      name: "Asteroid Defender",
      icon: "/assets/icons/game-pad.gif",
      description: "A fun way to learn",
      color: "from-green-900/30 to-teal-900/30",
      path: "/games",
    },
  ];

  const statusItems = [
    {
      title: "ACTIVE MISSIONS",
      value: "17",
      icon: <FaRocket className="text-blue-400" />,
    },
    {
      title: "OBJECTS TRACKED",
      value: "28,453",
      icon: <FaSatellite className="text-purple-400" />,
    },
    {
      title: "DATA PROCESSED",
      value: "4.2 PB",
      icon: <FaChartLine className="text-cyan-400" />,
    },
    {
      title: "AI ANALYSIS",
      value: "98%",
      icon: <FaRobot className="text-green-400" />,
    },
  ];

  const missions = [
    { name: "Jupiter Exploration", progress: 75, date: "2025-11-15", icon: <FaRocket className="text-blue-400" /> },
    { name: "Saturn Rings Study", progress: 40, date: "2025-12-20", icon: <FaSatellite className="text-purple-400" /> },
    { name: "Mars Colony Setup", progress: 90, date: "2026-02-10", icon: <FaUserAstronaut className="text-amber-400" /> },
    { name: "Asteroid Mining", progress: 30, date: "2026-05-05", icon: <FaMeteor className="text-red-400" /> },
  ];

  const activities = [
    { action: "Launched", subject: "Jupiter Probe", time: "2 hours ago", user: "Dr. Elena Sharma", icon: <FaRocket className="text-blue-400" /> },
    { action: "Detected", subject: "New Asteroid", time: "5 hours ago", user: "System AI", icon: <FaSatellite className="text-purple-400" /> },
    { action: "Analyzed", subject: "Solar Flare Data", time: "Yesterday", user: "Prof. Alex Chen", icon: <FaChartLine className="text-cyan-400" /> },
    { action: "Simulated", subject: "Orbital Trajectory", time: "2 days ago", user: "Dr. Marcus Wright", icon: <FaRocket className="text-green-400" /> },
  ];

  return (
    <div className="min-h-screen relative bg-black text-white">
      {/* Stars canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: "transparent" }}
      />

      {/* Grid background */}
      <div className="absolute inset-0 z-1 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(25, 130, 255, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(25, 130, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      ></div>

      {/* Main content */}
      <main className="relative z-20 container mx-auto px-4 py-8 pt-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-wide">
            ASTRA <span className="text-blue-400">NEX</span>
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-snug">
            Asteroid Threat Simulation & Mitigation Platform
          </p>
        </div>

        {/* Module cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {moduleItems.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setActiveCard(idx)}
              onMouseLeave={() => setActiveCard(null)}
              className={`relative rounded-2xl backdrop-blur-md border border-white/10
                          transition-all duration-500 h-72
                          shadow-lg hover:shadow-blue-500/20 group
                          glass-effect`}
              style={{
                transform: activeCard === idx ?
                  "translateY(-8px) scale(1.03)" :
                  "translateY(0) scale(1)",
              }}
            >
              <div className="p-6 h-full flex flex-col items-center justify-between">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-900/25 flex items-center justify-center p-2 border border-blue-500/20 transform transition-transform duration-700 group-hover:rotate-12">
                    <img
                      src={item.icon}
                      alt={item.name}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-blue-200 text-sm">{item.description}</p>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent my-4"></div>

                <Link to={item.path} className="w-full">
                  <button className="w-full py-3 bg-gradient-to-r from-blue-600/10 to-blue-600/5 border border-blue-500/25 rounded-full flex items-center justify-center space-x-2 transition-all duration-500 shadow-md backdrop-blur-sm glass-glow transform group-hover:-translate-y-1">
                    <span className="text-white font-medium text-sm">
                      ACCESS MODULE
                    </span>
                    <span className="text-blue-300 transform transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mission Status */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
            <span className="w-4 h-4 bg-green-500 rounded-full mr-3 animate-pulse"></span>
            MISSION STATUS: <span className="text-green-400 ml-2">NOMINAL</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {statusItems.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl backdrop-blur-md border border-white/10 p-5
                             bg-slate-900/30 h-32 flex flex-col justify-center transform transition-all duration-500 hover:-translate-y-1 hover:shadow-lg glass-effect"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-900/20 rounded-lg">
                    {item.icon}
                  </div>
                  <div className="text-blue-300 text-sm font-mono uppercase tracking-wider">
                    {item.title}
                  </div>
                </div>
                <div className="text-white text-3xl font-mono font-bold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Active Missions */}
          <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Active Missions</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-mono">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {missions.map((mission, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group transform hover:-translate-y-0.5">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-700/50 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                      {mission.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-white">{mission.name}</h3>
                      <p className="text-xs text-gray-400 font-mono">Due: {mission.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-400 text-lg">{mission.progress}%</div>
                    <div className="w-20 h-1.5 bg-slate-700 rounded-full mt-1">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000"
                        style={{ width: `${mission.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Space Analytics with 3D Solar System */}
          <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Solar System Monitor</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-mono">
                Real-time Data
              </button>
            </div>
            <div className="h-64 mb-6 relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-900/20 to-purple-900/20">
              <div 
                ref={solarSystemRef}
                className="solar-system-container w-full h-full flex items-center justify-center"
              ></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">78%</div>
                <div className="text-xs text-gray-400 font-mono">Orbital Stability</div>
              </div>
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">1.4M</div>
                <div className="text-xs text-gray-400 font-mono">Objects Tracked</div>
              </div>
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">94%</div>
                <div className="text-xs text-gray-400 font-mono">System Health</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Activities</h2>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group transform hover:-translate-y-0.5">
                <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <p className="text-white">
                    <span className="font-medium text-blue-200">{activity.user} </span>
                    <span className="text-gray-300">{activity.action} </span>
                    <span className="text-blue-400">{activity.subject}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-mono">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <button className="px-6 py-3 rounded-full border border-blue-500/30 bg-blue-900/20 text-white font-mono text-sm uppercase transition-all duration-300 hover:bg-blue-900/30 hover:border-blue-500/50 transform hover:-translate-y-1">
            Emergency Protocols
          </button>
          <button className="px-6 py-3 rounded-full border border-green-500/30 bg-green-900/20 text-white font-mono text-sm uppercase transition-all duration-300 hover:bg-green-900/30 hover:border-green-500/50 transform hover:-translate-y-1">
            Data Analysis
          </button>
          <button className="px-6 py-3 rounded-full border border-purple-500/30 bg-purple-900/20 text-white font-mono text-sm uppercase transition-all duration-300 hover:bg-purple-900/30 hover:border-purple-500/50 transform hover:-translate-y-1">
            System Diagnostics
          </button>
        </div>
      </main>

      <style jsx>{`
        .glass-glow {
          box-shadow: 0 0 15px rgba(100, 150, 255, 0.6),
                      0 0 30px rgba(100, 150, 255, 0.3) inset;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.05) !important;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.36) !important;
        }

        /* 3D Solar System Styles */
        .solar-system {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }

        .sun {
          width: 40px;
          height: 40px;
          background: radial-gradient(circle, #ffd700, #ff8c00, #ff4500);
          border-radius: 50%;
          box-shadow: 0 0 50px #ff4500, 0 0 100px #ff8c00;
          position: absolute;
          z-index: 10;
          animation: sun-pulse 4s ease-in-out infinite;
        }

        .orbit {
          position: absolute;
          border: 1px solid rgba(100, 150, 255, 0.3);
          border-radius: 50%;
          animation: rotate-orbit linear infinite;
        }

        .mercury-orbit {
          width: 100px;
          height: 100px;
          animation-duration: 4s;
        }

        .venus-orbit {
          width: 140px;
          height: 140px;
          animation-duration: 8s;
        }

        .earth-orbit {
          width: 180px;
          height: 180px;
          animation-duration: 12s;
        }

        .mars-orbit {
          width: 220px;
          height: 220px;
          animation-duration: 16s;
        }

        .jupiter-orbit {
          width: 280px;
          height: 280px;
          animation-duration: 24s;
        }

        .saturn-orbit {
          width: 340px;
          height: 340px;
          animation-duration: 30s;
        }

        .uranus-orbit {
          width: 400px;
          height: 400px;
          animation-duration: 36s;
        }

        .neptune-orbit {
          width: 460px;
          height: 460px;
          animation-duration: 42s;
        }

        .planet {
          position: absolute;
          top: -5px;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          animation: rotate-planet linear infinite;
        }

        .mercury {
          width: 8px;
          height: 8px;
          background: linear-gradient(45deg, #a9a9a9, #696969);
          animation-duration: 2s;
        }

        .venus {
          width: 12px;
          height: 12px;
          background: linear-gradient(45deg, #ffa500, #ff6347);
          animation-duration: 4s;
        }

        .earth {
          width: 14px;
          height: 14px;
          background: linear-gradient(45deg, #1e90ff, #32cd32);
          animation-duration: 6s;
        }

        .mars {
          width: 10px;
          height: 10px;
          background: linear-gradient(45deg, #ff4500, #b22222);
          animation-duration: 8s;
        }

        .jupiter {
          width: 24px;
          height: 24px;
          background: linear-gradient(45deg, #ffa500, #daa520);
          animation-duration: 10s;
        }

        .saturn {
          width: 22px;
          height: 22px;
          background: linear-gradient(45deg, #f0e68c, #daa520);
          animation-duration: 12s;
          position: relative;
        }

        .saturn-ring {
          position: absolute;
          width: 40px;
          height: 8px;
          background: linear-gradient(90deg, transparent, #f0e68c, #daa520, #f0e68c, transparent);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotateX(75deg);
          border-radius: 50%;
          opacity: 0.8;
        }

        .uranus {
          width: 16px;
          height: 16px;
          background: linear-gradient(45deg, #40e0d0, #1e90ff);
          animation-duration: 14s;
        }

        .neptune {
          width: 16px;
          height: 16px;
          background: linear-gradient(45deg, #0000ff, #1e90ff);
          animation-duration: 16s;
        }

        .asteroid-belt {
          position: absolute;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          animation: rotate-orbit linear infinite;
          animation-duration: 20s;
        }

        .asteroid {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #888;
          border-radius: 50%;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          animation: rotate-asteroid linear infinite;
          animation-duration: calc(var(--i) * 0.5s + 5s);
        }

        @keyframes rotate-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rotate-planet {
          from { transform: translateX(-50%) rotate(0deg); }
          to { transform: translateX(-50%) rotate(360deg); }
        }

        @keyframes rotate-asteroid {
          from { transform: translateX(-50%) rotate(0deg) translateX(120px) rotate(0deg); }
          to { transform: translateX(-50%) rotate(360deg) translateX(120px) rotate(-360deg); }
        }

        @keyframes sun-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default AstraNexInterface;