import { displayUserArticles } from './article-loader.js';
import { initUIHandlers } from './ui-handlers.js';

export function initIndexPage() {
    initUIHandlers();

    loadUserArticlesToFeed();
}

function loadUserArticlesToFeed() {
    const articlesGrid = document.querySelector('.articles-grid');
    if (!articlesGrid) {
        return;
    }

    if (typeof displayUserArticles === 'function') {
        displayUserArticles(articlesGrid);
    } else {
        console.error('Функция displayUserArticles не найдена');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIndexPage);
} else {
    initIndexPage();
}