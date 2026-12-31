
/* =================================
   1. SPECIALITY DISH DESCRIPTIONS
================================= */

function showDish(card) {
    const cards = document.querySelectorAll('.dish-card');

    cards.forEach(item => {
        if (item !== card) {
            item.classList.remove('active');
        }
    });

    card.classList.toggle('active');
}


/* =================================
   2. MENU BOOK PAGE TURNING
================================= */


/* =================================
   3D RESTAURANT MENU BOOK
================================= */

const menuBook = document.getElementById("menuBook");

const cover = document.querySelector(".book-cover");
const menuPages = document.querySelectorAll(".book-page");

let currentTurn = 0;

// Assign stacking order to pages
menuPages.forEach((page, index) => {
    page.style.zIndex = menuPages.length - index;
});

// Cover opens on click
cover.addEventListener("click", function() {

    if (!cover.classList.contains("flipped")) {
        cover.classList.add("flipped");
    }

});

// Click pages to turn forward or backward
menuPages.forEach((page, index) => {

    page.addEventListener("click", function() {

        // Turn this page forward
        if (!page.classList.contains("flipped")) {

            page.classList.add("flipped");
            page.style.zIndex = index + 1;

        }

        // Turn this page backward
        else {

            page.classList.remove("flipped");
            page.style.zIndex = menuPages.length - index;
        }

    });

});

