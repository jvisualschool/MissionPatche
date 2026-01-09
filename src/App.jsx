import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Rocket } from 'lucide-react';
import StatsSection from './components/StatsSection';
import PatchCard from './components/PatchCard';
import Stars from './components/Stars';
import PatchManager from './components/PatchManager';
import patchOverrides from './data/patchOverrides.json';
import customMissions from './data/customMissions.json';

const App = () => {
    const [launches, setLaunches] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMission, setSelectedMission] = useState(null);
    const [page, setPage] = useState(1);
    const [showManager, setShowManager] = useState(false);
    const [showSplash, setShowSplash] = useState(false);
    const itemsPerPage = 12;
    const patchesSectionRef = useRef(null);

    useEffect(() => {
        // Fetch API Data
        fetch('https://api.spacexdata.com/v4/launches')
            .then(res => {
                if (!res.ok) throw new Error('Network response was not ok');
                return res.json();
            })
            .then(data => {
                const custom = Array.isArray(customMissions) ? customMissions : [];
                const allLaunches = [...data, ...custom];

                const merged = allLaunches.map(launch => {
                    if (patchOverrides[launch.name]) {
                        return {
                            ...launch,
                            links: {
                                ...launch.links,
                                patch: {
                                    ...launch.links.patch,
                                    small: patchOverrides[launch.name],
                                    large: patchOverrides[launch.name]
                                }
                            }
                        };
                    }
                    return launch;
                });
                merged.sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc));
                setLaunches(merged);
            })
            .catch(err => {
                console.error("Fetch Error:", err);
                const custom = Array.isArray(customMissions) ? customMissions : [];
                setLaunches(custom);
            });
    }, []);

    // Helper function to check category match to keep logic consistent
    const checkCategory = (launch, category) => {
        const name = (launch.name || '').toLowerCase();
        const rocketId = launch.rocket || '';

        if (category === 'all') return true;
        if (category === 'starship') {
            return name.includes('starship') || rocketId === '5e9d0d96eda699382d09d1ee';
        }
        if (category === 'falcon') {
            const isFalconRocket = (
                rocketId === '5e9d0d95eda69973a809d1ec' || // Falcon 9
                rocketId === '5e9d0d95eda69974db09d1ed' || // Falcon Heavy
                rocketId === '5e9d0d95eda69955f709d1eb'    // Falcon 1
            );
            // Exclude other categories to prevent overlap/clutter as per user request
            // Falcon tab should show "Other/Commercial" missions that are NOT Starlink, Crew, or Gov.
            const isStarlink = name.includes('starlink');
            const isCrew = (name.includes('crew') || name.includes('axiom') || name.includes('inspiration'));
            const isGov = (name.includes('nrol') || name.includes('gps') || name.includes('ussf') || name.includes('gov'));

            return isFalconRocket && !isStarlink && !isCrew && !isGov;
        }
        if (category === 'crew') {
            return (name.includes('crew') || name.includes('axiom') || name.includes('inspiration'));
        }
        if (category === 'starlink') {
            return name.includes('starlink');
        }
        if (category === 'government') {
            return (name.includes('nrol') || name.includes('gps') || name.includes('ussf') || name.includes('gov'));
        }
        return false;
    };

    // Calculate counts for all categories
    const categoryCounts = useMemo(() => {
        const counts = {
            all: 0,
            starship: 0,
            falcon: 0,
            crew: 0,
            starlink: 0,
            government: 0
        };

        launches.forEach(launch => {
            counts.all++;
            if (checkCategory(launch, 'starship')) counts.starship++;
            if (checkCategory(launch, 'falcon')) counts.falcon++;
            if (checkCategory(launch, 'crew')) counts.crew++;
            if (checkCategory(launch, 'starlink')) counts.starlink++;
            if (checkCategory(launch, 'government')) counts.government++;
        });

        return counts;
    }, [launches]);

    // Filter Logic
    const filteredLaunches = useMemo(() => {
        return launches.filter(launch => {
            const name = (launch.name || '').toLowerCase();
            const desc = (launch.details || '').toLowerCase();
            const search = searchTerm.toLowerCase();

            // Search Filter
            const matchesSearch = name.includes(search) || desc.includes(search);
            const matchesCategory = checkCategory(launch, filter);

            return matchesSearch && matchesCategory;
        });
    }, [launches, filter, searchTerm]);

    // Pagination & Infinite Scroll
    const displayedLaunches = filteredLaunches.slice(0, page * itemsPerPage);
    const hasMore = displayedLaunches.length < filteredLaunches.length;

    const observer = useRef();
    const lastLaunchElementRef = useCallback(node => {
        if (!hasMore) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                setPage(prevPage => prevPage + 1);
            }
        });

        if (node) observer.current.observe(node);
    }, [hasMore]);

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setPage(1);
        if (patchesSectionRef.current) {
            patchesSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setPage(1);
    };

    return (
        <>
            <Stars />

            {showManager && <PatchManager launches={launches} onClose={() => setShowManager(false)} />}

            <header className="header">
                <div className="container relative">
                    <button
                        type="button"
                        className="app-logo-button"
                        onClick={() => setShowSplash(true)}
                        aria-label="앱 정보 보기"
                    >
                        <Rocket size={18} />
                    </button>
                    <div className="tech-stack">
                        <a href="https://react.dev" target="_blank" rel="noreferrer" className="tech-badge">
                            React
                        </a>
                        <a href="https://vitejs.dev" target="_blank" rel="noreferrer" className="tech-badge">
                            Vite
                        </a>
                        <a href="https://developer.mozilla.org/docs/Web/JavaScript" target="_blank" rel="noreferrer" className="tech-badge">
                            JavaScript
                        </a>
                        <a href="https://github.com/r-spacex/SpaceX-API" target="_blank" rel="noreferrer" className="tech-badge">
                            SpaceX API
                        </a>
                    </div>
                    <h1 className="main-title">Spaceflight Mission Patches</h1>
                    <p className="subtitle">우주를 향한 인류의 여정을 담은 엠블럼 갤러리</p>
                </div>
            </header>

            <StatsSection launches={launches} />

            <section className="patches-section" ref={patchesSectionRef}>
                <div className="container">

                    <div className="filter-controls">
                        {['all', 'starship', 'falcon', 'crew', 'starlink', 'government'].map(f => (
                            <button
                                key={f}
                                className={`filter-btn ${filter === f ? 'active' : ''}`}
                                onClick={() => handleFilterChange(f)}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                                <span style={{ marginLeft: '6px', fontSize: '0.8em', opacity: 0.7 }}>
                                    ({categoryCounts[f]})
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search missions..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </div>

                    <div className="patches-grid">
                        {displayedLaunches.map((launch, index) => {
                            if (index === displayedLaunches.length - 1) {
                                return (
                                    <PatchCard
                                        ref={lastLaunchElementRef}
                                        key={launch.id}
                                        launch={launch}
                                        onClick={() => setSelectedMission(launch)}
                                    />
                                );
                            } else {
                                return (
                                    <PatchCard
                                        key={launch.id}
                                        launch={launch}
                                        onClick={() => setSelectedMission(launch)}
                                    />
                                );
                            }
                        })}
                    </div>

                    {displayedLaunches.length === 0 && (
                        <div style={{ textAlign: 'center', color: '#888', padding: '50px' }}>
                            No missions found.
                        </div>
                    )}

                    {hasMore && (
                        <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                            <span style={{ display: 'inline-block', animation: 'twinkle 1.5s infinite' }}>✨</span> Loading more missions...
                        </div>
                    )}
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 SpaceX Patches Gallery. Made with 🚀 by Jinho Jung</p>
                    <p>Data source: SpaceX API</p>
                </div>
            </footer>

            {showSplash && (
                <div className="modal-overlay" onClick={() => setShowSplash(false)}>
                    <div className="modal-content splash-modal" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setShowSplash(false)}>&times;</button>
                        <div className="splash-body">
                            <div className="splash-image">
                                <img
                                    src="/splash.jpg"
                                    alt="Spaceflight Mission Patches splash"
                                />
                            </div>
                            <div className="splash-info">
                                <h2>Spaceflight Mission Patches</h2>
                                <ul>
                                    <li>
                                        <span className="label">Tech Stack</span>
                                        <span className="value">React · Vite · JavaScript</span>
                                    </li>
                                    <li>
                                        <span className="label">API</span>
                                        <span className="value">SpaceX API (v4)</span>
                                    </li>
                                    <li>
                                        <span className="label">Developer</span>
                                        <span className="value">
                                            <a href="mailto:jvisualschool@gmail.com">Jinho Jung</a>
                                        </span>
                                    </li>
                                    <li>
                                        <span className="label">Year</span>
                                        <span className="value">2026</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {selectedMission && (
                <div className="modal-overlay" onClick={() => setSelectedMission(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedMission(null)}>&times;</button>
                        <div className="modal-body">
                            <div className="modal-patch">
                                <img
                                    src={selectedMission.links.patch.large || selectedMission.links.patch.small}
                                    alt={selectedMission.name}
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <div className="modal-details">
                                <h2>{selectedMission.name}</h2>

                                <div className="detail-row">
                                    <span className="detail-label">Type:</span>
                                    <p style={{ color: 'white' }}>{selectedMission.rocket ? 'Falcon/Starship' : 'Unknown'}</p>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Date:</span>
                                    <p>{new Date(selectedMission.date_utc).toLocaleDateString()}</p>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Description:</span>
                                    <p>{selectedMission.details || "No details available."}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default App;
