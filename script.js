const myLibrary = [];

//DOM stuff
const container = document.querySelector("#library-container");
const newbookBtn=document.querySelector("#new-book");
const cancelbookBtn=document.querySelector("#cancel-btn");
const bookForm=document.querySelector("#form-modal");
const bookDialog=document.querySelector("#book-modal");

//Object Constructor
function Book(title, author, pages, language, isRead) 
{
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.language = language;
    this.isRead = isRead;
}

function addBookToLibrary (title, author, pages, language, isRead) 
{
  const newBook = new Book (title, author, pages, language, isRead);
  newBook.ID=crypto.randomUUID();
  myLibrary.push(newBook);

  displayBooks();
}

function deleteBook (bookID)
{
    const bookIndex = myLibrary.findIndex ( item => item.ID === bookID)
    myLibrary.splice (bookIndex, 1);
    displayBooks();
}

function toggleReadStatus (bookID)
{
    const bookIndex = myLibrary.findIndex ( item => item.ID === bookID)
    myLibrary[bookIndex].isRead=!myLibrary[bookIndex].isRead;
    displayBooks();
}

function displayBooks () 
{
    //clear the container
    container.innerHTML = "";
    // create each bookcard
    myLibrary.forEach(function(book) 
    {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        const bookTitle=document.createElement("h3");
        bookTitle.textContent=book.title;
        bookCard.appendChild(bookTitle);

        const bookAuthor=document.createElement("p");
        bookAuthor.textContent=`Author: ${book.author}`;
        bookCard.appendChild(bookAuthor);

        const bookPages=document.createElement("p");
        bookPages.textContent=`Pages: ${book.pages}`;
        bookCard.appendChild(bookPages);

        const bookLanguage=document.createElement("p");
        bookLanguage.textContent=`Language: ${book.language}`;
        bookCard.appendChild(bookLanguage);

        const bookStatus=document.createElement("p");
        if (book.isRead) {
            bookStatus.textContent = "Status: Read";
        } else {
            bookStatus.textContent = "Status: Not Read Yet"
        }
        bookCard.appendChild(bookStatus);

        const deleteBtn=document.createElement("button");
        deleteBtn.textContent="Remove";
        bookCard.appendChild(deleteBtn);

        const toggleBtn=document.createElement("button");
        toggleBtn.textContent="Change Read Status";
        bookCard.appendChild(toggleBtn);

        //add bookCart to container
        container.appendChild(bookCard);


        deleteBtn.addEventListener('click', () => {
            deleteBook(book.ID);
        });

        toggleBtn.addEventListener('click', () => {
            toggleReadStatus(book.ID);
        });
    });
}

newbookBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

cancelbookBtn.addEventListener('click', () => {
    bookForm.reset();
    bookDialog.close();
});

bookForm.addEventListener('submit', (e) => {
    //prevent browser to refresing all webpage
    e.preventDefault();
    //
    const title=document.getElementById("book-title").value;
    const author=document.getElementById("book-author").value;
    const pages=document.getElementById("number-pages").value;
    const language=document.getElementById("book-language").value;
    const isRead=document.getElementById("isRead").checked;
    //
    addBookToLibrary(title, author, pages, language, isRead);
    //reset form inputs and close form once book added
    bookForm.reset();
    bookDialog.close();
});
