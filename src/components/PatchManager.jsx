import React, { useState } from 'react';
import generatedOverrides from '../data/patchOverrides.json';
import customMissions from '../data/customMissions.json'; // Import custom stats

const PatchManager = ({ launches, onClose }) => {
    const [overrides, setOverrides] = useState(generatedOverrides);

    // Filter missing: Look for empty strings or nulls
    const missingPatches = launches.filter(l =>
        (!l.links.patch.small || l.links.patch.small === "") &&
        (!l.links.patch.large || l.links.patch.large === "") &&
        !overrides[l.name]
    );

    const [newUrls, setNewUrls] = useState({});

    const handleUrlChange = (name, url) => {
        setNewUrls(prev => ({ ...prev, [name]: url }));
    };

    const handleSave = (name) => {
        if (!newUrls[name]) return;

        const updated = { ...overrides, [name]: newUrls[name] };
        setOverrides(updated);

        console.log("Updated Overrides:", updated);
    };

    const copyJSON = () => {
        navigator.clipboard.writeText(JSON.stringify(overrides, null, 2));
        alert("JSON copied to clipboard! Please send this to the developer (Antigravity) to save permanently.");
    };

    return (
        <div className="modal-overlay" style={{ alignItems: 'flex-start', paddingTop: '50px' }}>
            <div className="modal-content" style={{ maxWidth: '1200px', height: '90vh', display: 'flex', flexDirection: 'column', background: 'var(--dark-bg)' }}>
                <div style={{ padding: '30px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', margin: 0 }}>Mission Patch Manager</h2>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '5px' }}>Fix missing patches for a better galaxy.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button
                            onClick={copyJSON}
                            className="view-details-btn"
                            style={{ background: 'var(--accent-color)', color: 'white' }}
                        >
                            Copy JSON
                        </button>
                        <button
                            onClick={onClose}
                            className="close-btn"
                            style={{ position: 'static', fontSize: '2rem' }}
                        >
                            &times;
                        </button>
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '30px' }}>

                    {/* Manual Add Info */}
                    <div className="info-card" style={{ marginBottom: '40px', borderColor: 'var(--secondary-color)' }}>
                        <h3 style={{ color: 'var(--secondary-color)' }}>Stats</h3>
                        <div style={{ display: 'flex', gap: '40px', marginTop: '10px' }}>
                            <div>Total Missions: <strong>{launches.length}</strong></div>
                            <div>Missing Patches: <strong>{missingPatches.length}</strong></div>
                            <div>Custom Missions Added: <strong>{customMissions.length}</strong></div>
                            <div>Active Overrides: <strong>{Object.keys(overrides).length}</strong></div>
                        </div>
                    </div>

                    {missingPatches.length > 0 && (
                        <div style={{ marginBottom: '50px' }}>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--secondary-color)', marginBottom: '20px', borderLeft: '4px solid var(--secondary-color)', paddingLeft: '15px' }}>
                                Missing Patches ({missingPatches.length})
                            </h3>

                            <div style={{ display: 'grid', gap: '20px' }}>
                                {missingPatches.map(launch => (
                                    <div key={launch.id} className="info-card" style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '20px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <div>
                                                <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>{launch.name}</h4>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                    {new Date(launch.date_utc).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <a
                                                href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(launch.name + ' Mission patch')}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem', border: '1px solid var(--border-color)', padding: '5px 15px', borderRadius: '20px' }}
                                            >
                                                🔍 Find on Google
                                            </a>
                                        </div>

                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <input
                                                type="text"
                                                placeholder="Paste Image URL here..."
                                                style={{
                                                    flex: 1,
                                                    background: 'rgba(0,0,0,0.3)',
                                                    border: '1px solid var(--border-color)',
                                                    padding: '12px 20px',
                                                    borderRadius: '10px',
                                                    color: 'white',
                                                    outline: 'none'
                                                }}
                                                value={newUrls[launch.name] || ''}
                                                onChange={(e) => handleUrlChange(launch.name, e.target.value)}
                                            />
                                            <button
                                                onClick={() => handleSave(launch.name)}
                                                className="view-details-btn"
                                                style={{ padding: '10px 25px', borderRadius: '10px' }}
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '20px', borderLeft: '4px solid var(--primary-color)', paddingLeft: '15px' }}>
                            Active Overrides ({Object.keys(overrides).length})
                        </h3>
                        <p style={{ marginBottom: '20px', color: '#888' }}>These are patches you have manually updated. (Includes Viasat, USSF-44, Eutelsat 10B, Starship 7/8 if set)</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                            {Object.entries(overrides).map(([name, url]) => (
                                <div key={name} className="stat-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', padding: '5px', border: '1px dashed var(--border-color)' }}>
                                        <img
                                            src={url}
                                            alt={name}
                                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                            onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="color:red; font-size: 20px">❌</span>'; }}
                                        />
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '5px' }}>{name}</div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }} title={url}>
                                            Custom URL
                                        </div>
                                        {/* Helper message for namu wiki */}
                                        {url.includes('namu.wiki') && <div style={{ color: 'orange', fontSize: '0.7rem', marginTop: '5px' }}>⚠️ NamuWiki link (might fail)</div>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default PatchManager;
