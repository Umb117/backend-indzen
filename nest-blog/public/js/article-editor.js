function articleEditorInit() {
    const fileInput = document.createElement('input');
    fileInput.setAttribute('type', 'file');
    fileInput.setAttribute('accept', 'image/*');

    const quill = new Quill('#editor', {
        theme: 'snow',
        modules: {
            toolbar: {
                container: [
                    ['bold', 'italic', 'underline'],
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    ['link', 'image'],
                    ['clean']
                ],
                handlers: {
                    image: () => {
                        fileInput.click();
                    }
                }
            }
        },
        placeholder: 'Начните писать статью здесь...'
    });

    fileInput.onchange = async () => {
        const file = fileInput.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Ошибка загрузки');

            const data = await response.text();
            console.log('Получена ссылка на фото:', data);
            const range = quill.getSelection();

            quill.insertEmbed(range.index, 'image', data);
        } catch (err) {
            console.error('S3 Upload Error:', err);
            alert('Не удалось загрузить изображение');
        }
    };


    const articleForm = document.getElementById('articleForm');


    articleForm.addEventListener('submit', function(e) {
      if (document.getElementById('articleTitle').value.trim() === '') {
          e.preventDefault();
          alert('Пожалуйста, введите заголовок статьи');
          return;
      }

      if (quill.getText().trim().length < 10) {
          e.preventDefault();
          alert('Содержание статьи должно быть не менее 10 символов');
          return;
      }

      const contentInput = document.getElementById('articleContent');
      contentInput.value = quill.root.innerHTML;

      console.log('Форма отправляется на сервер...');
});
}

function saveArticle(articleData) {
    try {
        let articles = JSON.parse(localStorage.getItem('userArticles')) || [];

        articles.unshift(articleData);

        if (articles.length > 50) {
            articles = articles.slice(0, 50);
        }

        localStorage.setItem('userArticles', JSON.stringify(articles));
        return articleData.id;
    } catch (error) {
        console.error('Ошибка сохранения статьи:', error);
        alert('Ошибка при сохранении статьи. Попробуйте еще раз.');
        return null;
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        articleEditorInit();
    });
} else {
    articleEditorInit()
}
