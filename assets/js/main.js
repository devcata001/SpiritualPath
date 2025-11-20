// SpiritualPath - Ogbomoso Faith Community Platform
// Main JavaScript file

const DATA_URL = 'data/ogbomoso.json';
let appData = null;

// Contact information for quick actions
const CONTACTS = {
    prayer: {
        whatsapp: '+2348012345678',
        message: 'Hello, I would like to join the prayer room and pray together with the community.'
    },
    mentor: {
        whatsapp: '+2348098765432',
        email: 'mentors@spiritualpath.org',
        message: 'Hello Pastor James, I would like to schedule a mentorship session to discuss my spiritual growth.'
    },
    growth: {
        phone: '+2348087654321',
        whatsapp: '+2348087654321',
        message: 'Hello, I am interested in exploring the spiritual growth paths available.'
    }
};

// Initialize the application
async function init() {
    await loadData();
    setupEventListeners();
    updateGreeting();
    updateCurrentDate();
    renderDynamicContent();
}

// Load data from JSON file
async function loadData() {
    try {
        const response = await fetch(DATA_URL);
        appData = await response.json();
        console.log('Data loaded successfully:', appData);
    } catch (error) {
        console.error('Failed to load data:', error);
        appData = getFallbackData();
    }
}

// Setup all event listeners
function setupEventListeners() {
    // Mobile navbar - close menu after clicking a link
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // Handle dropdown behavior for mobile (desktop uses pure CSS hover)
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        const dropdownMenu = toggle.nextElementSibling;

        // Mobile only: toggle on click
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth < 992) {
                e.preventDefault();
                e.stopPropagation();
                if (dropdownMenu) {
                    dropdownMenu.classList.toggle('show');
                }
            }
            // Desktop: CSS handles hover, no JS needed
        });
    });

    // Quick Action Cards
    document.querySelectorAll('.quick-action-card').forEach(card => {
        card.addEventListener('click', () => {
            const action = card.dataset.action;
            handleQuickAction(action);
        });
    });

    // Devotional Actions
    const startBtn = document.getElementById('startDevotional');
    const saveBtn = document.getElementById('saveForLater');

    if (startBtn) {
        startBtn.addEventListener('click', startDevotional);
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', saveDevotional);
    }

    // Continue Lesson
    const continueBtn = document.getElementById('continueLesson');
    if (continueBtn) {
        continueBtn.addEventListener('click', continueLesson);
    }

    // Add Prayer Request
    const addRequestBtn = document.getElementById('addRequest');
    if (addRequestBtn) {
        addRequestBtn.addEventListener('click', showAddRequestModal);
    }

    // Session Join Links
    document.querySelectorAll('.session-join').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            handleSessionJoin(e.target.closest('.session-item'));
        });
    });

    // User Avatar Click
    const avatar = document.getElementById('userAvatar');
    if (avatar) {
        avatar.addEventListener('click', showUserMenu);
    }
}

// Handle Quick Actions
function handleQuickAction(action) {
    const contact = CONTACTS[action];
    if (!contact) return;

    const modal = new bootstrap.Modal(document.getElementById('actionModal'));
    const modalTitle = document.querySelector('#actionModal .modal-title');
    const modalBody = document.getElementById('actionModalBody');

    let title = '';
    let content = '';

    switch (action) {
        case 'prayer':
            title = 'Join Prayer Room';
            content = `
                <p class="mb-3">Connect with 23 people currently praying in our Ogbomoso faith community.</p>
                <div class="d-grid gap-2">
                    <a href="https://wa.me/${contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(contact.message)}" 
                       class="btn btn-success btn-lg" target="_blank">
                        <i class="fab fa-whatsapp me-2"></i>Join via WhatsApp
                    </a>
                    <a href="tel:${contact.whatsapp}" class="btn btn-outline-primary">
                        <i class="fas fa-phone me-2"></i>Call Prayer Line
                    </a>
                </div>
            `;
            break;

        case 'mentor':
            title = 'Connect with Mentor';
            content = `
                <p class="mb-3">Schedule a session with Pastor James or reach out via:</p>
                <div class="d-grid gap-2">
                    <a href="https://wa.me/${contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(contact.message)}" 
                       class="btn btn-primary btn-lg" target="_blank">
                        <i class="fab fa-whatsapp me-2"></i>Message on WhatsApp
                    </a>
                    <a href="mailto:${contact.email}?subject=Mentorship Session Request&body=${encodeURIComponent(contact.message)}" 
                       class="btn btn-outline-primary">
                        <i class="fas fa-envelope me-2"></i>Send Email
                    </a>
                    <a href="tel:${contact.whatsapp}" class="btn btn-outline-secondary">
                        <i class="fas fa-phone me-2"></i>Call Direct
                    </a>
                </div>
            `;
            break;

        case 'growth':
            title = 'Browse Growth Paths';
            content = `
                <p class="mb-3">Explore spiritual growth paths designed for the Ogbomoso community:</p>
                <div class="list-group mb-3">
                    <a href="#" class="list-group-item list-group-item-action">
                        <div class="d-flex align-items-center gap-2">
                            <i class="fas fa-heart text-success"></i>
                            <div>
                                <strong>Building a Prayer Life</strong>
                                <div class="small text-muted">8 lessons • 38% complete</div>
                            </div>
                        </div>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action">
                        <div class="d-flex align-items-center gap-2">
                            <i class="fas fa-book text-primary"></i>
                            <div>
                                <strong>Understanding Scripture</strong>
                                <div class="small text-muted">10 lessons • Not started</div>
                            </div>
                        </div>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action">
                        <div class="d-flex align-items-center gap-2">
                            <i class="fas fa-users text-warning"></i>
                            <div>
                                <strong>Community & Fellowship</strong>
                                <div class="small text-muted">6 lessons • Not started</div>
                            </div>
                        </div>
                    </a>
                </div>
                <a href="https://wa.me/${contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(contact.message)}" 
                   class="btn btn-success w-100" target="_blank">
                    <i class="fab fa-whatsapp me-2"></i>Get Guidance on WhatsApp
                </a>
            `;
            break;
    }

    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.show();
}

// Update greeting based on time of day
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById('greetingTitle');

    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) {
        greeting = 'Good afternoon';
    } else if (hour >= 17) {
        greeting = 'Good evening';
    }

    if (greetingEl) {
        greetingEl.textContent = `${greeting}, Sarah`;
    }
}

// Update current date
function updateCurrentDate() {
    const dateEl = document.getElementById('currentDate');
    if (dateEl) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString('en-US', options);
    }
}

// Render dynamic content from data
function renderDynamicContent() {
    if (!appData) return;

    // Update streak and paths
    if (appData.user) {
        const streakEl = document.getElementById('streakDays');
        const pathsEl = document.getElementById('pathsCompleted');

        if (streakEl) streakEl.textContent = `${appData.user.streak} day streak`;
        if (pathsEl) pathsEl.textContent = `${appData.user.pathsCompleted} paths completed`;
    }

    // Update devotional
    if (appData.todaysDevotional) {
        const dev = appData.todaysDevotional;
        const card = document.getElementById('devotionalCard');

        if (card) {
            card.querySelector('.devotional-title').textContent = dev.title;
            card.querySelector('.devotional-verse').textContent = dev.verse;
            card.querySelector('.devotional-content').textContent = dev.content;
        }
    }

    // Update growth path progress
    if (appData.currentPath) {
        const path = appData.currentPath;
        const progressEl = document.getElementById('pathProgress');
        const progressBar = document.querySelector('.spiritual-progress .progress-bar');

        if (progressEl) {
            progressEl.textContent = `${path.completed} of ${path.total} lessons completed`;
        }

        if (progressBar) {
            const percentage = Math.round((path.completed / path.total) * 100);
            progressBar.style.width = `${percentage}%`;
            progressBar.textContent = `${percentage}%`;
            progressBar.setAttribute('aria-valuenow', percentage);
        }
    }

    // Render community activity
    if (appData.communityActivity) {
        renderCommunityActivity(appData.communityActivity);
    }

    // Render prayer requests
    if (appData.prayerRequests) {
        renderPrayerRequests(appData.prayerRequests);
    }
}

// Render community activity
function renderCommunityActivity(activities) {
    const container = document.getElementById('activityList');
    if (!container) return;

    container.innerHTML = activities.slice(0, 3).map(activity => `
        <div class="activity-item animate__animated animate__fadeIn">
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(activity.user)}&background=${activity.color || '10B981'}&color=fff" 
                 class="activity-avatar" alt="${activity.user}">
            <div class="activity-content">
                <p class="activity-text">
                    <strong>${activity.user}</strong> ${activity.action} 
                    <span class="activity-link">${activity.target}</span>
                </p>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// Render prayer requests
function renderPrayerRequests(requests) {
    const container = document.getElementById('requestList');
    if (!container) return;

    container.innerHTML = requests.slice(0, 2).map(request => `
        <div class="request-item animate__animated animate__fadeIn">
            <p class="request-text">${request.text}</p>
            <div class="request-meta">
                <span class="request-author">${request.anonymous ? 'Anonymous' : request.author}</span>
                <span class="request-time">${request.time}</span>
                <div class="request-support">
                    <i class="fas fa-hands-praying text-primary"></i>
                    <span>Pray (${request.prayCount})</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Devotional actions
function startDevotional() {
    alert('Starting devotional experience... (This would navigate to the full devotional page)');
    // In a real app, this would navigate to a full devotional reading page
}

function saveDevotional() {
    alert('Devotional saved to your library!');
    const btn = document.getElementById('saveForLater');
    if (btn) {
        btn.innerHTML = '<i class="fas fa-check me-2"></i>Saved';
        btn.classList.remove('btn-outline-secondary');
        btn.classList.add('btn-success');
    }
}

// Continue lesson
function continueLesson() {
    alert('Continuing to: Types of Prayer... (This would navigate to the lesson page)');
    // In a real app, this would navigate to the next lesson
}

// Show add prayer request modal
function showAddRequestModal() {
    const whatsapp = '+2348012345678';
    const message = 'I would like to submit a prayer request to the Ogbomoso faith community.';
    window.open(`https://wa.me/${whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
}

// Handle session join
function handleSessionJoin(sessionItem) {
    const title = sessionItem.querySelector('.session-title').textContent;
    const whatsapp = '+2348098765432';
    const message = `Hello, I would like to join the ${title} session.`;
    window.open(`https://wa.me/${whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
}

// Show user menu
function showUserMenu() {
    alert('User menu (Profile, Settings, Sign Out)');
    // In a real app, this would show a dropdown menu
}

// Fallback data if JSON fails to load
function getFallbackData() {
    return {
        user: {
            name: 'Sarah',
            streak: 12,
            pathsCompleted: 3
        },
        todaysDevotional: {
            title: "Finding Peace in God's Presence",
            verse: '"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth." - Psalm 46:10',
            content: "In our busy world in Ogbomoso, taking time to be still before God allows us to remember His sovereignty and find the peace that surpasses all understanding..."
        },
        currentPath: {
            title: "Building a Prayer Life",
            completed: 3,
            total: 8
        },
        communityActivity: [
            {
                user: "Michael A",
                action: "shared a prayer request in",
                target: "Prayer Circle",
                time: "2 minutes ago",
                color: "10B981"
            },
            {
                user: "Emma B",
                action: "completed the",
                target: "Faith Basics",
                time: "1 hour ago",
                color: "F59E0B"
            },
            {
                user: "David O",
                action: "started a new discussion in",
                target: "Bible Study",
                time: "3 hours ago",
                color: "3B82F6"
            }
        ],
        prayerRequests: [
            {
                text: "Please pray for healing for my grandmother who is in the hospital.",
                anonymous: true,
                time: "2 hours ago",
                prayCount: 12
            },
            {
                text: "Seeking wisdom for an important life decision.",
                anonymous: true,
                time: "5 hours ago",
                prayCount: 8
            }
        ]
    };
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
