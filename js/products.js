// Mobile menu toggle
document.querySelector('.mobile-menu').addEventListener('click', function () {
    document.querySelector('.nav-links').classList.toggle('active');
    this.classList.toggle('active');

    // Animate hamburger lines
    const spans = this.querySelectorAll('span');
    if (this.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// View toggle functionality
document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const view = this.getAttribute('data-view');
        const grid = document.getElementById('productsGrid');

        if (view === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
    });
});

// Filter tags functionality
document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', function () {
        document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        filterProducts(filter);
    });
});

// Search functionality
document.querySelector('.search-input').addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    searchProducts(searchTerm);
});

// Category and sort filters
document.getElementById('categoryFilter').addEventListener('change', function () {
    const category = this.value;
    filterByCategory(category);
});

document.getElementById('sortFilter').addEventListener('change', function () {
    const sortBy = this.value;
    sortProducts(sortBy);
});

// Quantity update function
function updateQuantity(btn, change) {
    const input = btn.parentNode.querySelector('.qty-input');
    let currentValue = parseInt(input.value);
    let newValue = currentValue + change;

    if (newValue < 1) newValue = 1;
    if (newValue > 99) newValue = 99;

    input.value = newValue;
}

// Wishlist functionality
document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        this.classList.toggle('active');
        const icon = this.querySelector('i');

        if (this.classList.contains('active')) {
            icon.className = 'fas fa-heart';
            this.style.background = '#ef4444';
            this.style.color = 'white';
        } else {
            icon.className = 'far fa-heart';
            this.style.background = '';
            this.style.color = '';
        }
    });
});

// Add to cart functionality
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function () {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        const quantity = productCard.querySelector('.qty-input').value;

        // Add loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
        this.disabled = true;

        // Simulate adding to cart
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.style.background = '#10b981';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
                this.disabled = false;

                // Show success message
                // alert(`${quantity}x ${productName} (${productPrice} each) has been added to your cart!`);
            }, 1000);
        }, 800);
    });
});

// Filter products function
function filterProducts(filter) {
    const products = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    showLoading();

    setTimeout(() => {
        products.forEach(product => {
            const tags = product.getAttribute('data-tags');

            if (filter === 'all' || (tags && tags.includes(filter))) {
                product.style.display = 'block';
                visibleCount++;
            } else {
                product.style.display = 'none';
            }
        });

        updateProductCount(visibleCount);
        hideLoading();

        if (visibleCount === 0) {
            showEmptyState();
        } else {
            hideEmptyState();
        }
    }, 500);
}

// Search products function
function searchProducts(searchTerm) {
    const products = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    products.forEach(product => {
        const productName = product.querySelector('h3').textContent.toLowerCase();
        const productCategory = product.querySelector('.product-category').textContent.toLowerCase();
        const productDescription = product.querySelector('.product-description').textContent.toLowerCase();

        if (productName.includes(searchTerm) ||
            productCategory.includes(searchTerm) ||
            productDescription.includes(searchTerm)) {
            product.style.display = 'block';
            visibleCount++;
        } else {
            product.style.display = 'none';
        }
    });

    updateProductCount(visibleCount);

    if (visibleCount === 0) {
        showEmptyState();
    } else {
        hideEmptyState();
    }
}

// Filter by category function
function filterByCategory(category) {
    const products = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    showLoading();

    setTimeout(() => {
        products.forEach(product => {
            const productCategory = product.getAttribute('data-category');

            if (category === '' || productCategory === category) {
                product.style.display = 'block';
                visibleCount++;
            } else {
                product.style.display = 'none';
            }
        });

        updateProductCount(visibleCount);
        hideLoading();

        if (visibleCount === 0) {
            showEmptyState();
        } else {
            hideEmptyState();
        }
    }, 300);
}

// Sort products function
function sortProducts(sortBy) {
    const grid = document.getElementById('productsGrid');
    const products = Array.from(grid.querySelectorAll('.product-card'));

    showLoading();

    setTimeout(() => {
        products.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return getPrice(a) - getPrice(b);
                case 'price-high':
                    return getPrice(b) - getPrice(a);
                case 'rating':
                    return getRating(b) - getRating(a);
                case 'newest':
                    return hasTag(b, 'new') - hasTag(a, 'new');
                default:
                    return 0;
            }
        });

        // Re-append sorted products
        products.forEach(product => grid.appendChild(product));
        hideLoading();
    }, 300);
}

// Helper functions
function getPrice(product) {
    const priceText = product.querySelector('.current-price').textContent;
    return parseFloat(priceText.replace('$', ''));
}

function getRating(product) {
    const stars = product.querySelectorAll('.stars .fas.fa-star').length;
    return stars;
}

function hasTag(product, tag) {
    const tags = product.getAttribute('data-tags');
    return tags && tags.includes(tag) ? 1 : 0;
}

function updateProductCount(count) {
    document.getElementById('productsCount').textContent = count;
}

function showLoading() {
    document.querySelector('.loading-overlay').style.display = 'flex';
}

function hideLoading() {
    document.querySelector('.loading-overlay').style.display = 'none';
}

function showEmptyState() {
    document.querySelector('.empty-state').style.display = 'block';
    document.querySelector('.pagination').style.display = 'none';
}

function hideEmptyState() {
    document.querySelector('.empty-state').style.display = 'none';
    document.querySelector('.pagination').style.display = 'flex';
}

function clearFilters() {
    // Reset all filters
    document.querySelector('.search-input').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('sortFilter').value = 'featured';

    // Reset filter tags
    document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
    document.querySelector('.filter-tag[data-filter="all"]').classList.add('active');

    // Show all products
    filterProducts('all');
}

// Quick action buttons
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const action = this.getAttribute('title');
        const productName = this.closest('.product-card').querySelector('h3').textContent;

        if (action === 'Quick View') {
            alert(`Quick view for ${productName} - Feature coming soon!`);
        } else if (action === 'Compare') {
            alert(`${productName} added to comparison list!`);
        }
    });
});

// Pagination functionality
document.querySelectorAll('.pagination-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', function () {
        if (!this.textContent.includes('Previous') && !this.textContent.includes('Next') && this.textContent !== '...') {
            document.querySelectorAll('.pagination-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Simulate page loading
            showLoading();
            setTimeout(() => {
                hideLoading();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 500);
        }
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', function () {
    updateProductCount(6);
});
