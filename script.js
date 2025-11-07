// --- DATA ---
let cart = [], wishlist = [];

const products = {
    women: {
        Dresses: [
            { name: 'Floral Dress', price: 1499, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=783&auto=format&fit=crop' },
            { name: 'Party Dress', price: 1799, img: 'https://images.pexels.com/photos/32100328/pexels-photo-32100328.jpeg' },
            { name: 'Maxi Dress', price: 1599, img: 'https://images.pexels.com/photos/12915246/pexels-photo-12915246.jpeg' }
        ],
        Kurtis: [
            { name: 'Printed Kurti', price: 999, img: 'https://images.unsplash.com/photo-1745313452052-0e4e341f326c?q=80&w=687&auto=format&fit=crop' },
            { name: 'Cotton Kurti', price: 899, img: 'https://cdn.pixabay.com/photo/2024/07/02/07/58/dress-8866994_1280.jpg' },
            { name: 'Silk Kurti', price: 1299, img: 'https://cdn.pixabay.com/photo/2022/09/22/09/54/woman-7472039_1280.jpg' }
        ],
        Jeans: [
            { name: 'Blue Jeans', price: 1299, img: 'https://plus.unsplash.com/premium_photo-1689371953070-10782471db47?w=600&auto=format&fit=crop&q=60' },
            { name: 'Black Jeans', price: 1399, img: 'https://images.pexels.com/photos/1863860/pexels-photo-1863860.jpeg' }
        ],
        Skirts: [
            { name: 'Mini Skirt', price: 799, img: 'https://images.pexels.com/photos/29793510/pexels-photo-29793510.jpeg' },
            { name: 'Midi Skirt', price: 999, img: 'https://images.pexels.com/photos/1007018/pexels-photo-1007018.jpeg' }
        ],
        Tops: [
            { name: 'Casual Top', price: 699, img: 'https://images.pexels.com/photos/10029247/pexels-photo-10029247.jpeg' },
            { name: 'Crop Top', price: 799, img: 'https://images.pexels.com/photos/3334775/pexels-photo-3334775.jpeg' }
        ]
    },
    men: {
        Shirts: [
            { name: 'Formal Shirt', price: 899, img: 'https://media.istockphoto.com/id/623215670/photo/confidence-looks-great-on-him.jpg' },
            { name: 'Casual Shirt', price: 799, img: 'https://images.pexels.com/photos/10213901/pexels-photo-10213901.jpeg' }
        ],
        Jeans: [
            { name: 'Blue Jeans', price: 1199, img: 'https://images.pexels.com/photos/34039778/pexels-photo-34039778.jpeg' }
        ],
        Tshirts: [
            { name: 'Graphic Tee', price: 599, img: 'https://images.pexels.com/photos/12922525/pexels-photo-12922525.jpeg' }
        ],
        Jackets: [
            { name: 'Leather Jacket', price: 2199, img: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg' }
        ]
    },
    kids: {
        'Boys Clothing': [
            { name: 'Boys Shirt', price: 499, img: 'https://images.pexels.com/photos/8421909/pexels-photo-8421909.jpeg' },
            { name: 'Boys T-shirt', price: 399, img: 'https://images.pexels.com/photos/5559986/pexels-photo-5559986.jpeg' }
        ],
        'Girls Clothing': [
            { name: 'Girls Dress', price: 599, img: 'https://images.pexels.com/photos/7139805/pexels-photo-7139805.jpeg' },
            { name: 'Girls Skirt', price: 499, img: 'https://plus.unsplash.com/premium_photo-1697183203000-fda04f7ba5a8?q=80&w=687&auto=format&fit=crop' }
        ]
    },
    shoes: {
        Heels: [
            { name: 'Red Heels', price: 999, img: 'https://plus.unsplash.com/premium_photo-1673977133155-3b738590d58e?q=80&w=690&auto=format&fit=crop' },
            { name: 'Black Heels', price: 1099, img: 'https://images.unsplash.com/photo-1596702876489-9d11e5806161?q=80&w=735&auto=format&fit=crop' }
        ],
        Sneakers: [
            { name: 'White Sneakers', price: 1299, img: 'https://images.unsplash.com/photo-1597350584914-55bb62285896?q=80&w=764&auto=format&fit=crop' }
        ],
        'Mens Shoes': [
            { name: 'Formal Shoes', price: 1499, img: 'https://images.unsplash.com/photo-1668069226492-508742b03147?q=80&w=1170&auto=format&fit=crop' }
        ]
    },
    accessories: {
        Bracelets: [
            { name: 'Gold Bracelet', price: 599, img: 'https://images.unsplash.com/photo-1689397136362-dce64e557fcc?q=80&w=880&auto=format&fit=crop' }
        ],
        Necklaces: [
            { name: 'Pearl Necklace', price: 999, img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1170&auto=format&fit=crop' }
        ],
        Sunglasses: [
            { name: 'Aviator Sunglasses', price: 799, img: 'https://images.unsplash.com/photo-1567473810954-507d59716c25?q=80&w=687&auto=format&fit=crop' }
        ]
    }
};

// --- CORE FUNCTIONS ---
document.addEventListener('DOMContentLoaded', displayFeaturedProducts);

// Create a single product card
function createProductCard(p) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" onclick="showImage('${p.img}', '${p.name}')">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <div>
            <button class="btn" onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
            <button class="btn" onclick="addToWishlist('${p.name}', ${p.price})">♥</button>
        </div>
    `;
    return card;
}

// Show products for a specific subcategory
function showSubcat(category, subcat) {
    const container = document.getElementById(`${category}-products`);
    container.innerHTML = '';
    products[category][subcat].forEach(p => {
        container.appendChild(createProductCard(p));
    });
}

// Show homepage
function showHomePage() {
    document.querySelectorAll('.category-section').forEach(sec => sec.style.display = 'none');
    document.getElementById('featured').style.display = 'block';
    updateNavActive('Home');
}

// Display featured products
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    container.innerHTML = '';
    const featuredItems = [
        products.women.Dresses[0],
        products.men.Shirts[1],
        products.shoes.Sneakers[0],
        products.accessories.Sunglasses[0],
        products.women.Kurtis[0],
        products.men.Jackets[0],
        products.kids['Girls Clothing'][0],
        products.shoes.Heels[1]
    ];
    featuredItems.forEach(p => {
        container.appendChild(createProductCard(p));
    });
    showHomePage();
}

// Show full category
function showCategory(categoryName) {
    document.getElementById('featured').style.display = 'none';
    document.querySelectorAll('.category-section').forEach(sec => sec.style.display = 'none');
    document.getElementById(categoryName).style.display = 'block';
    const firstSubcat = Object.keys(products[categoryName])[0];
    showSubcat(categoryName, firstSubcat);
    updateNavActive(categoryName);
}

// --- CART & WISHLIST FUNCTIONS ---
function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    alert(`${name} added to cart`);
}

function addToWishlist(name, price) {
    if (!wishlist.some(item => item.name === name)) {
        wishlist.push({ name, price });
        updateWishlist();
        alert(`${name} added to wishlist`);
    } else {
        alert(`${name} is already in your wishlist`);
    }
}

function updateCart() {
    const ul = document.getElementById('cartItems');
    ul.innerHTML = '';
    let total = 0;
    cart.forEach(c => {
        const li = document.createElement('li');
        li.textContent = `${c.name} - ₹${c.price}`;
        ul.appendChild(li);
        total += c.price;
    });
    document.getElementById('cartTotal').textContent = `Total: ₹${total}`;
}

function updateWishlist() {
    const ul = document.getElementById('wishlistItems');
    ul.innerHTML = '';
    wishlist.forEach((w, index) => {
        const li = document.createElement('li');
        li.textContent = `${w.name} - ₹${w.price}`;
        const btn = document.createElement('button');
        btn.textContent = 'Add to Cart';
        btn.className = 'btn';
        btn.style.marginLeft = '10px';
        btn.onclick = () => {
            addToCart(w.name, w.price);
            wishlist.splice(index, 1);
            updateWishlist();
        };
        li.appendChild(btn);
        ul.appendChild(li);
    });
}

// --- POPUP & UI FUNCTIONS ---
function togglePopup(id) {
    document.getElementById(id).classList.toggle('active');
}

function showPayment() {
    document.getElementById('paymentMethods').style.display = 'block';
}

function confirmPayment(method) {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert(`Payment Successful via ${method}! Your order is confirmed.`);
    cart = [];
    updateCart();
    togglePopup('cart');
    document.getElementById('paymentMethods').style.display = 'none';
}

function showImage(imgSrc, name) {
    document.getElementById('popupImg').src = imgSrc;
    document.getElementById('popupName').textContent = name;
    togglePopup('imagePopup');
}

function updateNavActive(activeItem) {
    const navLinks = document.querySelectorAll('#main-nav a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkText = link.textContent;
        const activeText = activeItem.charAt(0).toUpperCase() + activeItem.slice(1);
        if (linkText === activeText) {
            link.classList.add('active');
        }
    });
}