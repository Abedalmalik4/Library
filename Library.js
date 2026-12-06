function Book(name, author, description, cover = "") {
    this.name = name;
    this.author = author;
    this.description = description;
    this.cover = cover;
    this.read = false;
    this.id = crypto.randomUUID();
}

const Library = [
    new Book(
        "The Witcher",
        "Andrzej Sapkowski",
        "A story about Geralt's lesser-known cousin named Geraled of Qalqilya.",
        "Images/Witcher.jpeg"
    ),
    new Book(
        "Silo",
        "David Weber",
        "A story about a bunker and the mysteries hidden inside it.",
        "Images/Silo.jpeg"
    ),
    new Book(
        "The Hobbit",
        "J.R.R. Tolkien",
        "A hobbit sets out on an unexpected adventure.",
        "Images/The-Hobbit.jpeg"
    )
];

function addBookToLibrary(name, author, description) {
    const book = new Book(name, author, description);
    Library.push(book);
    return book;
}

const bookGrid = document.getElementById("bookGrid");
const bookModal = document.getElementById("bookModal");
const bookForm = document.getElementById("bookForm");
const addBookBtn = document.getElementById("addBookBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookNameInput = document.getElementById("bookName");

function renderBooks() {
    bookGrid.replaceChildren();

    Library.forEach((book) => {
        const card = document.createElement("article");
        card.className = "book-card";

        if (book.cover) {
            const cover = document.createElement("img");
            cover.className = "book-cover";
            cover.src = book.cover;
            cover.alt = `${book.name} book cover`;
            card.append(cover);
        } else {
            const placeholder = document.createElement("div");
            placeholder.className = "book-cover-placeholder";
            placeholder.setAttribute("aria-hidden", "true");
            placeholder.textContent = "Book";
            card.append(placeholder);
        }

        const title = document.createElement("h3");
        title.textContent = book.name;
        const description = document.createElement("p");
        description.textContent = book.description;
        const author = document.createElement("p");
        author.className = "book-author";
        author.textContent = `Written by ${book.author}`;

        const readLabel = document.createElement("label");
        readLabel.className = "read-status";

        const readCheckbox = document.createElement("input");
        readCheckbox.type = "checkbox";
        readCheckbox.checked = book.read;
        readCheckbox.setAttribute("aria-label", `Mark ${book.name} as read`);

        const readIcon = document.createElement("img");
        readIcon.src = book.read ? "Icons/open-book.png" : "Icons/book.png";
        readIcon.alt = "";
        readIcon.setAttribute("aria-hidden", "true");

        readCheckbox.addEventListener("change", () => {
            book.read = readCheckbox.checked;
            readIcon.src = book.read ? "Icons/open-book.png" : "Icons/book.png";
            readCheckbox.setAttribute(
                "aria-label",
                `Mark ${book.name} as ${book.read ? "unread" : "read"}`
            );
        });

        readLabel.append(readCheckbox, readIcon);
        card.append(title, description, author, readLabel);
        bookGrid.append(card);
    });
    }

function openModal() {
    bookModal.classList.add("show");
    bookModal.setAttribute("aria-hidden", "false");
    bookNameInput.focus();
}

function closeModal() {
    bookModal.classList.remove("show");
    bookModal.setAttribute("aria-hidden", "true");
    addBookBtn.focus();
}

addBookBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

bookModal.addEventListener("click", (event) => {
    if (event.target === bookModal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bookModal.classList.contains("show")) {
        closeModal();
    }
});

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(bookForm);
    addBookToLibrary(
        formData.get("name").trim(),
        formData.get("author").trim(),
        formData.get("description").trim()
    );
    renderBooks();
    bookForm.reset();
    closeModal();
});

renderBooks();
