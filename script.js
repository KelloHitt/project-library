// Array of Book objects
const myLibrary = [];

// Creating a Book constructor
function Book(title, author, numOfPages, bookRead, id) {
  this.title = title;
  this.author = author;
  this.numOfPages = numOfPages;
  this.bookRead = bookRead ? "read" : "not read yet";
  this.id = id;

  this.info = function () {
    return `${this.title} by ${this.author}, ${this.numOfPages} pages, ${this.bookRead}`;
  };
}

// Creating a book using parameters then sotring it in an array
function addBookToLibrary(title, author, numOfPages, bookRead) {
  // const is block scoped so it can technically be used as a new execution context is created and a new 'newBookId' is created
  const newBookId = crypto.randomUUID();
  const newBook = new Book(title, author, numOfPages, bookRead, newBookId);
  myLibrary.push(newBook);
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);

const cards = document.querySelector(".cards");
const body = document.querySelector("body");

const button = document.querySelector("button");
function alertMessage() {
  alert("You have clicked the button!!!");
}

button.addEventListener("click", alertMessage);

// Styling cards
cards.style.display = "grid";
cards.style.gridTemplateColumns = "repeat(3, auto)";
cards.style.gap = "100px";

// book here is the index not the actual Book object
for (const book of myLibrary) {
  console.log(book.info());

  // Creating elements
  const newCard = document.createElement("div");
  const title = document.createElement("p");
  const author = document.createElement("p");
  const numOfPages = document.createElement("p");
  const bookRead = document.createElement("p");

  // Styling card
  newCard.style.background = "yellow";
  newCard.style.border = "2px dashed black";
  newCard.style.padding = "20px";
  newCard.style.display = "grid";
  newCard.style.gap = "0.5rem";

  // Setting textcontent
  title.textContent = `Title: ${book.title}`;
  author.textContent = `Author: ${book.author}`;
  numOfPages.textContent = `Number of pages: ${book.numOfPages}`;
  bookRead.textContent = `Status: ${book.bookRead}`;

  // Appending children to the card
  newCard.appendChild(title);
  newCard.appendChild(author);
  newCard.appendChild(numOfPages);
  newCard.appendChild(bookRead);

  // Appending card to cards
  cards.appendChild(newCard);
  console.log("document.querySelector(p)): ", document.querySelectorAll("p"));
}

const paragraphElements = document.querySelectorAll("p");

console.log(cards);
