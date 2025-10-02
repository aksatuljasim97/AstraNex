import React, { useState } from 'react';

const SolarSystemExplorer = () => {
  const [selectedPlanet, setSelectedPlanet] = useState('mercury');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [favorites, setFavorites] = useState(['earth', 'saturn']);
  
  // Enhanced planet data with detailed descriptions
  const planets = {
    mercury: {
      name: 'Mercury',
      type: 'Planet',
      diameter: '4,879 km',
      dayLength: '59 Earth days',
      temperature: '-173 to 427°C',
      moons: '0',
      description: 'Mercury is the smallest planet in our solar system and nearest to the Sun. It\'s a terrestrial planet with a heavily cratered surface, resembling the Moon. Its orbit is the most eccentric of all the planets, and it has the smallest axial tilt. Despite its proximity to the Sun, Mercury is not the hottest planet in our solar system due to its lack of a substantial atmosphere to trap heat.',
      color: '#A9A9A9',
      gradient: 'radial-gradient(circle at 20% 20%, #E5E5E5, #A9A9A9 70%)'
    },
    venus: {
      name: 'Venus',
      type: 'Planet',
      diameter: '12,104 km',
      dayLength: '243 Earth days',
      temperature: '462°C',
      moons: '0',
      description: 'Venus is the second planet from the Sun and is Earth\'s closest planetary neighbor. It\'s the hottest planet in our solar system due to its thick atmosphere, which traps heat in a runaway greenhouse effect. Venus spins slowly in the opposite direction from most planets. Its thick atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.',
      color: '#E6C79C',
      gradient: 'radial-gradient(circle at 70% 30%, #F8E5C4, #E6C79C 80%)'
    },
    earth: {
      name: 'Earth',
      type: 'Planet',
      diameter: '12,742 km',
      dayLength: '24 hours',
      temperature: '-88 to 58°C',
      moons: '1',
      description: 'Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 71% of Earth\'s surface is water-covered, and the atmosphere consists mostly of nitrogen and oxygen. Earth is the only planet in the solar system with liquid water on its surface and the only one known to support life. It has a single natural satellite, the Moon.',
      color: '#3366cc',
      gradient: 'radial-gradient(circle at 20% 20%, #99ccff, #3366cc 70%), linear-gradient(to bottom, #ffffff 40%, #cccccc 60%)'
    },
    mars: {
      name: 'Mars',
      type: 'Planet',
      diameter: '6,779 km',
      dayLength: '24.6 hours',
      temperature: '-153 to 20°C',
      moons: '2',
      description: 'Mars is the fourth planet from the Sun - a dusty, cold, desert world with a very thin atmosphere. There are signs of ancient floods on Mars, but now water exists primarily in icy soil and thin clouds. Mars is a rocky planet with a thin atmosphere, with surface features reminiscent of both the impact craters of the Moon and the volcanoes, valleys, deserts, and polar ice caps of Earth.',
      color: '#C1440E',
      gradient: 'radial-gradient(circle at 60% 60%, #FF8C69, #C1440E 70%)'
    },
    jupiter: {
      name: 'Jupiter',
      type: 'Planet',
      diameter: '139,820 km',
      dayLength: '9.93 hours',
      temperature: '-108°C',
      moons: '79',
      description: 'Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass more than two and a half times that of all the other planets in the Solar System combined. Jupiter is primarily composed of hydrogen and helium. The planet\'s iconic Great Red Spot is a giant storm bigger than Earth that has raged for hundreds of years.',
      color: '#D8CAAE',
      gradient: 'linear-gradient(to bottom, #E8D8B8, #D8CAAE, #C6B38E)'
    },
    saturn: {
      name: 'Saturn',
      type: 'Planet',
      diameter: '116,460 km',
      dayLength: '10.7 hours',
      temperature: '-138°C',
      moons: '82',
      description: 'Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius about nine times that of Earth. Saturn is best known for its spectacular ring system, which is made up of ice particles, rocky debris, and dust. The planet has a complex atmosphere with flowing bands and storms.',
      color: '#F4DDB5',
      gradient: 'radial-gradient(circle at 50% 50%, #F7E7C5, #F4DDB5 80%)'
    },
    uranus: {
      name: 'Uranus',
      type: 'Planet',
      diameter: '50,724 km',
      dayLength: '17.2 hours',
      temperature: '-195°C',
      moons: '27',
      description: 'Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is similar in composition to Neptune. Uranus is an ice giant, with a atmosphere primarily composed of hydrogen and helium, but with more ices such as water, ammonia, and methane. It has a unique sideways rotation.',
      color: '#AEEEEE',
      gradient: 'radial-gradient(circle at 30% 70%, #D4F4F4, #AEEEEE 70%)'
    },
    neptune: {
      name: 'Neptune',
      type: 'Planet',
      diameter: '49,244 km',
      dayLength: '16.1 hours',
      temperature: '-214°C',
      moons: '14',
      description: 'Neptune is the eighth and farthest-known Solar planet from the Sun. It is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet. Neptune is an ice giant, similar in composition to Uranus. It has the strongest winds in the Solar System, reaching speeds of 2,100 km/h. The planet has a dynamic atmosphere with large storms.',
      color: '#3F5EBA',
      gradient: 'radial-gradient(circle at 75% 25%, #6B87D8, #3F5EBA 70%)'
    },
    pluto: {
      name: 'Pluto',
      type: 'Dwarf Planet',
      diameter: '2,377 km',
      dayLength: '153.3 hours',
      temperature: '-229°C',
      moons: '5',
      description: 'Pluto is a dwarf planet in the Kuiper belt, a ring of bodies beyond the orbit of Neptune. It was the first and largest object discovered in the Kuiper belt. Pluto was once considered the ninth planet until it was reclassified in 2006. It has a complex and varied surface with mountains, valleys, plains, and craters. Pluto has a thin atmosphere that expands when it comes closer to the Sun.',
      color: '#F5DEB3',
      gradient: 'radial-gradient(circle at 40% 60%, #FFEBCD, #F5DEB3 80%)'
    }
  };

  // Filter planets based on search and category
  const filteredPlanets = Object.entries(planets)
    .filter(([key, planet]) => {
      const matchesSearch = planet.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           planet.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || 
                             (activeCategory === 'planets' && planet.type === 'Planet') ||
                             (activeCategory === 'dwarf' && planet.type === 'Dwarf Planet');
      return matchesSearch && matchesCategory;
    });

  // Toggle favorite status
  const toggleFavorite = (planetId) => {
    if (favorites.includes(planetId)) {
      setFavorites(favorites.filter(id => id !== planetId));
    } else {
      setFavorites([...favorites, planetId]);
    }
  };

  // Check if a planet is favorited
  const isFavorited = (planetId) => favorites.includes(planetId);

  return (
    <div className="min-h-screen w-full bg-background-dark font-display text-gray-200 starry-background">
      {/* Header/Navbar */}
      

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-1/3 bg-slate-900/50 frosted-glass border border-slate-700/50 rounded-xl p-6">
            {/* Search */}
            <div className="relative mb-6">
              <svg aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              <input 
                className="w-full pl-10 pr-4 py-3 rounded-full bg-slate-800/60 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/70 text-white placeholder-slate-400" 
                placeholder="Search for a planet..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Categories */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 px-1">Categories</h3>
              <div className="flex flex-wrap gap-2">
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    activeCategory === 'all' 
                      ? 'bg-primary/20 text-white' 
                      : 'bg-slate-800/60 text-slate-300 hover:bg-primary/20 hover:text-white'
                  }`}
                  onClick={() => setActiveCategory('all')}
                >
                  All
                </button>
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    activeCategory === 'planets' 
                      ? 'bg-primary/20 text-white' 
                      : 'bg-slate-800/60 text-slate-300 hover:bg-primary/20 hover:text-white'
                  }`}
                  onClick={() => setActiveCategory('planets')}
                >
                  Planets
                </button>
                <button 
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    activeCategory === 'dwarf' 
                      ? 'bg-primary/20 text-white' 
                      : 'bg-slate-800/60 text-slate-300 hover:bg-primary/20 hover:text-white'
                  }`}
                  onClick={() => setActiveCategory('dwarf')}
                >
                  Dwarf
                </button>
              </div>
            </div>
            
            {/* Planet List */}
            <div className="flex-1 flex flex-col space-y-3 overflow-y-auto max-h-[500px] pr-2">
              {filteredPlanets.map(([key, planet]) => (
                <button 
                  key={key}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all duration-200 ${
                    selectedPlanet === key 
                      ? 'bg-primary/20 text-white glow' 
                      : 'hover:bg-primary/10 text-slate-300 hover:text-white'
                  }`}
                  onClick={() => setSelectedPlanet(key)}
                >
                  <div 
                    className="w-12 h-12 flex-shrink-0 rounded-full animate-rotate" 
                    style={{ 
                      background: planet.gradient,
                      boxShadow: selectedPlanet === key ? `0 0 10px ${planet.color}` : 'none'
                    }}
                  >
                    {key === 'saturn' && (
                      <div className="absolute inset-0 border-[3px] border-amber-200/50 rounded-full" style={{ transform: 'rotateX(70deg) scale(1.8)' }}></div>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`${selectedPlanet === key ? 'font-bold' : 'font-medium'} text-base`}>{planet.name}</p>
                    <p className="text-xs text-slate-400">{planet.type}</p>
                  </div>
                </button>
              ))}
              
              {/* Favorites Section */}
              <div className="!mt-8 pt-6 border-t border-slate-700/50">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 px-1 flex items-center gap-2">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  Favorites
                </h3>
                <div className="flex flex-col space-y-3">
                  {favorites.map(planetId => (
                    <button 
                      key={planetId}
                      className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-primary/10 text-slate-300 hover:text-white transition-all duration-200"
                      onClick={() => setSelectedPlanet(planetId)}
                    >
                      <div 
                        className="w-12 h-12 flex-shrink-0 rounded-full animate-rotate" 
                        style={{ background: planets[planetId].gradient }}
                      >
                        {planetId === 'saturn' && (
                          <div className="absolute inset-0 border-[3px] border-amber-200/50 rounded-full" style={{ transform: 'rotateX(70deg) scale(1.8)' }}></div>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-base font-medium">{planets[planetId].name}</p>
                        <p className="text-xs text-slate-400">{planets[planetId].type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
          
          {/* Main Content */}
          <main className="w-full lg:w-2/3">
            <div className="bg-slate-900/50 frosted-glass border border-slate-700/50 rounded-xl p-6">
              {/* Planet Visualization */}
              <div className="flex flex-col items-center mb-8">
                <div 
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full animate-rotate mb-6"
                  style={{ 
                    background: planets[selectedPlanet].gradient,
                    boxShadow: `0 0 50px ${planets[selectedPlanet].color}, inset 0 0 20px rgba(255, 255, 255, 0.5)`
                  }}
                >
                  {selectedPlanet === 'saturn' && (
                    <div className="absolute inset-0 border-[8px] border-amber-200/50 rounded-full" style={{ transform: 'rotateX(70deg) scale(1.8)' }}></div>
                  )}
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight text-center mb-2">
                  {planets[selectedPlanet].name}
                </h1>
                <p className="text-slate-400 text-center mb-6">{planets[selectedPlanet].type}</p>
              </div>
              
              {/* Planet Information */}
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                  <button 
                    className={`p-3 rounded-full transition-colors duration-200 flex-shrink-0 ${
                      isFavorited(selectedPlanet) 
                        ? 'text-yellow-400 bg-yellow-400/10' 
                        : 'text-slate-400 hover:text-yellow-400 hover:bg-yellow-400/10'
                    }`}
                    onClick={() => toggleFavorite(selectedPlanet)}
                  >
                    <svg className="w-6 h-6" fill={isFavorited(selectedPlanet) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.975-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.783.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                  </button>
                </div>
                
                <p className="text-lg text-slate-300 leading-relaxed mb-8">
                  {planets[selectedPlanet].description}
                </p>
                
                <div className="border-t border-slate-700/50 pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-sm text-slate-400">Diameter</p>
                    <p className="text-lg font-bold text-white">{planets[selectedPlanet].diameter}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Day Length</p>
                    <p className="text-lg font-bold text-white">{planets[selectedPlanet].dayLength}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Surface Temp.</p>
                    <p className="text-lg font-bold text-white">{planets[selectedPlanet].temperature}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Moons</p>
                    <p className="text-lg font-bold text-white">{planets[selectedPlanet].moons}</p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      

      {/* CSS Styles */}
      <style jsx>{`
        .starry-background {
          background-image: url('https://www.transparenttextures.com/patterns/stardust.png');
          animation: starry-bg 200s linear infinite;
        }
        
        .frosted-glass {
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
        }
        
        .glow {
          box-shadow: 0 0 10px #6366f1, 0 0 20px rgba(99, 102, 241, 0.5), 0 0 30px rgba(99, 102, 241, 0.3);
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-rotate {
          animation: rotate 30s linear infinite;
        }
        
        @keyframes starry-bg {
          from { background-position: 0 0; }
          to { background-position: -10000px 5000px; }
        }
      `}</style>
    </div>
  );
};

export default SolarSystemExplorer;