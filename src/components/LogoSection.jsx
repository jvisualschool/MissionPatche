import React, { useState, useEffect } from 'react';

const LogoSection = () => {
    return (
        <section className="logo-section">
            <div className="container">
                <h2 className="section-title">SpaceX Logo</h2>

                <div className="logo-display">
                    <div className="logo-container">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/SpaceX_logo_black.svg/2560px-SpaceX_logo_black.svg.png"
                            alt="SpaceX Logo"
                            className="spacex-logo"
                        />
                    </div>

                    <div className="logo-info">
                        <div className="info-card">
                            <h3>로고의 의미</h3>
                            <p>SpaceX 로고의 X는 단순한 글자가 아닙니다. X의 곡선은 <strong>로켓이 우주로 향하는 궤적</strong>을 상징하며, 인류의 우주 탐사 비전을 담고 있습니다.</p>
                        </div>

                        <div className="info-card">
                            <h3>디자인 히스토리</h3>
                            <ul className="timeline">
                                <li><strong>2002:</strong> SpaceX 설립, 첫 로고 디자인 (세리프 폰트)</li>
                                <li><strong>2010:</strong> 현대적인 로고로 리디자인 (RO Studio)</li>
                                <li><strong>현재:</strong> 미니멀하고 강렬한 아이덴티티 확립</li>
                            </ul>
                        </div>

                        <div className="info-card">
                            <h3>디자인 분석</h3>
                            <p>RO Studio가 디자인한 SpaceX 로고는 <strong>미래지향적</strong>이면서도 <strong>기술적 정밀함</strong>을 표현합니다. 깔끔한 라인과 대담한 형태는 SpaceX의 혁신 정신을 반영합니다.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoSection;
