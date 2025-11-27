document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
    // Follow instructions in INSTAGRAM_SETUP.md to get this token
    const INSTAGRAM_ACCESS_TOKEN = "";
    const INSTAGRAM_USER_ID = "me"; // 'me' usually works with the token
    const WHATSAPP_NUMBER = "919773191667";

    // --- State ---
    const cart = [];

    // --- Elements ---
    const cartBtn = document.getElementById('cart-btn');
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeModal = document.querySelector('.close-modal');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const productGrid = document.querySelector('.product-grid');

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Add to Cart Logic (Event Delegation) ---
    // We use delegation because products might be added dynamically from Instagram
    document.body.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-cart')) {
            const button = e.target;
            const card = button.closest('.product-card');

            // Extract data
            const name = card.querySelector('h3').innerText;
            const priceText = card.querySelector('.price').innerText;
            const price = parseInt(priceText.replace(/[^0-9]/g, ''));

            // Add to cart state
            cart.push({ name, price });
            updateCartUI();

            // Animation/Feedback
            const originalText = button.innerText;
            button.innerText = 'Added!';
            button.style.backgroundColor = '#00e5ff';
            button.style.color = '#000';
            button.style.borderColor = '#00e5ff';

            setTimeout(() => {
                button.innerText = originalText;
                button.style.backgroundColor = 'transparent';
                button.style.color = '#fff';
                button.style.borderColor = '#fff';
            }, 2000);
        }
    });

    // --- Cart & Modal Logic ---
    function updateCartUI() {
        if(cartCount) cartCount.innerText = cart.length;
    }

    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach((item) => {
                total += item.price;
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <span>${item.name}</span>
                    <span>₹${item.price}</span>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }
        cartTotalPrice.innerText = '₹' + total;
        return total;
    }

    function openModal() {
        renderCartItems();
        cartModal.style.display = 'block';
    }

    function closeModalFunc() {
        cartModal.style.display = 'none';
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    window.addEventListener('click', (e) => {
        if (e.target == cartModal) {
            closeModalFunc();
        }
    });

    // --- Checkout / WhatsApp Logic ---
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            let total = 0;
            let message = "Hello Indian Otaku Wear! I would like to place an order:%0A%0A";

            cart.forEach(item => {
                message += `- ${item.name} (₹${item.price})%0A`;
                total += item.price;
            });

            message += `%0ATotal Amount: ₹${total}%0A%0APlease confirm my order. I will pay via the QR code.`;

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
            window.open(url, '_blank');
        });
    }

    // --- Contact Form ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting Indian Otaku Wear! We will get back to you soon.');
            this.reset();
        });
    }

    // --- Instagram Integration ---
    async function fetchInstagramProducts() {
        if (!INSTAGRAM_ACCESS_TOKEN) {
            console.log("Instagram Token not set. Showing static products.");
            return;
        }

        const url = `https://graph.instagram.com/${INSTAGRAM_USER_ID}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&access_token=${INSTAGRAM_ACCESS_TOKEN}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                console.error("Instagram API Error:", data.error);
                return;
            }

            if (data.data && data.data.length > 0) {
                // Clear static placeholders if we have real data?
                // Or append? Let's append or replace. Let's replace for "automation" feel.
                // But only if we find valid products.

                const validProducts = [];

                data.data.forEach(post => {
                    // Check if caption contains price
                    // Regex looks for "Price: 500" or "Price : 500" or "₹500"
                    const caption = post.caption || "";
                    const priceMatch = caption.match(/Price\s*:\s*(\d+)/i) || caption.match(/₹\s*(\d+)/);

                    if (priceMatch) {
                        const price = priceMatch[1];
                        // Use the first line of caption as title, or a default
                        const lines = caption.split('\n');
                        let title = lines[0];
                        if (title.toLowerCase().includes('price')) title = "Cool Otaku Merch";
                        if (title.length > 30) title = title.substring(0, 30) + "...";

                        const imageUrl = post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url;

                        validProducts.push({
                            id: post.id,
                            title: title,
                            price: price,
                            image: imageUrl,
                            link: post.permalink
                        });
                    }
                });

                if (validProducts.length > 0) {
                    productGrid.innerHTML = ''; // Clear placeholders
                    validProducts.forEach(prod => {
                        const productCard = document.createElement('div');
                        productCard.classList.add('product-card');
                        productCard.innerHTML = `
                            <div class="product-image" style="background-image: url('${prod.image}');"></div>
                            <h3>${prod.title}</h3>
                            <p>Imported from Instagram</p>
                            <span class="price">₹${prod.price}</span>
                            <button class="add-cart">Add to Cart</button>
                        `;
                        productGrid.appendChild(productCard);
                    });
                }
            }
        } catch (error) {
            console.error("Failed to fetch Instagram posts:", error);
        }
    }

    fetchInstagramProducts();
});
