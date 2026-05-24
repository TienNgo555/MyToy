document.addEventListener("DOMContentLoaded", function() {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const btnClose = document.getElementById('close-cart');
    const btnCartOpen = document.querySelector('.cart-icon');
    const addButtons = document.querySelectorAll('.product-card-btn, .add-to-cart'); 
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    
    const cartCountEl = document.getElementById('cart-count') || document.querySelector('.cart-icon span');

    let cart = JSON.parse(localStorage.getItem('myToysCart')) || [];

   
    updateCartUI();

    function saveCart() {
        localStorage.setItem('myToysCart', JSON.stringify(cart));
    }

    if (btnCartOpen) {
        btnCartOpen.addEventListener('click', (e) => {
            e.preventDefault();
            if (cartDrawer) cartDrawer.classList.add('open');
            if (cartOverlay) cartOverlay.classList.add('active');
        });
    }

    const closeCart = () => {
        if (cartDrawer) cartDrawer.classList.remove('open');
        if (cartOverlay) cartOverlay.classList.remove('active');
    };
    
    if (btnClose) btnClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    addButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            
            const productCard = e.target.closest('.product-card, .product-item');
            
            const productName = productCard.querySelector('.product-card-name, .product-name, .name-item h4').innerText;
            
            let priceNumber = 0;
            let originalPriceNumber = null;

            const salePriceEl = productCard.querySelector('.sale-price');
            const originalPriceEl = productCard.querySelector('.original-price');
            
            const normalPriceEl = productCard.querySelector('.product-card-price, .price-item h3');

            if (salePriceEl) {
                priceNumber = parseInt(salePriceEl.innerText.replace(/[^\d]/g, ''));
                if (originalPriceEl) {
                    originalPriceNumber = parseInt(originalPriceEl.innerText.replace(/[^\d]/g, ''));
                }
            } else if (normalPriceEl) {
                priceNumber = parseInt(normalPriceEl.innerText.replace(/[^\d]/g, ''));
            }

            cart.push({ 
                name: productName, 
                price: priceNumber, 
                originalPrice: originalPriceNumber 
            });
            
            saveCart();
            updateCartUI();
        });
    });

    window.removeFromCart = function(index) {
        cart.splice(index, 1); 
        
        saveCart(); 
        updateCartUI(); 
    };

    function updateCartUI() {
        if (cartCountEl) cartCountEl.innerText = cart.length;
    
        if (!cartItemsContainer) return; 
        
        cartItemsContainer.innerHTML = ''; 
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const formattedPrice = item.price.toLocaleString('vi-VN') + 'đ';
            
            let priceHTML = `<div class="cart-item-price">${formattedPrice}</div>`;
            
            if (item.originalPrice) {
                const formattedOriginal = item.originalPrice.toLocaleString('vi-VN') + 'đ';
                priceHTML = `
                    <div class="cart-item-price">
                        <span style="text-decoration: line-through; color: #999; font-size: 0.85em; margin-right: 8px;">${formattedOriginal}</span>
                        <span style="color: rgb(168, 15, 38); font-weight: bold;">${formattedPrice}</span>
                    </div>
                `;
            }

            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            
            itemDiv.setAttribute('onclick', `removeFromCart(${index})`);
            itemDiv.setAttribute('title', 'Click để xóa khỏi giỏ hàng');
            itemDiv.style.cursor = 'pointer'; 
            
            itemDiv.innerHTML = `
                <div class="cart-item-info">
                    <h4 style="margin: 0; font-size: 15px;">${item.name}</h4>
                </div>
                ${priceHTML}
            `;
            cartItemsContainer.appendChild(itemDiv);
        });

        if (totalPriceEl) totalPriceEl.innerText = total.toLocaleString('vi-VN') + 'đ';
    }

    window.addEventListener('storage', function(e) {
        if (e.key === 'myToysCart') {
            cart = JSON.parse(e.newValue) || [];
            updateCartUI();
        }
    });
});