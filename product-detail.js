// Product Detail Page JavaScript

// Sample Product Data (in a real app, this would come from an API)
const productData = {
    id: 1,
    name: "Premium Cotton Tee",
    category: "T-Shirts",
    price: 89,
    originalPrice: 120,
    discount: 25,
    rating: 4.8,
    reviews: 127,
    description: "Experience unparalleled comfort with our Premium Cotton Tee. Crafted from 100% organic cotton, this essential piece combines luxury with everyday wearability. The perfect blend of style and substance.",
    images: [
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=1000&fit=crop",
        "https://images.unsplash.com/photo-1571513720942-0b5b0b5b5b5b?w=800&h=1000&fit=crop"
    ],
    colors: [
        { name: "Black", value: "black", hex: "#000000" },
        { name: "White", value: "white", hex: "#ffffff" },
        { name: "Navy", value: "navy", hex: "#001f3f" },
        { name: "Gray", value: "gray", hex: "#666666" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
    features: [
        "100% organic cotton construction",
        "Pre-shrunk for consistent fit",
        "Reinforced seams for longevity",
        "Tagless design for comfort",
        "Machine washable"
    ],
    specifications: {
        material: "100% Organic Cotton",
        weight: "180 GSM",
        origin: "Made in Italy",
        care: "Machine wash cold, tumble dry low",
        fit: "Regular fit"
    }
};

// Global Variables
let selectedColor = productData.colors[0].value;
let selectedSize = "M";
let quantity = 1;
let isWishlisted = false;

// DOM Elements
const mainImage = document.getElementById('main-product-image');
const thumbnailImages = document.querySelectorAll('.thumbnail');
const colorOptions = document.querySelectorAll('.color-option');
const sizeOptions = document.querySelectorAll('.size-option');
const quantityInput = document.getElementById('quantity-input');
const decreaseQtyBtn = document.getElementById('decrease-qty');
const increaseQtyBtn = document.getElementById('increase-qty');
const addToCartBtn = document.getElementById('add-to-cart');
const wishlistBtn = document.getElementById('wishlist-btn');
const imageZoom = document.getElementById('image-zoom');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeProductImages();
    initializeColorSelection();
    initializeSizeSelection();
    initializeQuantityControls();
    initializeProductActions();
    initializeTabs();
    initializeImageZoom();
    updateProductDisplay();
});

// Image Functions
function initializeProductImages() {
    // Set main image
    if (mainImage) {
        mainImage.src = productData.images[0];
    }

    // Set thumbnail images
    thumbnailImages.forEach((thumbnail, index) => {
        if (productData.images[index]) {
            thumbnail.src = productData.images[index];
            thumbnail.dataset.image = productData.images[index];
        }
    });

    // Add click handlers for thumbnails
    thumbnailImages.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const imageSrc = this.dataset.image;
            if (mainImage && imageSrc) {
                mainImage.src = imageSrc;
                
                // Update active thumbnail
                thumbnailImages.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

function initializeImageZoom() {
    if (mainImage && imageZoom) {
        mainImage.addEventListener('click', function() {
            imageZoom.classList.add('active');
            const zoomImg = imageZoom.querySelector('img');
            if (zoomImg) {
                zoomImg.src = this.src.replace('w=800&h=1000', 'w=1600&h=2000');
            }
        });

        imageZoom.addEventListener('click', function() {
            this.classList.remove('active');
        });
    }
}

// Color Selection
function initializeColorSelection() {
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            const color = this.dataset.color;
            selectColor(color);
        });
    });
}

function selectColor(color) {
    selectedColor = color;
    
    // Update visual selection
    colorOptions.forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.color === color) {
            option.classList.add('selected');
        }
    });

    // Update product display
    updateProductDisplay();
}

// Size Selection
function initializeSizeSelection() {
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const size = this.dataset.size;
            selectSize(size);
        });
    });
}

function selectSize(size) {
    selectedSize = size;
    
    // Update visual selection
    sizeOptions.forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.size === size) {
            option.classList.add('selected');
        }
    });

    // Update add to cart button state
    updateAddToCartButton();
}

// Quantity Controls
function initializeQuantityControls() {
    if (decreaseQtyBtn) {
        decreaseQtyBtn.addEventListener('click', decreaseQuantity);
    }
    if (increaseQtyBtn) {
        increaseQtyBtn.addEventListener('click', increaseQuantity);
    }
    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            const value = parseInt(this.value);
            if (value >= 1 && value <= 10) {
                quantity = value;
            } else {
                this.value = quantity;
            }
        });
    }
}

function decreaseQuantity() {
    if (quantity > 1) {
        quantity--;
        if (quantityInput) {
            quantityInput.value = quantity;
        }
    }
}

function increaseQuantity() {
    if (quantity < 10) {
        quantity++;
        if (quantityInput) {
            quantityInput.value = quantity;
        }
    }
}

// Product Actions
function initializeProductActions() {
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCart);
    }
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', toggleWishlist);
    }
}

function addToCart() {
    if (!selectedSize) {
        showNotification('Please select a size', 'warning');
        return;
    }

    const cartItem = {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        image: productData.images[0],
        size: selectedSize,
        color: selectedColor,
        quantity: quantity
    };

    if (window.Luminar) {
        window.Luminar.addToCart(cartItem);
        showNotification('Item added to cart!', 'success');
    }
}

function toggleWishlist() {
    isWishlisted = !isWishlisted;
    
    if (wishlistBtn) {
        if (isWishlisted) {
            wishlistBtn.classList.add('active');
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist';
            showNotification('Added to wishlist!', 'success');
        } else {
            wishlistBtn.classList.remove('active');
            wishlistBtn.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
            showNotification('Removed from wishlist', 'info');
        }
    }
}

// Tabs
function initializeTabs() {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // Update tab buttons
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        }
    });

    // Update tab panels
    tabPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === tabId) {
            panel.classList.add('active');
        }
    });
}

// Update Functions
function updateProductDisplay() {
    // Update product title with selected color
    const productTitle = document.querySelector('.product-title');
    if (productTitle) {
        const colorName = productData.colors.find(c => c.value === selectedColor)?.name || selectedColor;
        productTitle.textContent = `${productData.name} - ${colorName}`;
    }
}

function updateAddToCartButton() {
    if (addToCartBtn) {
        if (selectedSize) {
            addToCartBtn.disabled = false;
            addToCartBtn.textContent = 'Add to Cart';
        } else {
            addToCartBtn.disabled = true;
            addToCartBtn.textContent = 'Select Size';
        }
    }
}

// Utility Functions
function showNotification(message, type = 'info') {
    if (window.Luminar && window.Luminar.showNotification) {
        window.Luminar.showNotification(message, type);
    } else {
        // Fallback notification
        alert(message);
    }
}

// Size Guide Modal (placeholder)
function openSizeGuide() {
    showNotification('Size guide coming soon!', 'info');
}

// Initialize size guide link
document.addEventListener('DOMContentLoaded', function() {
    const sizeGuideLink = document.querySelector('.size-guide');
    if (sizeGuideLink) {
        sizeGuideLink.addEventListener('click', function(e) {
            e.preventDefault();
            openSizeGuide();
        });
    }
});

// Product Reviews (placeholder data)
const reviews = [
    {
        name: "Sarah M.",
        rating: 5,
        date: "2 days ago",
        comment: "Absolutely love this tee! The quality is outstanding and it's so comfortable. Perfect fit and the material feels luxurious."
    },
    {
        name: "Michael R.",
        rating: 5,
        date: "1 week ago",
        comment: "Great quality and perfect sizing. The cotton is soft and the construction is solid. Worth every penny!"
    },
    {
        name: "Emma L.",
        rating: 4,
        date: "2 weeks ago",
        comment: "Really nice quality tee. The fit is perfect and the material is comfortable. Would definitely recommend!"
    }
];

// Initialize reviews display
function initializeReviews() {
    const reviewsList = document.querySelector('.reviews-list');
    if (reviewsList) {
        reviewsList.innerHTML = reviews.map(review => `
            <div class="review">
                <div class="review-header">
                    <div class="reviewer-info">
                        <h4>${review.name}</h4>
                        <div class="review-rating">
                            ${generateStars(review.rating)}
                        </div>
                    </div>
                    <span class="review-date">${review.date}</span>
                </div>
                <p>${review.comment}</p>
            </div>
        `).join('');
    }
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Initialize reviews on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeReviews();
});
