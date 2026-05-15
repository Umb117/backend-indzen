import { initUIHandlers } from './ui-handlers.js';
import { getArticleById } from './article-loader.js';

export function loadAndDisplayArticle() {
    const articleId = window.location.pathname.split('/').pop();
    const container = document.getElementById('userArticleContainer');

    if (!articleId) {
        showError('Ошибка: ID статьи не указан', container);
        return;
    }

    if (typeof getArticleById !== 'function') {
        setTimeout(loadAndDisplayArticle, 100);
        return;
    }

    const article = getArticleById(articleId);

    if (!article) {
        showError('Статья не найдена. Возможно, она была удалена или ID указан неверно.', container);
        return;
    }

    renderArticle(article, container);
}

function showError(message, container) {
    container.innerHTML = `
        <div class="article-error">
            <h3>Ошибка</h3>
            <p>${message}</p>
            <a href="index.html" class="btn btn-primary" style="margin-top: 1rem;">Вернуться к ленте</a>
        </div>
    `;
}

function renderArticle(article, container) {
    const template = document.getElementById('articleTemplate');
    if (!template) {
        console.error('Шаблон статьи не найден!');
        showError('Ошибка загрузки шаблона', container);
        return;
    }

    const clone = template.content.cloneNode(true);

    const date = new Date(article.date);
    const formattedDate = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const avatar = clone.querySelector('.channel__avatar');
    avatar.src = article.authorAvatar || '/images/user-avatar.png';
    avatar.alt = article.author || 'Вы';

    clone.querySelector('.channel__name').textContent = article.author || 'Вы';
    clone.querySelector('.channel__subscribers').textContent =
        (article.subscribers || '1') + ' подписчик';

    clone.querySelector('.article__title').textContent = article.title;
    const dateElement = clone.querySelector('.article__date');
    dateElement.textContent = formattedDate;
    dateElement.setAttribute('datetime', article.date);

    const saveBtn = clone.querySelector('.article__save-btn');
    saveBtn.dataset.articleId = article.id;

    const img = clone.querySelector('.article__image');
    if (article.image) {
        img.src = article.image;
        img.alt = article.title;
        img.style.display = 'block';
    }

    clone.querySelector('.article__content').innerHTML =
        article.content || '<p>Содержание статьи отсутствует.</p>';

    const loadingElement = container.querySelector('.article-loading');
    if (loadingElement) {
        loadingElement.remove();
    }

    container.prepend(clone);

    const actionsSection = document.querySelector('.article__actions');
    if (actionsSection) {
        const likeCount = actionsSection.querySelector('.actions__button--like .actions__count');
        const commentCount = actionsSection.querySelector('.actions__button--comment .actions__count');

        if (likeCount) likeCount.textContent = article.likes || 0;
        if (commentCount) commentCount.textContent = article.comments || 0;
    }

    setTimeout(() => {
        initUIHandlers()
    }, 100);
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAndDisplayArticle);
} else {
    loadAndDisplayArticle();
}