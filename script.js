// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    console.log("Giddy's Coffee Shop website loaded successfully!");

    // Order button
    const orderButton = document.getElementById("orderButton");

    orderButton.addEventListener("click", function () {
        alert("Welcome to Giddy's Coffee Shop! ☕ Your perfect cup of coffee is waiting for you.");
    });

    // View Menu button
    const viewMenuButton = document.getElementById("viewMenuButton");
    const menuSection = document.getElementById("menu");

    viewMenuButton.addEventListener("click", function () {
        menuSection.scrollIntoView({
            behavior: "smooth"
        });
    });

    // Contact form
    const contactForm = document.querySelector("#contact form");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting Giddy's Coffee Shop! We will get back to you soon.");

        contactForm.reset();
    });
    
    

    // Back to top button
    const backToTopBtn = document.getElementById("backToTopBtn");

    window.addEventListener("scroll", scrollFunction);
    
    function scrollFunction() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    }

    backToTopBtn.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    
    
    
    // Theme button
    const toggleButton = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '🌙';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.textContent = '☀️';
    }
    toggleButton.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme;

        if (currentTheme === "light") {
            newTheme = "dark";
            themeIcon.textContent = "🌙";
        } else {
            newTheme = "light";
            themeIcon.textContent = "☀️";
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    // Sticky Navigation
    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });



});