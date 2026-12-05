
// ==== BAI 1: CATEGORY ====

function Category(id, name) {
    this.id = id;
    this.name = name;

    this.info = function() {
        return `ID: ${this.id}, Name: ${this.name}`;
    };

    this.updateName = function(name) {
        this.name = name;
    };

    this.getId = function() {
        return this.id;
    };
}

let category1 = new Category(1, "Electronics");
console.log("BAI 1:", category1.info());


// === BAI 2: PRODUCT ====

class Product {
    constructor(name, price, description, quantity) {
        this.name = name;
        this.price = price;
        this.description = description;
        this.quantity = quantity;
    }

    getDiscountedPrice(percent) {
        return this.price * (1 - percent / 100);
    }

    updateQuantity(amount) {
        this.quantity += amount;
    }

    isInStock() {
        return this.quantity > 0;
    }

    getInfo() {
        return `${this.name} - ${this.price} - ${this.description} - SL: ${this.quantity}`;
    }

    totalValue() {
        return this.price * this.quantity;
    }

    setPrice(price) {
        this.price = price;
    }

    getQuantity() {
        return this.quantity;
    }
}

let product1 = new Product("iPhone 15", 20000000, "Apple", 10);

console.log("BAI 2:", product1.getInfo());
console.log("Gia sau giam:", product1.getDiscountedPrice(10));
console.log("Con hang:", product1.isInStock());
console.log("Tong ton kho:", product1.totalValue());

product1.updateQuantity(5);
console.log("So luong moi:", product1.quantity);


// === BAI 3: CART ===

class Cart {
    constructor() {
        this.items = [];
    }

    addProduct(product, qty) {
        this.items.push({ product, qty });
    }

    removeProduct(productName) {
        this.items = this.items.filter(
            item => item.product.name !== productName
        );
    }

    updateProductQuantity(productName, qty) {
        let item = this.items.find(
            item => item.product.name === productName
        );

        if (item) item.qty = qty;
    }

    getTotal() {
        return this.items.reduce(
            (total, item) => total + item.product.price * item.qty, 0
        );
    }

    getCartInfo() {
        return this.items.map(
            item => `${item.product.name} - SL: ${item.qty}`
        );
    }

    clearCart() {
        this.items = [];
    }

    getItemCount() {
        return this.items.length;
    }
}

let cart = new Cart();

cart.addProduct(product1, 2);

console.log("BAI 3:", cart.getCartInfo());
console.log("Tong tien:", cart.getTotal());

cart.updateProductQuantity("iPhone 15", 3);
console.log("Cap nhat:", cart.getCartInfo());

cart.removeProduct("iPhone 15");
console.log("Sau khi xoa:", cart.getCartInfo());


// === BAI 4 ===
// Da bo sung cac method:
// Category: updateName(), getId()
// Product: setPrice(), getQuantity()
// Cart: clearCart(), getItemCount()


// === BAI 5: STUDENT ===

class Student {
    constructor(id, name, age, math, javascript) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.math = math;
        this.javascript = javascript;
    }

    getAverage() {
        return (this.math + this.javascript) / 2;
    }

    getResult() {
        return this.getAverage() >= 5 ? "Dat" : "Khong dat";
    }

    getInfo() {
        return `ID: ${this.id}, Ten: ${this.name}, Tuoi: ${this.age}, Diem TB: ${this.getAverage()}`;
    }
}

let student1 = new Student(1, "Nguyen Van A", 20, 8, 9);

console.log("BAI 5:", student1.getInfo());
console.log("Ket qua:", student1.getResult());
