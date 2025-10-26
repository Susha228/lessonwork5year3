function formatPrice(value: number, currency: 'USD' | 'EUR' | "RUB", includeSymbol?: boolean) {
    if (includeSymbol == true) {
        if (currency == 'USD') {
            return `$${value}`
        } if (currency == 'EUR') {
            return `€${value}`
        } if (currency == 'RUB') {
            return `₽${value}`
        }
    } else if (includeSymbol == false) {
        return `${value} ${currency}`
    }
}

console.log(formatPrice(999, 'USD', false))
console.log(formatPrice(123, 'EUR', true))

enum Category {
    Business = 'Business',
    Private = 'Private',
    Sport = 'Sport'
}

interface Contact {
    readonly id: number
    name: string
    phone: string
    email?: string
    category: Category
}

type ContactBook = Contact[]

function getContactInfo(contactbook: ContactBook, id: number) {
    let contact = contactbook.find(el => el.id == id)
    return contact ? [contact.name, contact.phone] : 'Такого контакта не существует'
}

const contact: Contact = {
    id: 1,
    name: 'Ivan',
    phone: '+375292081510',
    email: 'ivanivanenko@gmail.com',
    category: Category.Business
}

const contact2: Contact = {
    id: 2,
    name: 'Igor',
    phone: '+375292984763',
    email: 'igorigorenko@gmail.com',
    category: Category.Private
}

const contact3: Contact = {
    id: 3,
    name: 'Olga',
    phone: '+375334445566',
    email: 'olga228@gmail.com',
    category: Category.Sport
}

const contactBook: ContactBook = []
contactBook.push(contact)
contactBook.push(contact2)
contactBook.push(contact3)

console.log(getContactInfo(contactBook, 1))
console.log(getContactInfo(contactBook, 2))
console.log(getContactInfo(contactBook, 3))

interface IShape {
    calculateArea(): number
}

class Shape implements IShape {
    protected name: string

    constructor(name: string) {
        this.name = name
    }

    public getInfo(): string {
        return `This is a ${this.name}`
    }

    public calculateArea(): number {
        return 0
    }
}

class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super("Circle");
        this.radius = radius;
    }

    public get radiusValue(): number {
        return this.radius;
    }

    public calculateArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape {
    private width: number
    private height: number

    constructor(width: number, height: number) {
        super("Rectangle");
        this.width = width
        this.height = height
    }

    public calculateArea(): number {
         return this.width * this.height
    }

    set setWidth(newWidth: number) {
        if (newWidth > 0) {
            this.width = newWidth
        } else {
            console.log('Ширина должна быть положительной!')
        }
    }

    set setHeight(newHeight: number) {
        if (newHeight > 0) {
            this.width = newHeight
        } else {
            console.log('Длина должна быть положительной!')
        }
    }
}

const circle = new Circle(5)
console.log(circle.getInfo())
console.log(circle.radiusValue)
console.log(circle.calculateArea())

const rect = new Rectangle(4, 6)
console.log(rect.getInfo())
console.log(rect.calculateArea())

rect.setWidth = 10
rect.setHeight = 2
console.log(rect.calculateArea())

rect.setWidth = -5
rect.setHeight = 0