// Shop Page JavaScript

// Sample Product Data
const products = [
    {
        id: 1,
        name: "Premium Cotton Tee",
        category: "t-shirts",
        price: 89,
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop",
        colors: ["black", "white", "navy", "gray"],
        sizes: ["xs", "s", "m", "l", "xl"],
        rating: 4.8,
        reviews: 127,
        description: "Experience unparalleled comfort with our Premium Cotton Tee."
    },
    {
        id: 2,
        name: "Classic Hoodie",
        category: "hoodies",
        price: 189,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=400&h=500&fit=crop",
        colors: ["black", "gray", "navy"],
        sizes: ["s", "m", "l", "xl"],
        rating: 4.9,
        reviews: 89,
        description: "The perfect blend of comfort and style in our signature hoodie."
    },
    {
        id: 3,
        name: "Luxury Sweater",
        category: "t-shirts",
        price: 249,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
        colors: ["black", "brown", "navy"],
        sizes: ["xs", "s", "m", "l"],
        rating: 4.7,
        reviews: 156,
        description: "Crafted from the finest materials for ultimate luxury."
    },
    {
        id: 4,
        name: "Essential Tank Top",
        category: "t-shirts",
        price: 69,
        image: "https://images.unsplash.com/photo-1571513720942-0b5b0b5b5b5b?w=400&h=500&fit=crop",
        colors: ["white", "black", "gray"],
        sizes: ["xs", "s", "m", "l", "xl"],
        rating: 4.6,
        reviews: 98,
        description: "A wardrobe essential that never goes out of style."
    },
    {
        id: 5,
        name: "Premium Jacket",
        category: "accessories",
        price: 299,
        image: "https://images.unsplash.com/photo-1571513720942-0b5b0b5b5b5b?w=400&h=500&fit=crop",
        colors: ["black", "brown", "navy"],
        sizes: ["s", "m", "l", "xl"],
        rating: 4.9,
        reviews: 67,
        description: "Statement piece that defines modern luxury."
    },
    {
        id: 6,
        name: "Designer Cap",
        category: "accessories",
        price: 49,
        image: "https://images.unsplash.com/photo-1571513720942-0b5b0b5b5b5b?w=400&h=500&fit=crop",
        colors: ["black", "white", "navy"],
        sizes: ["one-size"],
        rating: 4.5,
        reviews: 43,
        description: "Complete your look with our signature cap."
    }
];

// Global Variables
let filteredProducts = [...products];
let currentPage = 1;
const productsPerPage = 9;
let selectedFilters = {
    categories: ['t-shirts', 'hoodies', 'accessories'],
    sizes: [],
    colors: [],
    priceRange: 500
};

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('product-search');
const sortSelect = document.getElementById('sort-select');
const priceSlider = document.getElementById('price-slider');
const maxPriceDisplay = document.getElementById('max-price');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageNumbers = document.getElementById('page-numbers');
const clearFiltersBtn = document.querySelector('.clear-filters');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    initializeSearch();
    initializeSort();
    initializePagination();
    renderProducts();
});

// Filter Functions
function initializeFilters() {
    // Category filters
    const categoryFilters = document.querySelectorAll('input[type="checkbox"][value="t-shirts"], input[type="checkbox"][value="hoodies"], input[type="checkbox"][value="accessories"]');
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', handleCategoryFilter);
    });

    // Size filters
    const sizeFilters = document.querySelectorAll('input[type="checkbox"][value="xs"], input[type="checkbox"][value="s"], input[type="checkbox"][value="m"], input[type="checkbox"][value="l"], input[type="checkbox"][value="xl"]');
    sizeFilters.forEach(filter => {
        filter.addEventListener('change', handleSizeFilter);
    });

    // Color filters
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', handleColorFilter);
    });

    // Price range filter
    if (priceSlider) {
        priceSlider.addEventListener('input', handlePriceFilter);
    }

    // Clear filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearAllFilters);
    }
}

function handleCategoryFilter(e) {
    const category = e.target.value;
    if (e.target.checked) {
        selectedFilters.categories.push(category);
    } else {
        selectedFilters.categories = selectedFilters.categories.filter(c => c !== category);
    }
    applyFilters();
}

function handleSizeFilter(e) {
    const size = e.target.value;
    if (e.target.checked) {
        selectedFilters.sizes.push(size);
    } else {
        selectedFilters.sizes = selectedFilters.sizes.filter(s => s !== size);
    }
    applyFilters();
}

function handleColorFilter(e) {
    const color = e.target.dataset.color;
    e.target.classList.toggle('selected');
    
    if (e.target.classList.contains('selected')) {
        selectedFilters.colors.push(color);
    } else {
        selectedFilters.colors = selectedFilters.colors.filter(c => c !== color);
    }
    applyFilters();
}

function handlePriceFilter(e) {
    selectedFilters.priceRange = parseInt(e.target.value);
    if (maxPriceDisplay) {
        maxPriceDisplay.textContent = `$${selectedFilters.priceRange}`;
    }
    applyFilters();
}

function clearAllFilters() {
    // Reset category filters
    const categoryFilters = document.querySelectorAll('input[type="checkbox"][value="t-shirts"], input[type="checkbox"][value="hoodies"], input[type="checkbox"][value="accessories"]');
    categoryFilters.forEach(filter => {
        filter.checked = true;
    });

    // Reset size filters
    const sizeFilters = document.querySelectorAll('input[type="checkbox"][value="xs"], input[type="checkbox"][value="s"], input[type="checkbox"][value="m"], input[type="checkbox"][value="l"], input[type="checkbox"][value="xl"]');
    sizeFilters.forEach(filter => {
        filter.checked = false;
    });

    // Reset color filters
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.classList.remove('selected');
    });

    // Reset price filter
    if (priceSlider) {
        priceSlider.value = 500;
        maxPriceDisplay.textContent = '$500';
    }

    // Reset selected filters
    selectedFilters = {
        categories: ['t-shirts', 'hoodies', 'accessories'],
        sizes: [],
        colors: [],
        priceRange: 500
    };

    applyFilters();
}

function applyFilters() {
    filteredProducts = products.filter(product => {
        // Category filter
        if (!selectedFilters.categories.includes(product.category)) {
            return false;
        }

        // Size filter
        if (selectedFilters.sizes.length > 0) {
            const hasMatchingSize = selectedFilters.sizes.some(size => 
                product.sizes.includes(size)
            );
            if (!hasMatchingSize) {
                return false;
            }
        }

        // Color filter
        if (selectedFilters.colors.length > 0) {
            const hasMatchingColor = selectedFilters.colors.some(color => 
                product.colors.includes(color)
            );
            if (!hasMatchingColor) {
                return false;
            }
        }

        // Price filter
        if (product.price > selectedFilters.priceRange) {
            return false;
        }

        return true;
    });

    currentPage = 1;
    renderProducts();
    updatePagination();
}

// Search Function
function initializeSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    if (searchTerm === '') {
        applyFilters();
        return;
    }

    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    currentPage = 1;
    renderProducts();
    updatePagination();
}

// Sort Function
function initializeSort() {
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
}

function handleSort(e) {
    const sortBy = e.target.value;
    
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default: // featured
            filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    currentPage = 1;
    renderProducts();
    updatePagination();
}

// Pagination Functions
function initializePagination() {
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => changePage(currentPage - 1));
    }
    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => changePage(currentPage + 1));
    }
}

function changePage(page) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (page < 1 || page > totalPages) {
        return;
    }

    currentPage = page;
    renderProducts();
    updatePagination();
}

function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    // Update prev/next buttons
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
    }
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage === totalPages;
    }

    // Update page numbers
    if (pageNumbers) {
        pageNumbers.innerHTML = '';
        
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => changePage(i));
            pageNumbers.appendChild(pageBtn);
        }
    }
}

// Render Products
function renderProducts() {
    if (!productsGrid) return;

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="openProductDetail(${product.id})">Quick View</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.rating}) ${product.reviews} reviews</span>
                </div>
                <div class="product-price">$${product.price}</div>
                <div class="product-sizes">
                    ${product.sizes.map(size => `<span class="size-option">${size.toUpperCase()}</span>`).join('')}
                </div>
                <button class="add-to-cart" onclick="addProductToCart(${product.id})" data-product-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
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

// Product Actions
function addProductToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    const selectedSize = productCard?.querySelector('.size-option.selected')?.textContent?.toLowerCase() || 'm';
    const selectedColor = product.colors[0]; // Default to first color

    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        color: selectedColor,
        quantity: 1
    };

    if (window.Luminar) {
        window.Luminar.addToCart(cartItem);
    }
}

function openProductDetail(productId) {
    // In a real application, this would navigate to the product detail page
    window.location.href = `product-detail.html?id=${productId}`;
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for size selection
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('size-option')) {
            const productCard = e.target.closest('.product-card');
            const sizeOptions = productCard.querySelectorAll('.size-option');
            sizeOptions.forEach(option => option.classList.remove('selected'));
            e.target.classList.add('selected');
        }
    });
});
