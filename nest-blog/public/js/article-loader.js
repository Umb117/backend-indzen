import {setupLikeButtons} from './ui-handlers.js';

const articleManager = {
    loadUserArticles: function() {
        try {
            return JSON.parse(localStorage.getItem('userArticles')) || [];
        } catch (error) {
            console.error('Ошибка загрузки статей:', error);
            return [];
        }
    },

    displayUserArticles: function(container) {
        const articles = this.loadUserArticles();

        if (articles.length === 0) {
            return;
        }

        for (let i = articles.length - 1; i >= 0; i--) {
            const article = articles[i];
            const articleHTML = this.createArticlePreviewHTML(article);

            if (container.firstChild) {
                container.insertBefore(articleHTML, container.firstChild);
            } else {
                container.appendChild(articleHTML);
            }
        }

        setTimeout(() => {
            setupLikeButtons();
        }, 100);
    },

    createArticlePreviewHTML: function(article) {
        const template = document.getElementById('userArticleTemplate');
        if (!template) {
            console.error('Шаблон статьи не найден!');
            return document.createElement('div');
        }

        const clone = template.content.cloneNode(true);
        const articleElement = clone.querySelector('.article-card');

        const date = new Date(article.date);
        const formattedDate = date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const articleLinks = articleElement.querySelectorAll('.article-card__link');
        articleLinks.forEach(link => {
            link.href = `/article/${article.id}`;
        });

        const channelLinks = articleElement.querySelectorAll('.channel__link');
        channelLinks.forEach(link => {
            link.href = `#`;
        });

        const img = articleElement.querySelector('.article-card__image');
        if (img && article.image) {
            img.src = article.image;
            img.alt = article.title;
        }

        const title = articleElement.querySelector('.article-card__title');
        if (title) title.textContent = article.title;

        const preview = articleElement.querySelector('.article-card__preview');
        if (preview) {
            preview.textContent = article.preview ||
                (article.content ?
                    article.content.replace(/<[^>]*>/g, '').substring(0, 150) + '...'
                    : 'Нет описания');
        }

        const dateElement = articleElement.querySelector('.article-card__date');
        if (dateElement) {
            dateElement.textContent = formattedDate;
            dateElement.setAttribute('datetime', article.date);
        }

        articleElement.dataset.articleId = article.id;

        return articleElement;
    },

    getArticleById: function(id) {
        const articles = this.loadUserArticles();
        return articles.find(article => article.id === id);
    }
};

export const displayUserArticles = articleManager.displayUserArticles.bind(articleManager);
export const getArticleById = articleManager.getArticleById.bind(articleManager);


export { articleManager };