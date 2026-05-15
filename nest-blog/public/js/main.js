import { setupLikeButtons, setupCommentButtons } from './ui-handlers.js';

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        highlightActiveNavItem();
        setupLikeButtons();
        setupCommentButtons();

        setTimeout(() => {
            setupLikeButtons();
        }, 500);
    });


    function highlightActiveNavItem() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.sidebar__link, .mobile-nav__link');

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');

            const currentPage = getPageIdFromPath(currentPath);
            const linkPage = getPageIdFromPath(linkHref);

            if (currentPage === linkPage) {
                link.classList.add('nav-link--active');
            }
        });
    }

    function getPageIdFromPath(path) {
        if (!path) return '';

        if (path === '/' || path === '') {
        return 'index';
        }

        const cleanPath = path.startsWith('/') ? path.substring(1) : path;
        const filename = cleanPath.split('/')[0];

         return filename || 'index';
    }
})();
