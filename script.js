// Array of Book objects
const myLibrary = [];

// Array of Book objects to add
let booksToAdd = [];

// Creating a Book constructor
function Book(title, author, numOfPages, bookRead, id) {
  this.title = title;
  this.author = author;
  this.numOfPages = numOfPages;
  this.bookRead = bookRead ? "Read" : "Not read yet";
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
  booksToAdd.push(newBook);
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("cool", "Cool Person", 328, true);
addBookToLibrary("cool 2", "Cool Person", 328, false);
addBookToLibrary("cool 3", "Cool Person", 328, false);
addBookToLibrary("cool 4", "Cool Person", 328, false);
addBookToLibrary("cool 5", "Cool Person", 328, false);
addBookToLibrary("cool 6", "Cool Person", 328, false);
addBookToLibrary("cool 7", "Cool Person", 328, false);
addBookToLibrary("cool 8", "Cool Person", 328, false);
addBookToLibrary("cool 9", "Cool Person", 328, false);
addBookToLibrary("cool 2", "Cool Person", 328, false);
addBookToLibrary("cool 2", "Cool Person", 328, false);
addBookToLibrary("The Mocking Jay", "Cool Person", 328, false);

const cards = document.querySelector(".cards");
const body = document.querySelector("body");

const button = document.querySelector(".add-book");

function alertMessage() {
  alert("You have clicked the button!!!");
}

// button.addEventListener("click", alertMessage);

// Styling cards parent container
cards.style.display = "grid";
cards.style.gridTemplateColumns = "repeat(auto-fit, 15em)";
// How to ensure that the cards only ever grow up to 2 rows and then scrolls itself
/* 

.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  Adjust columns as needed 
  
  /* 1. Define a consistent height for every row 
  grid-auto-rows: 150px; 
  gap: 16px;

  /* 2. Cap the height at: (2 * row height) + (1 * gap) 
  /* 150px + 150px + 16px = 316px 
  max-height: calc((150px * 2) + 16px);

  /* 3. Enable vertical scrolling once content exceeds 2 rows 
  overflow-y: auto;
  
*/
cards.style.gridAutoRows = "255px";
cards.style.overflowY = "auto";
cards.style.maxHeight = "calc((255px * 2) + 40px)";
cards.style.gap = "40px";
cards.style.margin = "0px 150px 0px 150px";
// cards.style.border = "4px solid red";
cards.style.padding = "15px";

cards.style.background =
  "url(https://www.transparenttextures.com/patterns/fresh-snow.png)";
/* Boilerplate Code: */
cards.style.backgroundRepeat = "no-repeat"; /* Prevents tiling */
cards.style.backgroundPosition = "center"; /* Keeps the focus centered */
cards.style.backgroundSize = "cover"; /* Scales perfectly without distortion */
cards.style.backgroundAttachment =
  "fixed"; /* Optional: Creates a parallax effect */

function addNewBook() {
  // book here is the index not the actual Book object
  for (const book of booksToAdd) {
    console.log(book.info());

    // Creating elements
    const newCard = document.createElement("div");
    const title = document.createElement("h2");
    const author = document.createElement("p");
    const numOfPages = document.createElement("p");
    const bookRead = document.createElement("p");
    const divForDeleteButton = document.createElement("div");

    const paragraphElements = document.querySelectorAll("p");

    // Styling card
    newCard.style.padding = "20px";
    newCard.style.display = "grid";
    newCard.style.gap = "0.5rem";
    newCard.style.borderRadius = "3%";
    newCard.style.boxShadow = "0px 4px 8px rgb(210, 210, 210)";
    newCard.style.backgroundColor = "hsl(40, 100%, 50%)"; // #ffaa00

    // Creating img elements for icons
    const authorIcon = document.createElement("img");
    const numOfPagesIcon = document.createElement("img");
    const bookReadIcon = document.createElement("img");
    const deleteIcon = document.createElement("img");

    authorIcon.src = "assets/account-edit.svg";
    numOfPagesIcon.src = "assets/book-open-page-variant-outline.svg";
    bookReadIcon.src = "assets/read.svg";
    deleteIcon.src = "assets/delete-icon.svg";

    authorIcon.classList.add("card-icon");
    numOfPagesIcon.classList.add("card-icon");
    bookReadIcon.classList.add("card-icon");
    deleteIcon.classList.add("card-icon");

    authorIcon.style.width = "22px";
    authorIcon.style.height = "22px";
    numOfPagesIcon.style.width = "22px";
    numOfPagesIcon.style.height = "22px";
    bookReadIcon.style.width = "22px";
    bookReadIcon.style.height = "22px";
    deleteIcon.style.height = "23px";
    deleteIcon.style.width = "23px";

    author.appendChild(authorIcon);
    numOfPages.appendChild(numOfPagesIcon);
    bookRead.appendChild(bookReadIcon);
    divForDeleteButton.appendChild(deleteIcon);
    // divForDeleteButton.style.border = "2px dashed white";
    divForDeleteButton.style.marginTop = "3px";
    divForDeleteButton.style.marginBottom = "15px";
    divForDeleteButton.style.display = "flex";
    divForDeleteButton.style.justifyContent = "center";

    // Appending children to the card
    newCard.append(title);
    newCard.append(author);
    newCard.append(numOfPages);
    newCard.append(bookRead);
    newCard.append(divForDeleteButton);
    newCard.style.border = "4px solid white";

    // Setting textcontent
    title.append(`${book.title}`);
    author.append(`By ${book.author}`);
    numOfPages.append(`${book.numOfPages} pages`);
    bookRead.append(`${book.bookRead}`);

    // Styling children elements
    title.style.display = "flex";
    title.style.justifyContent = "center";
    title.style.alignSelf = "center";
    title.style.marginBottom = "15px";

    author.style.display = "flex";
    author.style.justifyContent = "center";
    author.style.alignItems = "center";
    author.style.gap = "10px";
    author.style.border = "2px solid white";
    author.style.padding = "7px";
    author.style.borderRadius = "20px";
    author.style.background = "white";
    author.style.color = " hsl(40, 100%, 50%)";

    numOfPages.style.display = "flex";
    numOfPages.style.justifyContent = "center";
    numOfPages.style.alignItems = "center";
    numOfPages.style.gap = "10px";
    numOfPages.style.border = "2px solid white";
    numOfPages.style.padding = "7px";
    numOfPages.style.borderRadius = "20px";
    numOfPages.style.background = "white";
    numOfPages.style.color = " hsl(40, 100%, 50%)";

    bookRead.style.display = "flex";
    bookRead.style.justifyContent = "center";
    bookRead.style.alignItems = "center";
    bookRead.style.gap = "10px";
    bookRead.style.border = "2px solid white";
    bookRead.style.padding = "7px";
    bookRead.style.borderRadius = "20px";
    bookRead.style.background = "white";
    bookRead.style.color = " hsl(40, 100%, 50%)";

    // Appending card to cards
    cards.appendChild(newCard);
    console.log("document.querySelector(p)): ", document.querySelectorAll("p"));
  }

  booksToAdd = [];
}

addNewBook();

const paragraphElements = document.querySelectorAll("p");

console.log(cards);

const form = document.querySelector(".submit-button");

console.log("form: ", form);

form.addEventListener("click", submitFormProcess);

form.addEventListener("click", function (event) {
  console.log("CLICK EVENT FIRED!");
});

function submitFormProcess(event) {
  event.preventDefault();
  const newTitle = document.querySelector("#title").value;
  const newAuthor = document.querySelector("#author").value;
  const newNumOfPages = document.querySelector("#numOfPages").value;

  let newBookRead = true;
  if (document.querySelector('input[name="bookRead"]:checked').value == "no") {
    newBookRead = false;
  }

  addBookToLibrary(newTitle, newAuthor, newNumOfPages, newBookRead);
  addNewBook();

  console.log("newTitle: ", newTitle);
  const formDialog = document.querySelector("dialog");
  const actualForm = document.querySelector("form");
  actualForm.reset();
  formDialog.close();
}
