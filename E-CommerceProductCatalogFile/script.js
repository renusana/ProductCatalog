let products = [];
let filteredProducts = [];

// Fetch product data from JSON
fetch('products.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        filteredProducts = [...products];
        displayProducts(filteredProducts);
    });

// Display Products
function displayProducts(list) {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';

    list.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>₹ ${product.price}</p>
    `;

        // Open modal on click
        card.addEventListener('click', () => showProductDetails(product));
        productList.appendChild(card);
    });
}

// Filter by price
document.getElementById('priceFilter').addEventListener('change', function () {
    const value = this.value;
    if (value === '500') {
        filteredProducts = products.filter(p => p.price < 500);
    } else {
        filteredProducts = [...products];
    }
    displayProducts(filteredProducts);
});

// Sort by price
document.getElementById('sortPrice').addEventListener('change', function () {
    const value = this.value;
    if (value === 'lowToHigh') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (value === 'highToLow') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else {
        filteredProducts = [...products];
    }
    displayProducts(filteredProducts);
});

// Show product details in modal
function showProductDetails(product) {
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalCategory').textContent = `Category: ${product.category}`;
    document.getElementById('modalPrice').textContent = `Price: $${product.price}`;
    document.getElementById('modalDescription').textContent = product.description;

    document.getElementById('productModal').style.display = 'block';
}

// Close modal
document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('productModal').style.display = 'none';
});

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};
