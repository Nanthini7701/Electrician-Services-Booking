document.addEventListener('DOMContentLoaded', () => {
    // 1. Modal Elements
    const otpModalOverlay = document.getElementById('otpModalOverlay');
    const openOtpModalLogin = document.getElementById('openOtpModalLogin');
    const openOtpModalVerify = document.getElementById('openOtpModalVerify');
    const closeOtpModal = document.getElementById('closeOtpModal');
    const otpInputs = document.querySelectorAll('.otp-input');
    
    // 2. Form Elements
    const signInForm = document.querySelector('.signin-form');

    // --- Modal Logic ---

    // Function to open the modal
    function openOtpModal() {
        otpModalOverlay.style.display = 'flex';
        // Focus on the first input
        if (otpInputs.length > 0) {
            otpInputs[0].focus();
        }
    }

    // Function to close the modal
    function closeOtpModalHandler() {
        otpModalOverlay.style.display = 'none';
        // Clear inputs on close
        otpInputs.forEach(input => input.value = '');
    }

    // Event listeners to open the modal
    if (openOtpModalLogin) {
        openOtpModalLogin.addEventListener('click', openOtpModal);
    }
    if (openOtpModalVerify) {
        openOtpModalVerify.addEventListener('click', openOtpModal);
    }

    // Event listener to close the modal
    if (closeOtpModal) {
        closeOtpModal.addEventListener('click', closeOtpModalHandler);
    }

    // --- OTP Input Auto-Tab Logic ---
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            // Move to the next field if a digit is entered
            if (e.data && e.data.match(/[0-9]/) && input.value.length === 1) {
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            }
        });
        
        input.addEventListener('keydown', (e) => {
            // Move to the previous field on Backspace if current field is empty
            if (e.key === 'Backspace' && input.value.length === 0) {
                if (index > 0) {
                    otpInputs[index - 1].focus();
                }
            }
        });
    });

    // --- Navigation Logic ---
    
    // Handle the "Sign in" button to navigate to index.html
    if (signInForm) {
        signInForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission
            // Perform basic form validation if needed before navigation
            
            // Navigate to index.html
            window.location.href = 'index.html'; 
        });
    }

    // Handle "Submit" button in OTP modal (Placeholder for actual API call)
    const submitOtpBtn = document.querySelector('.submit-otp-btn');
    if (submitOtpBtn) {
        submitOtpBtn.addEventListener('click', () => {
            // Example: Collect OTP for demonstration
            const otpCode = Array.from(otpInputs).map(input => input.value).join('');
            console.log('Submitted OTP:', otpCode);
            
            // In a real application, you'd send the OTP to the server here.
            // For this layout request, we'll just close the modal.
            closeOtpModalHandler();

            // After successful OTP validation, you would typically navigate to index.html
            // window.location.href = 'index.html';
        });
    }
});