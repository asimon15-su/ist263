function showDescription(event) {
    event.currentTarget.querySelector('.photo-overlay').classList.add('visible');
}

function hideDescription(event) {
    event.currentTarget.querySelector('.photo-overlay').classList.remove('visible');
}

function setupPhotos() {
    const articles = document.querySelectorAll('#photos article');
    for (const article of articles) {
        const overlay = document.createElement('div');
        overlay.className = 'photo-overlay';
        overlay.textContent = article.dataset.description;
        article.appendChild(overlay);

        article.addEventListener('mouseenter', showDescription);
        article.addEventListener('mouseleave', hideDescription);
    }
}

window.addEventListener('load', setupPhotos);