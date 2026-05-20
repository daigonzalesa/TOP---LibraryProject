const myLibrary = [];

//DOM stuff
const container = document.querySelector("#library-container");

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

  DisplayBooks();
}

function DisplayBooks () 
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
            bookStatus.textContent = "Status: Not read YET"
        }
        bookCard.appendChild(bookStatus);

        container.appendChild(bookCard);
    });
}