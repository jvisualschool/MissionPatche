import React, { useState, useEffect, forwardRef } from 'react';
import CSSPatchFallback from './CSSPatchFallback';

const PatchCard = forwardRef(({ launch, onClick }, ref) => {
    // Helper to determine badge class
    const getTypeClass = (name) => {
        if (!name) return 'government';
        const n = name.toLowerCase();
        if (n.includes('starlink')) return 'starlink';
        if (n.includes('crew') || n.includes('axiom')) return 'crew';
        if (n.includes('falcon') || n.includes('heavy')) return 'falcon';
        if (n.includes('starship')) return 'starship';
        return 'government';
    };

    const typeClass = getTypeClass(launch.name);
    const [imgError, setImgError] = useState(false);

    // Reset error state when launch changes or url changes
    const imageSrc = launch.links.patch.small || launch.links.patch.large;

    useEffect(() => {
        setImgError(false);
    }, [imageSrc]);

    // 이미지 URL이 있는데 로드 에러가 난 패치는 카드 자체를 숨김
    if (imageSrc && imgError) {
        return null;
    }

    const dateStr = new Date(launch.date_utc).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

    return (
        <div className="patch-card" onClick={onClick} ref={ref}>
            <div className="patch-image">
                {(imageSrc && !imgError) ? (
                    <img
                        src={imageSrc}
                        alt={launch.name}
                        style={{ objectFit: 'contain', padding: '20px' }}
                        onError={(e) => {
                            console.warn("Image failed to load:", imageSrc);
                            setImgError(true);
                        }}
                    />
                ) : (
                    <CSSPatchFallback name={launch.name} type={typeClass} date={dateStr} />
                )}
                <div className="patch-overlay">
                    <button className="view-details-btn">View Details</button>
                </div>
            </div>

            <div className="patch-info">
                <h3>{launch.name}</h3>
                <div className="patch-meta">
                    <span className={`patch-type-badge compact ${typeClass}`}>
                        {typeClass}
                    </span>
                    <span className="patch-date-inline">
                        {dateStr}
                    </span>
                </div>
            </div>
        </div>
    );
});

export default PatchCard;
