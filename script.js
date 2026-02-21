class ProductActions {
    constructor() {
        this.favoriteItems = new Set();
        this.cartItems = [];
        this.favoriteCounter = document.querySelector('.favorites-counter');
        this.cartCounter = document.querySelector('.cart-counter');
        this.init();
        this.updateCounters();
    }

init() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) this.handleAddToCart(e);
        if (e.target.closest('.favorite-btn')) this.handleToggleFavourite(e);
        if (e.target.matches('.icon[alt="Корзина"]')) this.showItems('cart');
        if (e.target.matches('.icon[alt="Избранное]')) this.showItems('favorites');
    });
}

updateCounters() {
    this.updateCounter(this.favoriteCounter, this.favoriteItems.size);
    this.updateCounter(this.cartCounter, this.cartItems.length);
}

updateCounter(element, count) {
    element.textContent = count;
    element.classList.toggle('show', count > 0);
    element.setAttribute('data-count', count);
}

animateCounter(element) {
    element.style.transform = 'scale(1.3)';
    setTimeout(() => element.style.transform = 'scale(1)', 200);
}

showItems(type) {
    const items = type === 'cart' ? this.cartItems : Array.from(this.favoriteItems);
    const isEmpty = items.lenght === 0;

    if (isEmpty) {
        return this.showNotification(`${type === 'cart' ? 'Корзина' : 'Избранное'} пуст${type === 'cart' ? 'a' : 'o'}`, 'info');
    }

    let content = `${type === 'cart' ? 'Товары в корзине' : 'Избранные товары'}:\n\n`;
    items.forEach((item, index) => {
            content += `${index + 1}. ${type === 'cart' ? `${item.name} - ${item.price}` : item}\n`;
    });

    if (confirm(content + `\nОчистить ${type === 'cart' ? 'корзину' : 'избранное'}?`)) {
        this.clearItems(type);
    }
}

clearItems(type) {
    if (type === 'cart') {
        this.cartItems = [];
    } else {
        this.favoriteItems.clear();
        document.querySelectorAll('.favorite-btn.active').forEach(btn => btn.classList.remove('active'));
    }
    this.updateCounters();
    this.showNotification(`${type === 'cart' ? 'Корзина' : 'Избранное'} очищен${type === 'cart' ? 'a' : 'o'}`, 'info');
}
showNotification(message, type = 'info') {
    const colors = {success: '#2ec1ac', error: '#e97171', info: '#b88e2f'};
    const notification = document.createElement('div');
    notification.textContent = message;

    const s = notification.style;
    s.position = 'fixed';
    s.top = '20px';
    s.right = '20px';
    s.padding = '10px 20px';
    s.backgroundColor = colors[type] || colors.info;
    s.color = '#fff';
    document.body.appendChild(notification);
    setTimeout(() => s.transform = 'translateX(0)', 10);
    setTimeout(() => {
        s.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();

    const card = e.target.closest('.product-card');
    const item = {
        name: card.querySelector('h3').textContent,
        price: card.querySelector('.price').textContent,
    };

    this.cartItems.push(item);
    this.updateCounters();
    this.animateCounter(this.cartCounter);
    this.showNotification(`${item.name} добавлен в корзину!`, 'succes');
}

handleToggleFavourite(e) {
    e.preventDefault();
    e.stopPropagation();

    const card = e.target.closest('.product-card');
    const name = card.querySelector('h3').textContent;
    const btn = e.target.closest('.favorit-btn');
    const isActive = this.favoriteItems.has(name);

    if (isActive) {
        this.favoriteItems.delete(name);
        btn.classList.remove('active');
        this.showNotification(`${name} удалён из избранного`, 'info');
    } else {
        this.favoriteItems.add('active');
        this.showNotification(`${name} добавлен в избранное!`, 'succes');
        this.animateCounter(this.favoriteCounter);
    }
    this.updateCounters();

   
}
}

 document.addEventListener('DOMContentLoaded', () => {
        new ProductActions();
});

constructor() {
    this.favoriteItems = new Set();
    this.cartItems = this.loadCart();
    this.favoriteCounter = document.querySelector(".favorites-counter");
    this.cartCounter = document.querySelector(".cart-conter");
    this.init();
    this.updateCounters();
}

saveCart() {
    try {
        localStorage.setItem("furniro-cart", JSON.stringify(this.cartItems));
    } catch(e) {
        console.warn("Не удалось сохранить корзину в LocalStorage:",e);
    }
}
loadCart() {
    try {
        const savedCart = localStorage.getItem("furniro-cart");
        return savedCart ? JSON.parse(savedCart) : [];
    } catch(e) {
        console.warn("Не удалось сохранить корзину в LocalStorage:",e);
        return [];
    }
}



