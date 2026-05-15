const eventSource = new EventSource('/events/stream');

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) {
        const newNotification = document.createElement('div');
        newNotification.id = 'notification';
        newNotification.className = `notification alert alert-${type}`;
        newNotification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            display: none;
            min-width: 300px;
            padding: 15px;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        document.body.appendChild(newNotification);
    }
    
    const notif = document.getElementById('notification');
    notif.className = `notification alert alert-${type}`;
    notif.textContent = message;
    notif.style.display = 'block';
    
    setTimeout(() => {
        notif.style.display = 'none';
    }, 5000);
}

eventSource.addEventListener('article_created', (event) => {
    const data = JSON.parse(event.data);
    showNotification(`Новая статья: "${data.data.title}"`, 'success');
});

eventSource.addEventListener('article_updated', (event) => {
    const data = JSON.parse(event.data);
    showNotification(`татья обновлена: "${data.data.title}"`, 'info');
});

eventSource.addEventListener('article_deleted', (event) => {
    const data = JSON.parse(event.data);
    showNotification(`татья удалена`, 'warning');
});

eventSource.addEventListener('channel_created', (event) => {
    const data = JSON.parse(event.data);
    showNotification(`Новый канал: "${data.data.name}"`, 'success');
});

eventSource.addEventListener('comment_created', (event) => {
    const data = JSON.parse(event.data);
    showNotification(`Новый комментарий к статье`, 'info');
});

eventSource.onerror = (error) => {
    console.error('SSE error:', error);
    showNotification('Ошибка подключения к серверу событий', 'danger');

    setTimeout(() => {
        console.log('Reconnecting to SSE...');
    }, 5000);
};

eventSource.onopen = () => {
    console.log('SSE connection established');
};

const style = document.createElement('style');
style.textContent = `
    .notification {
        animation: slideIn 0.3s ease-out;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .alert-success {
        background-color: #d4edda;
        border-color: #c3e6cb;
        color: #155724;
    }
    
    .alert-info {
        background-color: #d1ecf1;
        border-color: #bee5eb;
        color: #0c5460;
    }
    
    .alert-warning {
        background-color: #fff3cd;
        border-color: #ffeeba;
        color: #856404;
    }
    
    .alert-danger {
        background-color: #f8d7da;
        border-color: #f5c6cb;
        color: #721c24;
    }
`;
document.head.appendChild(style);
