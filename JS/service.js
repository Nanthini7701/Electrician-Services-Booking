document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------
    // Service Card Navigation (Applies to service-listing.html)
    // -------------------------------------------------------------------
    const arrowButtons = document.querySelectorAll('.nav-arrow-btn');

    arrowButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Get the target URL from the data-target attribute
            const targetUrl = button.getAttribute('data-target');
            
            if (targetUrl) {
                // Navigate the user to the booking page
                window.location.href = targetUrl;
            }
        });
    });

    // -------------------------------------------------------------------
    // Optional: Product Detail "Add to Cart" button (already uses inline JS)
    // The "Add to cart" button in product-detail.html uses:
    // onclick="location.href='Book.html'"
    // This achieves the same goal directly in HTML.
    // -------------------------------------------------------------------
});