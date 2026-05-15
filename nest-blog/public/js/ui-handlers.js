export function initUIHandlers() {
    setupLikeButtons();
    setupCommentButtons();
}

export function setupLikeButtons() {
    const likeButtons = document.querySelectorAll('.actions__button--like');
    likeButtons.forEach(button => {
        button.replaceWith(button.cloneNode(true));
    });

    document.querySelectorAll('.actions__button--like').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const countElement = this.querySelector('.actions__count');
            if (!countElement) return;

            let count = parseInt(countElement.textContent) || 0;

            if (this.classList.contains('liked')) {
                count--;
                this.classList.remove('liked');
            } else {
                count++;
                this.classList.add('liked');
            }

            countElement.textContent = count;

            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

export function setupCommentButtons() {
    document.querySelectorAll('.actions__button--comment').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const articleCard = this.closest('.article-card');
            if (articleCard && articleCard.dataset.articleId) {
                window.location.href = `/article/${articleCard.dataset.articleId}`;
            } else {
                const commentsSection = document.querySelector('.comments-section');
                if (commentsSection) {
                    commentsSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}