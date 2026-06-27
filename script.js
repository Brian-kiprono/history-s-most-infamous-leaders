/**
 * Chronicles of Tyranny — Engine Script
 * Handles state transitions, physics-based UI overlay toggle,
 * and high-performance navigation route tracking.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- UI Elements Selectors ---
    const navTrigger = document.getElementById('nav-master-trigger');
    const navClose = document.getElementById('nav-close-trigger');
    const navOverlay = document.getElementById('global-nav-overlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuIcon = navTrigger.querySelector('i');

    // --- State Vectors ---
    let isMenuOpen = false;

    /**
     * Toggles the overlay navigation matrix layout.
     * Re-allocates focus matrices and updates state attributes.
     */
    function toggleNavigationMatrix() {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            navOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Freeze base canvas scroll
            
            // Swap icon graphics smoothly
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
            
            // Accessibility focus hook
            navClose.focus();
        } else {
            navOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore structural viewport scroll
            
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
            
            navTrigger.focus();
        }
    }

    // --- Event Mappings ---
    navTrigger.addEventListener('click', toggleNavigationMatrix);
    navClose.addEventListener('click', toggleNavigationMatrix);

    // Escape Key Intercept Routine (Close on ESC)
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen) {
            toggleNavigationMatrix();
        }
    });

    // --- Auto-Collapse Layout Routing ---
    // Closes navigation grid seamlessly after firing an internal spatial jump anchor route.
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Read target coordinate attribute
            const targetId = link.getAttribute('href');
            
            // Check if route is local to current scope
            if (targetId.startsWith('#')) {
                // Terminate matrix overlay state smoothly before the jump sequence finishes
                if (isMenuOpen) {
                    toggleNavigationMatrix();
                }
            }
        });
    });

});