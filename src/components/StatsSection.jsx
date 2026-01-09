import React, { useEffect, useRef } from 'react';

const StatsSection = ({ launches = [] }) => {
    // Basic counts based on real data (or fallbacks to make it interesting if empty)
    const missionsCount = launches.length > 0 ? launches.length : 0;

    // Approximation for Booster Landings (checking cores that had landing_success)
    const landingsCount = launches.reduce((acc, launch) => {
        const cores = launch.cores || [];
        const successes = cores.filter(c => c.landing_success).length;
        return acc + successes;
    }, 0);

    return (
        <section className="stats-section">
            <div className="container">
                <div className="stats-grid">
                    <StatCard label="Total Missions" value={missionsCount} />
                    <StatCard label="Booster Landings" value={landingsCount} />
                    <StatCard label="Starlink Satellites" value={6000} />
                    <StatCard label="Astronauts" value={50} />
                </div>
            </div>
        </section>
    );
};

const StatCard = ({ label, value }) => {
    const numberRef = useRef(null);

    useEffect(() => {
        if (!numberRef.current) return;

        let start = 0;
        const end = parseInt(value, 10);
        if (start === end) return;

        // Simple easing duration
        const totalDuration = 2000;
        const incrementTime = 30;
        const steps = totalDuration / incrementTime;
        const increment = end / steps;

        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                numberRef.current.textContent = end.toLocaleString();
                clearInterval(timer);
            } else {
                numberRef.current.textContent = Math.floor(start).toLocaleString();
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <div className="stat-card">
            <div className="stat-number" ref={numberRef}>0</div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

export default StatsSection;
