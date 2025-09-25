document.addEventListener('DOMContentLoaded', () => {
    // 1. Select the elements
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const overlay = document.getElementById('overlay');

    // 2. Function to open the cart
    function openCart() {
        cartSidebar.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevents background scrolling
        
        // OPTIONAL: Update cart content here (e.g., fetch item details and update display)
        console.log("Cart opened!");
    }

    // 3. Function to close the cart
    function closeCart() {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = ''; // Restores background scrolling
        console.log("Cart closed!");
    }

    // 4. Attach event listeners
    
    // Open the cart when 'Add to cart' is clicked
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (event) => {
            event.preventDefault(); // Stop the default anchor link navigation (href="#card")
            openCart();
        });
    }

    // Close the cart when the 'X' button is clicked
    if (cartCloseBtn) {
        cartCloseBtn.addEventListener('click', closeCart);
    }
    
    // Close the cart when clicking outside (on the overlay)
    if (overlay) {
        overlay.addEventListener('click', closeCart);
    }

    // Optional: Open cart when clicking the 'Cart' link in the main navigation
    const cartNavLink = document.querySelector('.menu-links a[href="#cartSidebar"]');
    if (cartNavLink) {
        cartNavLink.addEventListener('click', (event) => {
            event.preventDefault();
            openCart();
        });
    }

});