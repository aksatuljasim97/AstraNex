import React, { useEffect, useRef, useState } from "react";
import { FaRocket, FaMeteor, FaShieldAlt, FaChartLine, FaSatellite, FaRobot, FaUserAstronaut, FaGamepad } from "react-icons/fa";
import { IoMdSunny } from "react-icons/io";

const AstraNexInterface = () => {
  const canvasRef = useRef(null);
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

  const moduleItems = [
    {
      name: "Solar System Map",
      icon: "/assets/icons/solar.gif",
      description: "Explore in 3D",
      color: "from-blue-900/30 to-indigo-900/30",
    },
    {
      name: "Impact Simulator",
      icon: "/assets/icons/Asteroid.gif",
      description: "Asteroid impact sim",
      color: "from-purple-900/30 to-red-900/30",
    },
    {
      name: "Asteroid Defender",
      icon: "/assets/icons/game-pad.gif",
      description: "A fun way to learn",
      color: "from-green-900/30 to-teal-900/30",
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

  return (
    <div className="min-h-screen relative overflow-hidden bg-black text-white">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ background: "transparent" }}
      />

      <div className="absolute inset-0 z-1 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(25, 130, 255, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(25, 130, 255, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      ></div>

      <main className="relative z-20 container mx-auto px-4 py-8 pt-20">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-wide">
            ASTRA <span className="text-blue-400">NEX</span>
          </h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-snug">
            Advanced space exploration and defense simulation system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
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
              <div className="p-5 h-full flex flex-col items-center justify-between">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-blue-900/25 flex items-center justify-center p-2 border border-blue-500/20 transform transition-transform duration-700 group-hover:rotate-12">
                    {/* Render either an image or a React icon */}
                    {typeof item.icon === 'string' ? (
                      <img src={item.icon} alt={item.name} className="w-12 h-12" />
                    ) : (
                      item.icon
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-blue-200 text-sm">{item.description}</p>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent my-4"></div>

                <button className="w-full py-3 bg-gradient-to-r from-blue-600/10 to-blue-600/5 border border-blue-500/25 rounded-full flex items-center justify-center space-x-2 transition-all duration-500 shadow-md backdrop-blur-sm glass-glow transform group-hover:-translate-y-1">
                  <span className="text-white font-medium text-sm">
                    ACCESS MODULE
                  </span>
                  <span className="text-blue-300 transform transition-transform duration-500 group-hover:translate-x-1">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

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
                  <div className="text-blue-300 text-sm">{item.title}</div>
                </div>
                <div className="text-white text-3xl font-mono">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Active Missions</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
            </div>
            <div className="space-y-5">
              {missions.map((mission, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group transform hover:-translate-y-0.5">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-slate-700/50 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                      {mission.icon}
                    </div>
                    <div>
                      <h3 className="font-medium">{mission.name}</h3>
                      <p className="text-xs text-gray-400">Due: {mission.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-blue-400">{mission.progress}%</div>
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

          <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Space Analytics</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Export Data</button>
            </div>
            <div className="h-64 flex items-center justify-center">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 rounded-full border border-blue-500/20"></div>
                <div className="absolute inset-4 rounded-full border border-blue-500/10"></div>
                <div className="absolute inset-8 rounded-full border border-blue-500/5"></div>

                <div className="planet planet-1">
                  <div className="planet-body bg-gradient-to-r from-orange-500 to-amber-500"></div>
                </div>
                <div className="planet planet-2">
                  <div className="planet-body bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                </div>
                <div className="planet planet-3">
                  <div className="planet-body bg-gradient-to-r from-purple-500 to-pink-500"></div>
                </div>

                <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/20"></div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">78%</div>
                <div className="text-xs text-gray-400">Orbital Efficiency</div>
              </div>
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">1.4M</div>
                <div className="text-xs text-gray-400">Data Points</div>
              </div>
              <div className="text-center p-3 bg-slate-800/30 rounded-lg transform transition-all duration-500 hover:-translate-y-1">
                <div className="text-lg font-bold text-blue-400">94%</div>
                <div className="text-xs text-gray-400">System Health</div>
              </div>
            </div>
          </div>
        </div>

        <div className="backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 transform transition-all duration-500 hover:-translate-y-1 glass-effect">
          <h2 className="text-2xl font-bold mb-6">Recent Activities</h2>
          <div className="space-y-4">
            {[
              { action: "Launched", subject: "Jupiter Probe", time: "2 hours ago", user: "Dr. Elena Sharma", icon: <FaRocket className="text-blue-400" /> },
              { action: "Detected", subject: "New Asteroid", time: "5 hours ago", user: "System AI", icon: <FaMeteor className="text-purple-400" /> },
              { action: "Analyzed", subject: "Solar Flare Data", time: "Yesterday", user: "Prof. Alex Chen", icon: <FaChartLine className="text-cyan-400" /> },
              { action: "Simulated", subject: "Orbital Trajectory", time: "2 days ago", user: "Dr. Marcus Wright", icon: <FaRocket className="text-green-400" /> },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group transform hover:-translate-y-0.5">
                <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <p>
                    <span className="font-medium text-blue-200">{activity.user} </span>
                    <span className="text-gray-300">{activity.action} </span>
                    <span className="text-blue-400">{activity.subject}</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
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

        /* Planet animations */
        .planet {
          position: absolute;
          width: 100%;
          height: 100%;
          animation: orbit linear infinite;
          transform-origin: center;
        }

        .planet-body {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .planet-1 {
          animation-duration: 20s;
        }

        .planet-2 {
          animation-duration: 30s;
          animation-direction: reverse;
        }

        .planet-3 {
          animation-duration: 40s;
        }

        @keyframes orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AstraNexInterface;