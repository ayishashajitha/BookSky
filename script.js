// 1. Selecting Modal & Overlay Elements

let popupOverlay = document.querySelector(".popup-overlay");
let popupBox = document.querySelector(".popup-box");
let addPopupButton = document.getElementById("add-popup-button");
let cancelPopup = document.getElementById("cancel-popup");


// Open Modal Overlay on '+' Button Click

addPopupButton.addEventListener("click", function () {

    popupOverlay.style.display = "block";
    popupBox.style.display = "block";

});


// Close Modal Overlay on 'CANCEL' Click

cancelPopup.addEventListener("click", function (event) {

    event.preventDefault();

    popupOverlay.style.display = "none";
    popupBox.style.display = "none";

});


// 2. Selecting Container & Form Inputs

let container = document.querySelector(".container");

let addBook = document.getElementById("add-book");

let bookTitleInput =
    document.getElementById("book-title-input");

let bookAuthorInput =
    document.getElementById("book-author-input");

let bookDescriptionInput =
    document.getElementById("book-description-input");


// 3. Adding New Book Card Dynamically

addBook.addEventListener("click", function (event) {

    event.preventDefault();

    // Create Book Container

    let div = document.createElement("div");

    div.setAttribute("class", "book-container");

    // Add HTML Content

    div.innerHTML = `

        <h2>${bookTitleInput.value}</h2>

        <h5>${bookAuthorInput.value}</h5>

        <p>${bookDescriptionInput.value}</p>

        <button onclick="deleteBook(event)">
            Delete
        </button>

    `;

    // Add Card to Main Container

    container.append(div);

    // Reset Form

    popupOverlay.style.display = "none";
    popupBox.style.display = "none";

    bookTitleInput.value = "";
    bookAuthorInput.value = "";
    bookDescriptionInput.value = "";

});


// 4. Delete Book Card

function deleteBook(event)
{
    event.target.parentElement.remove();
}