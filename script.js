const myLibrary = [];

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
}