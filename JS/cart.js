document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------
    // A. Cart Sidebar Functionality
    // -------------------------------------------------------------------
    const cartSidebar = document.getElementById('cartSidebar');
    const cartToggleLink = document.querySelector('nav.menu-links a[href="#cartSidebar"]');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const overlay = document.getElementById('overlay');

    function openCart() {
        cartSidebar.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent scrolling the main page
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // 1. Open Cart when Nav Link is clicked
    if (cartToggleLink) {
        cartToggleLink.addEventListener('click', (e) => {
            // Prevent default anchor link jump (which would append #cartSidebar to URL)
            e.preventDefault(); 
            openCart();
        });
    }

    // 2. Close Cart when 'X' button is clicked
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', closeCart);
    }

    // 3. Close Cart when overlay is clicked
    if (overlay) {
        overlay.addEventListener('click', closeCart);
    }

    // -------------------------------------------------------------------
    // B. Mobile Menu Toggle Functionality (for the hamburger icon)
    // -------------------------------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const menuLinks = document.getElementById('menuLinks');

    if (menuToggle && menuLinks) {
        menuToggle.addEventListener('click', () => {
            menuLinks.classList.toggle('active');
        });
    }

    // You would include your other JavaScript functions (like cart item updates) here.

});