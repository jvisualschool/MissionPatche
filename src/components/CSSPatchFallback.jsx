import React from 'react';

const CSSPatchFallback = ({ name, type, date }) => {
    // Gradient map matching the prototype
    const gradients = {
        starship: 'linear-gradient(135deg, #f093fb, #f5576c)',
        falcon: 'linear-gradient(135deg, #ff6b6b, #feca57)',
        crew: 'linear-gradient(135deg, #667eea, #764ba2)',
        starlink: 'linear-gradient(135deg, #00d4ff, #0099ff)',
        government: 'linear-gradient(135deg, #2c3e50, #3498db)'
    };

    return (
        // 이미지가 없을 때는 가운데 텍스트만 보이도록,
        // 사각형 그라데이션 배경을 제거하고 투명 배경으로 변경
        <div className="patch-fallback" style={{ background: 'transparent' }}>
            <div className="patch-ring"></div>
            <div className="patch-content">
                <div className="patch-mission-name" style={{ fontSize: '1.2rem', lineHeight: '1.2' }}>{name}</div>
                <div className="patch-type" style={{ fontSize: '0.9rem', marginTop: '5px' }}>{type.toUpperCase()}</div>
                <div className="patch-date" style={{ fontSize: '0.8rem' }}>{date}</div>
            </div>
            <div className="patch-stars">
                <div className="patch-star" style={{ top: '20%', left: '30%', animationDelay: '0s' }}></div>
                <div className="patch-star" style={{ top: '70%', left: '60%', animationDelay: '0.5s' }}></div>
                <div className="patch-star" style={{ top: '40%', left: '80%', animationDelay: '1s' }}></div>
            </div>
        </div>
    );
};

export default CSSPatchFallback;
