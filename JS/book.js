document.addEventListener('DOMContentLoaded', () => {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const addServiceBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartItemName = cartSidebar.querySelector('.cart-item-name');
    const itemQuantitySpan = cartSidebar.querySelector('.item-quantity');
    const minusBtn = cartSidebar.querySelector('.quantity-btn.minus-btn');
    const plusBtn = cartSidebar.querySelector('.quantity-btn.plus-btn');
    const currentTotalAmountSpan = cartSidebar.querySelector('.current-total-amount');
    const amountToSaveSpan = cartSidebar.querySelector('.amount-to-save');
    const cartVisitFeeBanner = cartSidebar.querySelector('.cart-visit-fee-banner');
    const overlay = document.getElementById('overlay');

    let cart = {
        serviceId: null,
        name: '',
        price: 0,
        quantity: 0
    };

    const VISITATION_FEE_THRESHOLD = 200; // Example threshold
    const VISITATION_FEE_AMOUNT = 50; // Example fee amount if below threshold

    function updateCartDisplay() {
        if (cart.quantity === 0) {
            cartSidebar.classList.remove('open');
            overlay.classList.remove('open');
            // Reset cart data when empty
            cart = { serviceId: null, name: '', price: 0, quantity: 0 };
            return;
        }

        cartItemName.textContent = cart.name;
        itemQuantitySpan.textContent = cart.quantity;
        
        const totalAmount = cart.price * cart.quantity;
        currentTotalAmountSpan.textContent = totalAmount;

        // Update visitation fee banner
        if (totalAmount < VISITATION_FEE_THRESHOLD) {
            cartVisitFeeBanner.style.display = 'block';
            const remainingToSave = VISITATION_FEE_THRESHOLD - totalAmount;
            amountToSaveSpan.textContent = remainingToSave;
        } else {
            cartVisitFeeBanner.style.display = 'none';
        }

        cartSidebar.classList.add('open');
        overlay.classList.add('open');
    }

    function addServiceToCart(serviceId, name, price) {
        // If it's a new item or different item, reset quantity
        if (cart.serviceId !== serviceId) {
            cart.serviceId = serviceId;
            cart.name = name;
            cart.price = price;
            cart.quantity = 1; // Start with 1 when adding a new item
        } else {
            // If it's the same item, just increment quantity
            cart.quantity++;
        }
        updateCartDisplay();
    }

    addServiceBtns.forEach(button => {
        button.addEventListener('click', (event) => {
            const serviceCard = event.target.closest('.service-card');
            const serviceId = serviceCard.dataset.serviceId;
            const serviceName = serviceCard.dataset.serviceName;
            const servicePrice = parseFloat(serviceCard.dataset.servicePrice);
            
            addServiceToCart(serviceId, serviceName, servicePrice);
        });
    });

    cartCloseBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('open');
    });

    overlay.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('open');
    });

    minusBtn.addEventListener('click', () => {
        if (cart.quantity > 1) {
            cart.quantity--;
            updateCartDisplay();
        } else if (cart.quantity === 1) {
            cart.quantity = 0; // Remove item from cart if quantity goes to 0
            updateCartDisplay();
        }
    });

    plusBtn.addEventListener('click', () => {
        if (cart.quantity > 0) { // Only increment if an item is already in cart
            cart.quantity++;
            updateCartDisplay();
        }
    });

    // Initial check for cart state (e.g., if loaded from session storage)
    // For this example, we start with an empty cart.
    updateCartDisplay();
});