// STEP 1: Select all anchor links that point to sections
var navLinks = document.querySelectorAll('a[href^="#"]');

// STEP 2: Loop through each link
for (var i = 0; i < navLinks.length; i++) {

  // STEP 3: Add click event listener
  navLinks[i].addEventListener('click', function (event) {

    // STEP 4: Stop default jump behavior
    event.preventDefault();

    // STEP 5: Get the target section id (example: #features)
    var targetId = this.getAttribute('href');

    // STEP 6: Select the target section
    var targetSection = document.querySelector(targetId);

    // STEP 7: Scroll smoothly to that section
    targetSection.scrollIntoView({
      behavior: 'smooth'
    });
  });
}