interface IResource {
    readonly id: number;
    title: string;
    author: string;
}

class DigitalResource implements IResource {
    readonly id: number;
    title: string;
    author: string;
    _status: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this._status = "disponbible";
    }

    get status() {
        return this._status;
    }
    set status(newStatus: string) {
        this._status = newStatus;
    }
    showDetails() {
        console.log(`ID: ${this.id}, Title: ${this.title}, Author: ${this.author}, Status: ${this._status}`);
    }        
}

class Book extends DigitalResource {
    numPages: number;
    constructor(id: number, title: string, author: string, numPages: number) {
        super(id, title, author);
        this.numPages = numPages;
    }
    showDetails() {
        console.log(`ID: ${this.id}, Title: ${this.title}, Author: ${this.author}, Status: ${this._status}, Number of Pages: ${this.numPages}`);
    }
}

// funcion para identiicar libros largos
function isBookLarge(book: Book): string {
    return book.numPages > 300? 'Si' : 'No';
}

// funcion para cambio de estados
function markAsLoaned(resource: DigitalResource, newStatus: string): void {
    resource.status = newStatus;
}

// Crear instancias
const digitalResource = new DigitalResource(1, "Libro 1", "Author Libro 1");
digitalResource.showDetails();
markAsLoaned(digitalResource, "archivado");
digitalResource.showDetails();

const book = new Book(2, "Libro 2", "Author Libro 2", 400);
book.showDetails();
markAsLoaned(book, "prestado");
book.showDetails();
console.log(`Is the book large? ${isBookLarge(book)}`);

