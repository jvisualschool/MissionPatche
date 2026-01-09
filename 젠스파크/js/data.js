// SpaceX Mission Patches Data with Real Images and CSS Fallback
const missionsData = [
    // Starship Missions
    {
        id: 1,
        name: "Starship Flight 10",
        type: "starship",
        date: "2025-08-26",
        description: "Starship Flight Test 10 - Testing reusability and landing capabilities",
        image: "https://shop.spacex.com/cdn/shop/files/StarshipFlight10-Patch.jpg?v=1724347808",
        fallbackColor: "#f093fb",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
        id: 2,
        name: "Starship Flight 11",
        type: "starship",
        date: "2025-10-13",
        description: "Starship Flight Test 11 - Advanced orbital maneuvers",
        image: "https://via.placeholder.com/400x400/f093fb/ffffff?text=Starship+Flight+11",
        fallbackColor: "#f093fb",
        gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
    },
    
    // Crew Dragon Missions
    {
        id: 3,
        name: "Crew-10",
        type: "crew",
        date: "2026-01-15",
        description: "NASA Commercial Crew Program - ISS Expedition",
        image: "https://via.placeholder.com/400x400/667eea/ffffff?text=Crew-10",
        fallbackColor: "#667eea",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        id: 4,
        name: "CRS-33",
        type: "crew",
        date: "2025-08-24",
        description: "Commercial Resupply Services Mission 33 to ISS",
        image: "https://via.placeholder.com/400x400/667eea/ffffff?text=CRS-33",
        fallbackColor: "#667eea",
        gradient: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
    },
    {
        id: 5,
        name: "Axiom-4",
        type: "crew",
        date: "2025-06-09",
        description: "Private astronaut mission to the International Space Station",
        image: "https://via.placeholder.com/400x400/764ba2/ffffff?text=Axiom-4",
        fallbackColor: "#764ba2",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    
    // Falcon 9 & Heavy Missions
    {
        id: 6,
        name: "Falcon Heavy",
        type: "falcon",
        date: "2024-12-21",
        description: "Falcon Heavy - Most powerful operational rocket",
        image: "https://www.elonx.net/wp-content/uploads/falcon-heavy-side-b.png",
        fallbackColor: "#ff6b6b",
        gradient: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)"
    },
    {
        id: 7,
        name: "NROL-77",
        type: "government",
        date: "2025-12-09",
        description: "National Reconnaissance Office classified payload",
        image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=NROL-77",
        fallbackColor: "#2c3e50",
        gradient: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)"
    },
    {
        id: 8,
        name: "USSF-36",
        type: "government",
        date: "2025-08-22",
        description: "United States Space Force mission",
        image: "https://via.placeholder.com/400x400/34495e/ffffff?text=USSF-36",
        fallbackColor: "#34495e",
        gradient: "linear-gradient(135deg, #34495e 0%, #2c3e50 100%)"
    },
    {
        id: 9,
        name: "GPS III SV08",
        type: "government",
        date: "2025-05-29",
        description: "GPS III Space Vehicle 08 for U.S. Space Force",
        image: "https://via.placeholder.com/400x400/16a085/ffffff?text=GPS+III",
        fallbackColor: "#16a085",
        gradient: "linear-gradient(135deg, #16a085 0%, #f4d03f 100%)"
    },
    
    // Starlink Missions
    {
        id: 10,
        name: "Starlink Group 6-81",
        type: "starlink",
        date: "2025-11-06",
        description: "Starlink satellite deployment - Shell 6",
        image: "https://via.placeholder.com/400x400/00d4ff/ffffff?text=Starlink+6-81",
        fallbackColor: "#00d4ff",
        gradient: "linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)"
    },
    {
        id: 11,
        name: "Starlink Group 10-20",
        type: "starlink",
        date: "2025-08-14",
        description: "Starlink satellite deployment - Shell 10",
        image: "https://via.placeholder.com/400x400/00d4ff/ffffff?text=Starlink+10-20",
        fallbackColor: "#00d4ff",
        gradient: "linear-gradient(135deg, #0099ff 0%, #00d4ff 100%)"
    },
    {
        id: 12,
        name: "Starlink Group 11-30",
        type: "starlink",
        date: "2025-11-23",
        description: "Starlink satellite deployment - Shell 11",
        image: "https://via.placeholder.com/400x400/0099ff/ffffff?text=Starlink+11-30",
        fallbackColor: "#0099ff",
        gradient: "linear-gradient(135deg, #00d4ff 0%, #006fff 100%)"
    },
    
    // More Falcon Missions
    {
        id: 13,
        name: "IMAP",
        type: "falcon",
        date: "2025-09-24",
        description: "Interstellar Mapping and Acceleration Probe - NASA mission",
        image: "https://via.placeholder.com/400x400/e74c3c/ffffff?text=IMAP",
        fallbackColor: "#e74c3c",
        gradient: "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)"
    },
    {
        id: 14,
        name: "SENTINEL-6B",
        type: "falcon",
        date: "2025-11-17",
        description: "Ocean monitoring satellite for NOAA and ESA",
        image: "https://via.placeholder.com/400x400/3498db/ffffff?text=SENTINEL-6B",
        fallbackColor: "#3498db",
        gradient: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)"
    },
    {
        id: 15,
        name: "Transporter-15",
        type: "falcon",
        date: "2025-11-28",
        description: "Rideshare mission with multiple small satellites",
        image: "https://via.placeholder.com/400x400/9b59b6/ffffff?text=Transporter-15",
        fallbackColor: "#9b59b6",
        gradient: "linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)"
    },
    
    // Additional Crew Missions
    {
        id: 16,
        name: "NG-23",
        type: "crew",
        date: "2025-09-14",
        description: "Northrop Grumman cargo mission to ISS on Falcon 9",
        image: "https://via.placeholder.com/400x400/667eea/ffffff?text=NG-23",
        fallbackColor: "#667eea",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    
    // More Starlink
    {
        id: 17,
        name: "Starlink Group 15-10",
        type: "starlink",
        date: "2025-12-02",
        description: "Starlink satellite deployment - Shell 15",
        image: "https://via.placeholder.com/400x400/00d4ff/ffffff?text=Starlink+15-10",
        fallbackColor: "#00d4ff",
        gradient: "linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)"
    },
    {
        id: 18,
        name: "Starlink Group 17-4",
        type: "starlink",
        date: "2025-08-14",
        description: "Starlink satellite deployment - Polar shell",
        image: "https://via.placeholder.com/400x400/00d4ff/ffffff?text=Starlink+17-4",
        fallbackColor: "#00d4ff",
        gradient: "linear-gradient(135deg, #0099ff 0%, #006fff 100%)"
    },
    
    // Special Missions
    {
        id: 19,
        name: "SPHEREx / PUNCH",
        type: "falcon",
        date: "2025-03-08",
        description: "NASA astrophysics missions - dual payload",
        image: "https://via.placeholder.com/400x400/f39c12/ffffff?text=SPHEREx",
        fallbackColor: "#f39c12",
        gradient: "linear-gradient(135deg, #f39c12 0%, #e67e22 100%)"
    },
    {
        id: 20,
        name: "SXM-10",
        type: "falcon",
        date: "2025-06-06",
        description: "SiriusXM satellite - commercial communications",
        image: "https://via.placeholder.com/400x400/1abc9c/ffffff?text=SXM-10",
        fallbackColor: "#1abc9c",
        gradient: "linear-gradient(135deg, #1abc9c 0%, #16a085 100%)"
    },
    
    // Government Missions
    {
        id: 21,
        name: "NROL-48",
        type: "government",
        date: "2025-09-22",
        description: "National Reconnaissance Office - classified",
        image: "https://via.placeholder.com/400x400/2c3e50/ffffff?text=NROL-48",
        fallbackColor: "#2c3e50",
        gradient: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)"
    },
    {
        id: 22,
        name: "NROL-69",
        type: "government",
        date: "2025-03-28",
        description: "National Reconnaissance Office mission",
        image: "https://via.placeholder.com/400x400/34495e/ffffff?text=NROL-69",
        fallbackColor: "#34495e",
        gradient: "linear-gradient(135deg, #34495e 0%, #2c3e50 100%)"
    },
    {
        id: 23,
        name: "BANDWAGON-4",
        type: "government",
        date: "2025-11-02",
        description: "Space Development Agency - Transport Layer",
        image: "https://via.placeholder.com/400x400/27ae60/ffffff?text=Bandwagon-4",
        fallbackColor: "#27ae60",
        gradient: "linear-gradient(135deg, #27ae60 0%, #229954 100%)"
    },
    
    // More Starlink
    {
        id: 24,
        name: "Starlink Group 6-95",
        type: "starlink",
        date: "2025-12-02",
        description: "Starlink satellite deployment",
        image: "https://via.placeholder.com/400x400/00d4ff/ffffff?text=Starlink+6-95",
        fallbackColor: "#00d4ff",
        gradient: "linear-gradient(135deg, #00d4ff 0%, #0099ff 100%)"
    },
    {
        id: 25,
        name: "Starlink Group 11-25",
        type: "starlink",
        date: "2025-12-04",
        description: "Starlink satellite deployment",
        image: "https://via.placeholder.com/400x400/0099ff/ffffff?text=Starlink+11-25",
        fallbackColor: "#0099ff",
        gradient: "linear-gradient(135deg, #0099ff 0%, #006fff 100%)"
    }
];

// Export for use in main.js
window.missionsData = missionsData;