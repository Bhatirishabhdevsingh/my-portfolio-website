// This function runs when the entire page is loaded
document.addEventListener('DOMContentLoaded', () => {

    // Initialize Lucide icons
    // This function finds all elements with the `data-lucide` attribute and replaces them with SVG icons.
    lucide.createIcons();

    // --- Mobile Menu Functionality ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Add a click event listener to the menu button
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', () => {
            // Toggle the 'hidden' class on the mobile menu to show/hide it
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Close the mobile menu when a link inside it is clicked
    const mobileMenuLinks = mobileMenu.getElementsByTagName('a');
    for (let link of mobileMenuLinks) {
        link.addEventListener('click', () => {
            // Add the 'hidden' class to hide the menu
            mobileMenu.classList.add('hidden');
        });
    }

    // --- Section Fade-in Animation on Scroll ---
    const sections = document.querySelectorAll('.fade-in-section');

    // Set up an Intersection Observer to watch when sections enter the viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the section is intersecting (visible)
            if (entry.isIntersecting) {
                // Add the 'is-visible' class to trigger the CSS transition
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        // The animation will trigger when 10% of the section is visible
        threshold: 0.1
    });

    // Tell the observer to watch each of the sections
    sections.forEach(section => {
        observer.observe(section);
    });

});
