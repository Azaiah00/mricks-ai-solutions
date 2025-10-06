/* =================================================================
   MRicks AI Solutions - JavaScript Functionality
   Handles mobile menu, image slider, and data visualizations
   ================================================================= */

// Wait for DOM to be fully loaded before initializing
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== Mobile Menu Toggle Functionality ==========
    initializeMobileMenu();
    
    // ========== Interactive Image Slider ==========
    initializeImageSlider();
    
    // ========== Chart.js Data Visualizations ==========
    initializeCharts();
});

/* ========== Mobile Menu Toggle ==========
 * Handles opening and closing of mobile navigation menu
 */
function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    // Check if elements exist before adding event listener
    if (!mobileMenuButton || !mobileMenu) {
        console.warn('Mobile menu elements not found');
        return;
    }
    
    // Toggle menu visibility when button is clicked
    mobileMenuButton.addEventListener('click', function() {
        const isHidden = mobileMenu.classList.contains('hidden');
        
        if (isHidden) {
            // Show menu
            mobileMenu.classList.remove('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'true');
        } else {
            // Hide menu
            mobileMenu.classList.add('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close mobile menu when a link is clicked
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ========== Interactive Image Slider ==========
 * Creates draggable before/after image comparison
 */
function initializeImageSlider() {
    const sliderContainer = document.querySelector('.slider-container');
    const sliderHandle = document.getElementById('slider-handle');
    const beforeImageContainer = document.getElementById('before-image-container');
    
    // Check if all required elements exist
    if (!sliderContainer || !sliderHandle || !beforeImageContainer) {
        console.warn('Slider elements not found');
        return;
    }
    
    let isDragging = false;
    
    // Start dragging when mouse button is pressed
    sliderHandle.addEventListener('mousedown', function(e) {
        isDragging = true;
        e.preventDefault(); // Prevent text selection while dragging
    });
    
    // Start dragging on touch devices
    sliderHandle.addEventListener('touchstart', function(e) {
        isDragging = true;
    });
    
    // Update slider position while dragging with mouse
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        updateSliderPosition(e.clientX);
    });
    
    // Update slider position while dragging on touch devices
    document.addEventListener('touchmove', function(e) {
        if (!isDragging) return;
        const touch = e.touches[0];
        updateSliderPosition(touch.clientX);
    });
    
    // Stop dragging when mouse button is released
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
    
    // Stop dragging when touch ends
    document.addEventListener('touchend', function() {
        isDragging = false;
    });
    
    // Allow clicking anywhere on container to move slider
    sliderContainer.addEventListener('click', function(e) {
        updateSliderPosition(e.clientX);
    });
    
    /**
     * Updates the slider position based on mouse/touch X coordinate
     * @param {number} clientX - The X coordinate from mouse or touch event
     */
    function updateSliderPosition(clientX) {
        // Get container dimensions and position
        const containerRect = sliderContainer.getBoundingClientRect();
        
        // Calculate position relative to container (0 to container width)
        let position = clientX - containerRect.left;
        
        // Constrain position within container bounds
        position = Math.max(0, Math.min(position, containerRect.width));
        
        // Calculate percentage position (0% to 100%)
        const percentage = (position / containerRect.width) * 100;
        
        // Update before image container width
        beforeImageContainer.style.width = percentage + '%';
        
        // Update handle position
        sliderHandle.style.left = percentage + '%';
    }
}

/* ========== Chart.js Initializations ==========
 * Creates visual data representations for statistics
 */
function initializeCharts() {
    // Check if Chart.js library is loaded
    if (typeof Chart === 'undefined') {
        console.error('Chart.js library not loaded');
        return;
    }
    
    // Configure default Chart.js settings for all charts
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#1a1a1a';
    
    // Initialize all three charts
    createSalesChart();
    createInquiriesChart();
    createTrustChart();
}

/* ========== Sales Speed Chart ==========
 * Comparison bar chart showing faster sales with AI
 */
function createSalesChart() {
    const canvas = document.getElementById('salesChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Standard Photos', 'AI-Enhanced'],
            datasets: [{
                label: 'Days to Sale',
                data: [45, 29], // 35% faster: 45 vs 29 days
                backgroundColor: [
                    'rgba(128, 128, 128, 0.8)', // Gray for standard
                    'rgba(65, 105, 225, 0.8)'   // Royal blue for AI-enhanced
                ],
                borderColor: [
                    'rgba(128, 128, 128, 1)',
                    'rgba(65, 105, 225, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false // Hide legend for cleaner look
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' days';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Days'
                    },
                    ticks: {
                        precision: 0 // Show whole numbers only
                    }
                }
            }
        }
    });
}

/* ========== Customer Inquiries Chart ==========
 * Bar chart showing increase in customer engagement
 */
function createInquiriesChart() {
    const canvas = document.getElementById('inquiriesChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Standard Photos', 'AI-Enhanced'],
            datasets: [{
                label: 'Inquiries per Vehicle',
                data: [18, 34], // 89% more inquiries
                backgroundColor: [
                    'rgba(128, 128, 128, 0.8)',
                    'rgba(65, 105, 225, 0.8)'
                ],
                borderColor: [
                    'rgba(128, 128, 128, 1)',
                    'rgba(65, 105, 225, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + ' inquiries';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Inquiries'
                    },
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

/* ========== Customer Trust Chart ==========
 * Doughnut chart showing high customer trust percentage
 */
function createTrustChart() {
    const canvas = document.getElementById('trustChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Trust High-Quality Photos', 'Neutral/Other'],
            datasets: [{
                data: [94, 6], // 94% trust high-quality photos
                backgroundColor: [
                    'rgba(65, 105, 225, 0.8)', // Royal blue for positive
                    'rgba(200, 200, 200, 0.5)'  // Light gray for remainder
                ],
                borderColor: [
                    'rgba(65, 105, 225, 1)',
                    'rgba(200, 200, 200, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.parsed + '% of customers';
                        }
                    }
                }
            }
        }
    });
}

/* ========== Smooth Scroll Enhancement ==========
 * Additional smooth scrolling with offset for fixed header
 * (Note: Basic smooth scrolling is handled by Tailwind's scroll-smooth class)
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just '#' (no target)
        if (href === '#') return;
        
        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            e.preventDefault();
            
            // Get header height for offset calculation
            const header = document.querySelector('header');
            const headerHeight = header ? header.offsetHeight : 0;
            
            // Calculate position with offset for sticky header
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            // Smooth scroll to target
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
