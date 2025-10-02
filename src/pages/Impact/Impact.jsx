import React, { useState, useEffect, useRef } from "react";
import './App.css';

const AsteroidSimulator = () => {
    // State variables for simulation parameters
    const [asteroidSize, setAsteroidSize] = useState(490); // in meters
    const [impactAngle, setImpactAngle] = useState(45); // in degrees
    const [velocity, setVelocity] = useState(12.4); // in km/s
    const [materialComposition, setMaterialComposition] = useState("Carbonaceous");
    const [targetLocation, setTargetLocation] = useState("Pacific Ocean");
    const [selectedAsteroid, setSelectedAsteroid] = useState("bennu");
    const [simulationStatus, setSimulationStatus] = useState("IDLE");
    const [deflectionStrategy, setDeflectionStrategy] = useState("kinetic");
    const [timeBeforeImpact, setTimeBeforeImpact] = useState(500); // in days
    const [impactorMass, setImpactorMass] = useState(1000); // in kg
    const [showMitigationPanel, setShowMitigationPanel] = useState(false);
    const [deflectionSuccess, setDeflectionSuccess] = useState(null);

    // State variables for simulation results
    const [kineticEnergy, setKineticEnergy] = useState(0);
    const [craterDiameter, setCraterDiameter] = useState(0);
    const [shockwaveRadius, setShockwaveRadius] = useState(0);
    const [predictedFatalities, setPredictedFatalities] = useState(0);
    const [riskLevel, setRiskLevel] = useState("LOW");
    const [locationSpecificMetrics, setLocationSpecificMetrics] = useState({});

    // State for visualization elements
    const [showIncomingPath, setShowIncomingPath] = useState(false);
    const [showDeflectionPath, setShowDeflectionPath] = useState(false);

    // Reference for the globe element
    const globeRef = useRef(null);

    // Data for known asteroids
    const knownAsteroids = [
        { id: "bennu", name: "Bennu", diameter: 490, velocity: 12.4, material: "Carbonaceous" },
        { id: "apophis", name: "Apophis", diameter: 370, velocity: 17.2, material: "Stony" },
        { id: "ryugu", name: "Ryugu", diameter: 900, velocity: 14.3, material: "Carbonaceous" },
        { id: "ceres", name: "Ceres", diameter: 940, velocity: 8.5, material: "Stony" },
        { id: "vesta", name: "Vesta", diameter: 525, velocity: 9.2, material: "Stony" },
        { id: "pallas", name: "Pallas", diameter: 512, velocity: 10.8, material: "Stony" },
        { id: "hygiea", name: "Hygiea", diameter: 430, velocity: 7.5, material: "Carbonaceous" },
        { id: "eros", name: "Eros", diameter: 33, velocity: 15.3, material: "Stony" },
        { id: "custom", name: "Custom", diameter: 500, velocity: 17, material: "Iron-Nickel" }
    ];

    // Data for other options
    const materialOptions = ["Iron-Nickel", "Stony", "Carbonaceous", "Ice", "Mixed"];
    const locationOptions = ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "North America", "Europe", "Asia", "Africa", "Australia", "Arctic Ocean", "South America"];
    const mitigationStrategies = [
        { id: "kinetic", name: "Kinetic Impactor", icon: "🚀" },
        { id: "tractor", name: "Gravity Tractor", icon: "🛰" },
        { id: "ion", name: "Ion Beam Shepherd", icon: "⚡" }
    ];

    // Function to calculate impact effects based on parameters
    const calculateImpactEffects = () => {
        const density = materialComposition === "Iron-Nickel" ? 8000 : materialComposition === "Stony" ? 3000 : 2000;
        const mass = (4 / 3) * Math.PI * Math.pow(asteroidSize / 2, 3) * density;
        const energyJoules = 0.5 * mass * Math.pow(velocity * 1000, 2);
        const energyMegatons = energyJoules / (4.184 * Math.pow(10, 15));

        const craterSize = 0.07 * Math.pow(energyMegatons, 0.294) * (impactAngle / 45);
        const blastRadius = 16.5 * Math.pow(energyMegatons, 0.4) * Math.sin(impactAngle * Math.PI / 180);
        const fatalities = (energyMegatons * 200) * (targetLocation.includes("Ocean") ? 0.3 : 1.5);

        setKineticEnergy(Math.round(energyMegatons));
        setCraterDiameter(craterSize.toFixed(2));
        setShockwaveRadius(Math.round(blastRadius));
        setPredictedFatalities((fatalities / 1000000).toFixed(2));

        if (energyMegatons > 10000) setRiskLevel("CRITICAL");
        else if (energyMegatons > 1000) setRiskLevel("HIGH");
        else if (energyMegatons > 100) setRiskLevel("MEDIUM");
        else setRiskLevel("LOW");

        generateLocationSpecificMetrics(targetLocation);
    };

    // Function to determine and set location-specific metrics
    const generateLocationSpecificMetrics = (location) => {
        if (location.includes("Ocean")) {
            setLocationSpecificMetrics({
                "Tsunami Height": "50m",
                "Coastal Cities at Risk": "15",
                "Coastal Population Affected": "25 Million",
                "Port Infrastructure Damage": "$500B"
            });
        } else if (location.includes("Arctic") || location.includes("Antarctica")) {
            setLocationSpecificMetrics({
                "Ice Melt Volume": "5000 km³",
                "Sea Level Rise": "0.5cm",
                "Global Temperature Change": "+0.3°C",
                "Ecosystem Impact": "SEVERE"
            });
        } else {
            setLocationSpecificMetrics({
                "Crater Diameter": "8km",
                "Immediate Blast Radius": "50km",
                "Population at Risk": "10.2 Million",
                "Affected Major Cities": "Delhi, Dhaka, Kolkata",
                "Agricultural Land Destroyed": "20,000 km²"
            });
        }
    };

    // Event handler for asteroid selection
    const handleAsteroidSelect = (asteroidId) => {
        const asteroid = knownAsteroids.find(a => a.id === asteroidId);
        if (asteroid) {
            setSelectedAsteroid(asteroidId);
            setAsteroidSize(asteroid.diameter);
            setVelocity(asteroid.velocity);
            setMaterialComposition(asteroid.material);
            setSimulationStatus("IDLE");
            setShowIncomingPath(true);
            setShowDeflectionPath(false);
        }
    };

    // Event handler for running the simulation
    const handleRunSimulation = () => {
        setSimulationStatus("IMPACT");
        setShowIncomingPath(false);
    };

    // Event handler for running the deflection simulation
    const handleRunDeflection = () => {
        setSimulationStatus("DEFLECTING");
        const baseSuccess = timeBeforeImpact > 365 ? 0.8 : timeBeforeImpact > 180 ? 0.6 : 0.2;
        const isSuccessful = Math.random() < baseSuccess;

        setTimeout(() => {
            setDeflectionSuccess(isSuccessful);
            setSimulationStatus(isSuccessful ? "SUCCESS" : "IMPACT");
            setShowDeflectionPath(isSuccessful);
            setShowMitigationPanel(false);
        }, 2000);
    };

    // Event handler for resetting the simulation
    const resetSimulation = () => {
        setSimulationStatus("IDLE");
        setDeflectionSuccess(null);
        setShowMitigationPanel(false);
        setShowIncomingPath(false);
        setShowDeflectionPath(false);
    };

    // Recalculate effects whenever parameters change
    useEffect(() => {
        calculateImpactEffects();
    }, [asteroidSize, impactAngle, velocity, materialComposition, targetLocation]);

    // Main component render
    return (
        <div className="asteroid-simulator-container">

            <div className="main-title-bar">
                <h1 className="main-title">ASTEROID IMPACT SIMULATOR</h1>
                <p className="subtitle">NASA/JPL CNEOS Data Powered</p>
            </div>

            <div className="simulator-layout">
                {/* Left Panel - Control Panel */}
                <div className="control-panel panel">
                    <div className="panel-header">CONTROL PANEL</div>
                    <label className="input-label">Select Known Asteroid</label>
                    <div className="asteroid-grid">
                        {knownAsteroids.map(asteroid => (
                            <button
                                key={asteroid.id}
                                className={`asteroid-btn ${selectedAsteroid === asteroid.id ? 'active' : ''}`}
                                onClick={() => handleAsteroidSelect(asteroid.id)}
                            >
                                {asteroid.name}
                            </button>
                        ))}
                    </div>

                    <div className="config-section">
                        <div className="slider-group">
                            <label className="input-label">Asteroid Size: {asteroidSize}m</label>
                            <input
                                type="range" min="10" max="5000"
                                value={asteroidSize}
                                onChange={e => setAsteroidSize(e.target.value)}
                                className="slider"
                                disabled={simulationStatus !== "IDLE"}
                            />
                        </div>
                        <div className="slider-group">
                            <label className="input-label">Impact Angle: {impactAngle}°</label>
                            <input
                                type="range" min="0" max="90"
                                value={impactAngle}
                                onChange={e => setImpactAngle(e.target.value)}
                                className="slider"
                                disabled={simulationStatus !== "IDLE"}
                            />
                        </div>
                        <div className="slider-group">
                            <label className="input-label">Velocity: {velocity} km/s</label>
                            <input
                                type="range" min="1" max="70"
                                value={velocity}
                                onChange={e => setVelocity(e.target.value)}
                                className="slider"
                                disabled={simulationStatus !== "IDLE"}
                            />
                        </div>
                        <div className="select-group">
                            <label className="input-label">Material Composition</label>
                            <select
                                value={materialComposition}
                                onChange={e => setMaterialComposition(e.target.value)}
                                disabled={simulationStatus !== "IDLE"}
                            >
                                {materialOptions.map(mat => <option key={mat} value={mat}>{mat}</option>)}
                            </select>
                        </div>
                        <div className="select-group">
                            <label className="input-label">Target Location</label>
                            <select
                                value={targetLocation}
                                onChange={e => setTargetLocation(e.target.value)}
                                disabled={simulationStatus !== "IDLE"}
                            >
                                {locationOptions.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button
                            className="run-btn"
                            onClick={handleRunSimulation}
                            disabled={simulationStatus !== "IDLE"}
                        >
                            RUN SIMULATION
                        </button>
                        <button className="reset-btn" onClick={resetSimulation}>
                            RESET SIMULATION
                        </button>
                    </div>
                </div>

                {/* Center Panel - Simulation View */}
                <div className="simulation-view panel">
                    <div className="panel-header">MODERATE DAMAGE</div>
                    <h3 className="sub-header">3D IMPACT VIEW</h3>
                    <div className="globe-container">
                        <div className="earth-globe" ref={globeRef}>
                            <img src="/Earth.jpg" alt="Earth Globe" className="globe-texture" />

                            {showIncomingPath && (
                                <div className="incoming-path-container">
                                    <div className="incoming-path"></div>
                                    <div className="incoming-asteroid"></div>
                                </div>
                            )}

                            {showDeflectionPath && (
                                <div className="deflected-path-container">
                                    <div className="deflected-path"></div>
                                </div>
                            )}

                            {simulationStatus === "IMPACT" && (
                                <div className="impact-zones-overlay">
                                    <div className="impact-zone-animated moderate-damage-zone">
                                        <span className="zone-label">MODERATE DAMAGE</span>
                                    </div>
                                    <div className="impact-zone-animated shockwave-zone">
                                        <span className="zone-label">SHOCKWAVE</span>
                                    </div>
                                    <div className="impact-zone-animated thermal-radius-zone">
                                        <span className="zone-label">THERMAL RADIUS</span>
                                    </div>
                                    <div className="impact-zone-animated blast-zone">
                                        <span className="zone-label">BLAST ZONE</span>
                                    </div>
                                    <div className="impact-zone-animated ground-zero-zone">
                                        <span className="zone-label">GROUND ZERO</span>
                                    </div>
                                    {targetLocation.includes("Ocean") && (
                                        <div className="impact-zone-animated tsunami-risk-zone">
                                            <span className="zone-label">TSUNAMI RISK ZONE</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="impact-legend">
                        <div className="legend-item"><span className="legend-color moderate-damage-color"></span>MODERATE DAMAGE ({kineticEnergy}Mt)</div>
                        <div className="legend-item"><span className="legend-color shockwave-color"></span>SHOCKWAVE ({shockwaveRadius}km)</div>
                        <div className="legend-item"><span className="legend-color thermal-radius-color"></span>THERMAL RADIUS ({Math.round(craterDiameter * 10)}km)</div>
                        <div className="legend-item"><span className="legend-color blast-color"></span>BLAST ZONE ({craterDiameter}km)</div>
                        <div className="legend-item"><span className="legend-color ground-zero-color"></span>GROUND ZERO ({craterDiameter / 2}km)</div>
                        {targetLocation.includes("Ocean") && (
                            <div className="legend-item"><span className="legend-color tsunami-risk-color"></span>TSUNAMI RISK ZONE</div>
                        )}
                    </div>
                </div>

                {/* Right Panel - Impact Data */}
                <div className="impact-data panel">
                    <div className="panel-header">IMPACT DATA</div>

                    <div className="metrics-grid">
                        <div className="metric-card">
                            <div className="metric-value">{kineticEnergy.toLocaleString()} <span className="unit">Mt</span></div>
                            <div className="metric-label">KINETIC ENERGY</div>
                        </div>
                        <div className="metric-card">
                            <div className="metric-value">{predictedFatalities}M</div>
                            <div className="metric-label">PREDICTED FATALITIES</div>
                        </div>
                        <div className="metric-card">
                            <div className="metric-value">{shockwaveRadius} <span className="unit">km</span></div>
                            <div className="metric-label">SHOCKWAVE RADIUS</div>
                        </div>
                        <div className="metric-card">
                            <div className="metric-value">{craterDiameter} <span className="unit">km</span></div>
                            <div className="metric-label">CRATER DIAMETER</div>
                        </div>
                    </div>

                    <div className={`status-box ${riskLevel.toLowerCase()}`}>
                        <span className="status-label">STATUS: {simulationStatus} | RISK: {riskLevel}</span>
                    </div>

                    <div className="atmospheric-entry-heat">
                        <div className="input-label">ATMOSPHERIC ENTRY HEAT</div>
                        <div className="heat-bar-container">
                            <div className="heat-bar">
                                <span className="heat-label safe">Safe</span>
                                <span className="heat-label heating">Heating</span>
                                <span className="heat-label breakup">Breakup</span>
                                <div className="heat-indicator" style={{ width: `${(velocity / 70) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="location-specific-metrics">
                        <label className="input-label">LOCATION IMPACT OVERVIEW</label>
                        {Object.entries(locationSpecificMetrics).map(([label, value]) => (
                            <div className="location-metric-item" key={label}>
                                <span className="metric-label">{label}:</span>
                                <span className="metric-value">{value}</span>
                            </div>
                        ))}
                    </div>

                    {simulationStatus === "IMPACT" && (
                        <div className="mitigation-options">
                            <div className="mitigation-label">Mitigation Strategies</div>
                            <div className="strategy-buttons">
                                {mitigationStrategies.map(strategy => (
                                    <button
                                        key={strategy.id}
                                        className={`strategy-btn ${deflectionStrategy === strategy.id ? 'active' : ''}`}
                                        onClick={() => {
                                            setDeflectionStrategy(strategy.id);
                                            setShowMitigationPanel(true);
                                        }}
                                    >
                                        <span className="strategy-icon">{strategy.icon}</span>
                                        <span className="strategy-name">{strategy.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Deflection Strategy Modal/Panel */}
            {showMitigationPanel && (
                <div className="mitigation-overlay">
                    <div className="mitigation-panel">
                        <div className="panel-header">CONFIGURE DEFLECTION STRATEGY</div>
                        <div className="strategy-buttons-modal">
                            {mitigationStrategies.map(strategy => (
                                <div
                                    key={strategy.id}
                                    className={`strategy-card ${deflectionStrategy === strategy.id ? 'active' : ''}`}
                                    onClick={() => setDeflectionStrategy(strategy.id)}
                                >
                                    <span className="strategy-icon">{strategy.icon}</span>
                                    <div className="strategy-name">{strategy.name}</div>
                                </div>
                            ))}
                        </div>
                        <div className="strategy-params">
                            <div className="slider-group">
                                <label className="input-label">Time Before Impact (days): {timeBeforeImpact}</label>
                                <input type="range" min="1" max="1000" value={timeBeforeImpact} onChange={e => setTimeBeforeImpact(e.target.value)} className="slider" />
                            </div>
                            <div className="slider-group">
                                <label className="input-label">Impactor Mass: {impactorMass} kg</label>
                                <input type="range" min="100" max="10000" value={impactorMass} onChange={e => setImpactorMass(e.target.value)} className="slider" />
                            </div>
                        </div>
                        <button className="confirm-btn" onClick={handleRunDeflection}>DEPLOY</button>
                        <button className="back-btn" onClick={() => setShowMitigationPanel(false)}>
                            <span className="icon">← Back</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Success/Failure Message */}
            {deflectionSuccess !== null && (
                <div className="result-overlay">
                    <div className={`result-box ${deflectionSuccess ? 'success' : 'failure'}`}>
                        <div className="result-header">{deflectionSuccess ? 'SUCCESS' : 'FAILURE'}</div>
                        <div className="result-metrics">
                            <div className="metric-item">
                                <div className="metric-label">NEW RISK LEVEL:</div>
                                <div className="metric-value">{deflectionSuccess ? 'SAFE' : riskLevel}</div>
                            </div>
                        </div>
                        <button className="close-btn" onClick={() => setDeflectionSuccess(null)}>Close</button>
                    </div>
                </div>
            )}

            
        </div>
    );
};

export default AsteroidSimulator;