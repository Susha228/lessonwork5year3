"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function formatPrice(value, currency, includeSymbol) {
    if (includeSymbol == true) {
        if (currency == 'USD') {
            return `$${value}`;
        }
        if (currency == 'EUR') {
            return `€${value}`;
        }
        if (currency == 'RUB') {
            return `₽${value}`;
        }
    }
    else if (includeSymbol == false) {
        return `${value} ${currency}`;
    }
}
console.log(formatPrice(999, 'USD', false));
console.log(formatPrice(123, 'EUR', true));
var Category;
(function (Category) {
    Category["Business"] = "Business";
    Category["Private"] = "Private";
    Category["Sport"] = "Sport";
})(Category || (Category = {}));
function getContactInfo(contactbook, id) {
    let contact = contactbook.find(el => el.id == id);
    return contact ? [contact.name, contact.phone] : 'Такого контакта не существует';
}
const contact = {
    id: 1,
    name: 'Ivan',
    phone: '+375292081510',
    email: 'ivanivanenko@gmail.com',
    category: Category.Business
};
const contact2 = {
    id: 2,
    name: 'Igor',
    phone: '+375292984763',
    email: 'igorigorenko@gmail.com',
    category: Category.Private
};
const contact3 = {
    id: 3,
    name: 'Olga',
    phone: '+375334445566',
    email: 'olga228@gmail.com',
    category: Category.Sport
};
const contactBook = [];
contactBook.push(contact);
contactBook.push(contact2);
contactBook.push(contact3);
console.log(getContactInfo(contactBook, 1));
console.log(getContactInfo(contactBook, 2));
console.log(getContactInfo(contactBook, 3));
class Shape {
    name;
    constructor(name) {
        this.name = name;
    }
    getInfo() {
        return `This is a ${this.name}`;
    }
    calculateArea() {
        return 0;
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    get radiusValue() {
        return this.radius;
    }
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    set setWidth(newWidth) {
        if (newWidth > 0) {
            this.width = newWidth;
        }
        else {
            console.log('Ширина должна быть положительной!');
        }
    }
    set setHeight(newHeight) {
        if (newHeight > 0) {
            this.width = newHeight;
        }
        else {
            console.log('Длина должна быть положительной!');
        }
    }
}
const circle = new Circle(5);
console.log(circle.getInfo());
console.log(circle.radiusValue);
console.log(circle.calculateArea());
const rect = new Rectangle(4, 6);
console.log(rect.getInfo());
console.log(rect.calculateArea());
rect.setWidth = 10;
rect.setHeight = 2;
console.log(rect.calculateArea());
rect.setWidth = -5;
rect.setHeight = 0;
//# sourceMappingURL=index.js.map