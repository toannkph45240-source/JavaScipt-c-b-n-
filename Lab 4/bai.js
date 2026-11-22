
// BAI 1: SHOPPING LIST

console.log("=== BAI 1===");

let shoppingList = ["Trứng", "Thịt", "Rau"];

// a) So luong ban dau
console.log("So luong ban dau:", shoppingList.length);

// b) Them Sua vao cuoi
shoppingList.push("Sữa");

// c) Them Banh mi vao dau
shoppingList.unshift("Bánh mì");

// d) Xoa mat hang cuoi
let removedItem = shoppingList.pop();
console.log("Mat hang bi xoa:", removedItem);

// e) In mat hang thu 2
console.log("Mat hang thu 2:", shoppingList[1]);

console.log("Danh sach:", shoppingList);


// BAI 2: LOC SO CHAN VA NHAN DOI

console.log("==== BAI 2 ===");

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// a) Loc so chan
let evenNumbers = numbers.filter(function(n) {
    return n % 2 === 0;
});

console.log("So chan:", evenNumbers);

// b) Nhan doi so chan
let doubledEvenNumbers = evenNumbers.map(function(n) {
    return n * 2;
});

console.log("So chan nhan doi:", doubledEvenNumbers);


// BAI 3: QUAN LY SINH VIEN

console.log("=== BAI 3 ===");

const students = [
    { name: "An", score: 8.2 },
    { name: "Bình", score: 7.5 },
    { name: "Chi", score: 9.1 },
    { name: "Duy", score: 6.8 },
    { name: "Hà", score: 8.7 },
    { name: "Khánh", score: 5.9 },
    { name: "Lan", score: 7.8 },
    { name: "Minh", score: 9.4 },
    { name: "Ngọc", score: 6.5 },
    { name: "Quân", score: 8.0 }
];

// a) Loc sinh vien diem tren 8
let goodStudents = students.filter(function(s) {
    return s.score > 8;
});

console.log("Sinh vien diem tren 8:", goodStudents);

// b) Tim sinh vien diem cao nhat
let bestStudent = students.reduce(function(a, b) {
    return a.score > b.score ? a : b;
});

console.log("Sinh vien diem cao nhat:", bestStudent);

// c) Tinh diem trung binh
let total = students.reduce(function(sum, s) {
    return sum + s.score;
}, 0);

console.log("Diem trung binh:", total / students.length);

// d) Tao mang chi chua ten
let studentNames = students.map(function(s) {
    return s.name;
});

console.log("Danh sach ten:", studentNames);

// e) Sap xep diem giam dan
let sortedStudents = [...students].sort(function(a, b) {
    return b.score - a.score;
});

console.log("Danh sach diem giam dan:", sortedStudents);


// BAI 4: SAP XEP SAN PHAM

console.log("=== BAI 4 ===");

const products = [
    { name: "Laptop", price: 1200 },
    { name: "Mouse", price: 30 },
    { name: "Keyboard", price: 75 },
    { name: "Monitor", price: 300 }
];

// a) Sap xep gia tang dan
products.sort(function(a, b) {
    return a.price - b.price;
});

// b) In danh sach san pham
console.log("San pham sau khi sap xep:", products);



// BAI 5: QUAN LY GIO HANG

console.log("=== BAI 5 ====");

const cart = [
    { name: "Áo thun", price: 150000 },
    { name: "Quần jean", price: 250000 },
    { name: "Mũ", price: 80000 },
    { name: "Giày", price: 500000 }
];

// a) Tinh tong tien
let totalPrice = cart.reduce(function(sum, item) {
    return sum + item.price;
}, 0);

console.log("Tong tien:", totalPrice);

// b) Loc san pham tren 100000
let expensiveProducts = cart.filter(function(item) {
    return item.price > 100000;
});

console.log("San pham tren 100000:", expensiveProducts);

// c) Lay ten san pham
let productNames = cart.map(function(item) {
    return item.name;
});

console.log("Ten san pham:", productNames);


// BAI 6: TAO 100 SINH VIEN GIA

console.log("=== BAI 6 ====");

let fakeStudents = [];

let fakeNames = ["An", "Bình", "Chi", "Duy", "Hà"];
let majors = ["JavaScript", "PHP", "Frontend", "Backend"];

for (let i = 1; i <= 100; i++) {

    let student = {
        id: i,
        name: fakeNames[(i - 1) % fakeNames.length],
        email: "student" + i + "@gmail.com",
        major: majors[(i - 1) % majors.length],
        score: Math.floor(Math.random() * 11)
    };

    fakeStudents.push(student);
}

// In so luong sinh vien
console.log("Tong sinh vien:", fakeStudents.length);

// Loc sinh vien diem tu 8 tro len
let goodStudents6 = fakeStudents.filter(function(s) {
    return s.score >= 8;
});

console.log("Sinh vien diem >= 8:", goodStudents6);

// Lay danh sach ten
let studentNames6 = fakeStudents.map(function(s) {
    return s.name;
});

console.log("Danh sach ten:", studentNames6);

