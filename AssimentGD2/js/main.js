
import { products } from "./data.js";

// Định dạng tiền Việt Nam
function formatPrice(price) {
    return price.toLocaleString("vi-VN") + "đ";
}

// Hiển thị sản phẩm
function renderProducts(list, elementId) {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.innerHTML = list.map(product => `
        <div class="product">
            <div class="product-image">
                ${product.image
                    ? `<img src="${product.image}" alt="${product.name}" width="100%">`
                    : "TOAN COFFEE"}
            </div>

            <span class="product-tag">${product.type}</span>

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p class="product-price">
                ${formatPrice(product.price)}
            </p>

            <a href="products.html" class="btn">
                Xem sản phẩm
            </a>
        </div>
    `).join("");
}

// Hiển thị trang chủ
renderProducts(products.slice(0, 3), "featuredProducts");

// Hiển thị trang sản phẩm
renderProducts(products, "productList");
