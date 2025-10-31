const images = document.querySelectorAll('img[data-src]');
const loadBtn = document.getElementById('loadBtn');

function loadImage(img) {
    img.src = img.getAttribute('data-src');
    img.onload = () => {
        img.classList.add('loaded');
    };
    img.removeAttribute('data-src');
}

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            loadImage(entry.target);
            observer.unobserve(entry.target);
        }
    });
});

images.forEach(img => {
    observer.observe(img);
});

loadBtn.addEventListener('click', () => {
    images.forEach(img => {
        if (img.hasAttribute('data-src')) {
            loadImage(img);
        }
    });
    alert('Зображення завантажено вручну!');
});
