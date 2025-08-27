let navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled'); // add class when scrolling down
    } else {
        navbar.classList.remove('scrolled'); // remove class at top
    }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log(entry)
        if(entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

const topElements = document.querySelectorAll('.top');
const bottomElements = document.querySelectorAll('.bottom');
const leftElements = document.querySelectorAll('.left');
const rightElements = document.querySelectorAll('.right');

topElements.forEach((el) => observer.observe(el));
bottomElements.forEach((el) => observer.observe(el));
leftElements.forEach((el) => observer.observe(el));
rightElements.forEach((el) => observer.observe(el));