document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add to Cart Interaction
    const addToCartButtons = document.querySelectorAll('.add-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.innerText;

            // Animation/Feedback
            this.innerText = 'Added!';
            this.style.backgroundColor = '#00e5ff';
            this.style.color = '#000';
            this.style.borderColor = '#00e5ff';

            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = 'transparent';
                this.style.color = '#fff';
                this.style.borderColor = '#fff';
            }, 2000);

            // In a real app, this would add the item to a cart state/localstorage
            console.log('Item added to cart');
        });
    });

    // Form Submission Handler
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting Indian Otaku Wear! We will get back to you soon.');
            this.reset();
        });
    }
});
