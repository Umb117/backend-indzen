(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        const commentForm = document.getElementById('commentForm');
        const commentsList = document.getElementById('commentsList');
        const commentTemplate = document.getElementById('commentTemplate');
        const emptyState = document.getElementById('commentsEmptyState');
        
        loadComments().then();
        setupFormValidation();

        async function loadComments() {
            const articleId = window.location.pathname.split('/').pop();

            try {
                const response = await fetch(`/api/comments?articleId=${articleId}`);
                const comments = await response.json();

                commentsList.innerHTML = '';
                if (comments.length === 0) {
                    showEmptyState();
                    return;
                }

                hideEmptyState();
                comments.forEach(comment => renderComment(comment));
                updateCommentCount(comments.length);
            } catch (e) {
                console.error('Ошибка загрузки комментариев', e);
            }
        }

        // public/js/comments.js

async function addComment() {
    const commentForm = document.getElementById('commentForm');
    const container = document.getElementById('userArticleContainer');
    
    const articleId = container.dataset.articleId;
    const authorId = container.dataset.mockUserId; 
    
    const textarea = commentForm.querySelector('textarea[name="commentText"]');
    
    const payload = {
        content: textarea.value.trim(),
        authorId: authorId,
        articleId: articleId
    };

        try {
            const response = await fetch('/comments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok)
                textarea.value = '';
                location.reload();
            } else {
                const err = await response.json();
                alert('Ошибка: ' + err.message);
            }
        } catch (e) {
            console.error(e);
            alert('Не удалось отправить комментарий');
        }
   }

        function setupFormValidation() {
            commentForm.addEventListener('submit', function(e) {
                e.preventDefault();

                if (validateForm()) {
                    addComment();
                }
            });

            const inputs = commentForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });

                input.addEventListener('input', function() {
                    clearFieldError(this);
                });
            });
        }

        function validateField(field) {
            const value = field.value.trim();
            let isValid = true;
            let errorMessage = '';

            switch(field.type) {
                case 'text':
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Имя должно содержать минимум 2 символа';
                    }
                    break;
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Введите корректный email';
                    }
                    break;
                case 'textarea':
                    if (value.length < 10) {
                        isValid = false;
                        errorMessage = 'Комментарий должен содержать минимум 10 символов';
                    }
                    break;
            }

            if (!isValid) {
                showFieldError(field, errorMessage);
            } else {
                clearFieldError(field);
            }

            return isValid;
        }

        function validateForm() {
            const fields = commentForm.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            fields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        function showFieldError(field, message) {
            clearFieldError(field);
            field.classList.add('error');

            const errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.textContent = message;
            field.parentNode.appendChild(errorElement);
        }

        function clearFieldError(field) {
            field.classList.remove('error');
            const existingError = field.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
        }

        function renderComment(commentData) {
            const commentElement = commentTemplate.content.cloneNode(true);
            const comment = commentElement.querySelector('.comment');

            comment.setAttribute('data-comment-id', commentData.id);
            comment.querySelector('.comment__name').textContent = commentData.userName;
            comment.querySelector('.comment__text').textContent = commentData.commentText;

            const date = new Date(commentData.date);
            const dateString = date.toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            comment.querySelector('.comment__date').textContent = commentData.isEdited ?
                `Изменено: ${dateString}` : dateString;

            const editBtn = comment.querySelector('.comment__edit-btn');
            const deleteBtn = comment.querySelector('.comment__delete-btn');

            editBtn.addEventListener('click', () => editComment(commentData.id));
            deleteBtn.addEventListener('click', () => deleteComment(commentData.id));

            commentsList.appendChild(commentElement);
        }

        async function editComment(commentId) {
            const newText = prompt('Редактировать комментарий:');
            if (!newText || newText.trim().length < 10) return;

            try {
                const response = await fetch(`/api/comments/${commentId}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ content: newText.trim() })
                });
                if (response.ok) await loadComments();
            } catch (e) {
                console.error('Ошибка при правке');
            }
        }

        async function deleteComment(commentId) {
            if (!confirm('Удалить этот комментарий?')) return;

            try {
                await fetch(`/api/comments/${commentId}`, { method: 'DELETE' });
                await loadComments();
            } catch (e) {
                console.error('Ошибка при удалении');
            }
        }

        function showEmptyState() {
            if (emptyState) {
                emptyState.style.display = 'block';
            }
            if (commentsList) {
                commentsList.style.display = 'none';
            }
        }

        function hideEmptyState() {
            if (emptyState) {
                emptyState.style.display = 'none';
            }
            if (commentsList) {
                commentsList.style.display = 'block';
            }
        }

        function updateCommentCount(count) {
            const totalComments = count !== undefined ? count : document.querySelectorAll('.comment').length;
            const commentCountElements = document.querySelectorAll('.actions__button--comment .actions__count');

            commentCountElements.forEach(element => {
                element.textContent = totalComments;
            });
        }
    });
})();
