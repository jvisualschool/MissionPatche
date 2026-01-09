// Main JavaScript for SpaceX Patches Gallery
let currentFilter = 'all';
let currentPage = 1;
const patchesPerPage = 12;
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initStars();
    initStats();
    initFilters();
    initSearch();
    initModal();
    renderPatches();
    initLoadMore();
});

// Generate stars background
function initStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 200;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 3}s`;
        star.style.animationDuration = `${2 + Math.random() * 3}s`;
        starsContainer.appendChild(star);
    }
}

// Animate statistics counters
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// Initialize filters
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.getAttribute('data-filter');
            currentPage = 1;
            renderPatches();
        });
    });
}

// Initialize search
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    let debounceTimer;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            searchQuery = e.target.value.toLowerCase();
            currentPage = 1;
            renderPatches();
        }, 300);
    });
}

// Initialize load more button
function initLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    loadMoreBtn.addEventListener('click', () => {
        currentPage++;
        renderPatches(true);
    });
}

// Create CSS patch fallback
function createCSSPatch(mission) {
    return `
        <div class="patch-fallback" style="background: ${mission.gradient};">
            <div class="patch-ring"></div>
            <div class="patch-content">
                <div class="patch-mission-name">${mission.name}</div>
                <div class="patch-type">${mission.type.toUpperCase()}</div>
                <div class="patch-date">${formatDate(mission.date)}</div>
            </div>
            <div class="patch-stars">
                <div class="patch-star"></div>
                <div class="patch-star"></div>
                <div class="patch-star"></div>
            </div>
        </div>
    `;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Filter missions
function getFilteredMissions() {
    let filtered = missionsData;
    
    // Apply type filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(mission => mission.type === currentFilter);
    }
    
    // Apply search filter
    if (searchQuery) {
        filtered = filtered.filter(mission => 
            mission.name.toLowerCase().includes(searchQuery) ||
            mission.description.toLowerCase().includes(searchQuery)
        );
    }
    
    return filtered;
}

// Render patches
function renderPatches(append = false) {
    const grid = document.getElementById('patchesGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    const filtered = getFilteredMissions();
    const startIndex = (currentPage - 1) * patchesPerPage;
    const endIndex = currentPage * patchesPerPage;
    const paginated = filtered.slice(0, endIndex);
    
    if (!append) {
        grid.innerHTML = '';
    }
    
    const newPatches = filtered.slice(startIndex, endIndex);
    
    newPatches.forEach((mission, index) => {
        const card = document.createElement('div');
        card.className = 'patch-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Immediately show CSS patch
        card.innerHTML = `
            <div class="patch-image">
                ${createCSSPatch(mission)}
                <div class="patch-overlay">
                    <button class="view-details-btn">View Details</button>
                </div>
            </div>
            <div class="patch-info">
                <h3>${mission.name}</h3>
                <p class="patch-type-badge ${mission.type}">${mission.type}</p>
                <p class="patch-date-text">${formatDate(mission.date)}</p>
            </div>
        `;
        
        setupCardClick(card, mission);
        grid.appendChild(card);
        
        // Try to load real image and replace if successful
        const img = new Image();
        img.src = mission.image;
        
        img.onload = () => {
            const patchImageDiv = card.querySelector('.patch-image');
            patchImageDiv.innerHTML = `
                <img src="${mission.image}" alt="${mission.name}">
                <div class="patch-overlay">
                    <button class="view-details-btn">View Details</button>
                </div>
            `;
        };
        
        // If image fails, CSS patch is already showing
    });
    
    // Show/hide load more button
    if (endIndex >= filtered.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
    
    // Show no results message
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="no-results">No missions found matching your criteria.</p>';
        loadMoreBtn.style.display = 'none';
    }
}

// Setup card click event
function setupCardClick(card, mission) {
    card.addEventListener('click', () => {
        showMissionDetails(mission);
    });
}

// Initialize modal
function initModal() {
    const modal = document.getElementById('missionModal');
    const closeBtn = modal.querySelector('.close-btn');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    });
}

// Show mission details in modal
function showMissionDetails(mission) {
    const modal = document.getElementById('missionModal');
    const modalBody = document.getElementById('modalBody');
    
    // Immediately show CSS patch
    modalBody.innerHTML = `
        <div class="modal-patch">
            ${createCSSPatch(mission)}
        </div>
        <div class="modal-details">
            <h2>${mission.name}</h2>
            <div class="detail-row">
                <span class="detail-label">Type:</span>
                <span class="patch-type-badge ${mission.type}">${mission.type}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span>${formatDate(mission.date)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Description:</span>
                <p>${mission.description}</p>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Try to load real image and replace if successful
    const img = new Image();
    img.src = mission.image;
    
    img.onload = () => {
        const modalPatch = modalBody.querySelector('.modal-patch');
        modalPatch.innerHTML = `<img src="${mission.image}" alt="${mission.name}">`;
    };
    
    // If image fails, CSS patch is already showing
}