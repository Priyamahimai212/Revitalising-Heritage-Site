// Menu button and navbar toggle
let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.header .navbar');

menu.onclick = () => {
   menu.classList.toggle('fa-times');  // Toggle 'fa-times' class on menu icon
   navbar.classList.toggle('active');  // Toggle 'active' class on navbar
};

// Reset the menu state when scrolling
window.onscroll = () => {
   menu.classList.remove('fa-times');
   navbar.classList.remove('active');
};

// Swiper for home-slider
var homeSwiper = new Swiper(".home-slider", {
   loop: true,  // Allow continuous loop
   navigation: {
      nextEl: ".swiper-button-next",  // Button for next slide
      prevEl: ".swiper-button-prev",  // Button for previous slide
   },
});

// Swiper for reviews-slider with different breakpoints
var reviewsSwiper = new Swiper(".reviews-slider", {
   grabCursor: true,  // Allow grabbing cursor effect
   loop: true,  // Loop through slides
   autoHeight: true,  // Automatically adjust height
   spaceBetween: 20,  // Space between slides
   breakpoints: {
      0: {
         slidesPerView: 1,  // 1 slide at small screen widths
      },
      700: {
         slidesPerView: 2,  // 2 slides at medium screen widths
      },
      1000: {
         slidesPerView: 3,  // 3 slides at larger screen widths
      },
   },
});

// Load more functionality for packages
let loadMoreBtn = document.querySelector('.packages .load-more .btn');
let currentItem = 3;  // Start by showing 3 items

loadMoreBtn.onclick = () => {
   let boxes = [...document.querySelectorAll('.packages .box-container .box')];
   // Display the next 3 boxes when 'Load More' is clicked
   for (let i = currentItem; i < currentItem + 3 && i < boxes.length; i++) {
      boxes[i].style.display = 'inline-block';
   }
   currentItem += 3;
   // Hide the 'Load More' button if all items are displayed
   if (currentItem >= boxes.length) {
      loadMoreBtn.style.display = 'none';
   }
};
