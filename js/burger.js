(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var burgerToggle = document.getElementById('burgerToggle');
        var sideMenu = document.getElementById('sideMenu');
        var overlay = document.getElementById('sideMenuOverlay');
        var closeBtn = document.getElementById('sideMenuClose');

        if (!burgerToggle || !sideMenu || !overlay || !closeBtn) {
            return;
        }

        var isOpen = false;

        function openMenu() {
            if (isOpen) return;
            isOpen = true;
            sideMenu.classList.add('is-open');
            overlay.classList.add('is-visible');
            burgerToggle.classList.add('is-active');
            burgerToggle.setAttribute('aria-expanded', 'true');
            sideMenu.setAttribute('aria-hidden', 'false');
            document.body.classList.add('menu-open');
        }

        function closeMenu() {
            if (!isOpen) return;
            isOpen = false;
            sideMenu.classList.remove('is-open');
            overlay.classList.remove('is-visible');
            burgerToggle.classList.remove('is-active');
            burgerToggle.setAttribute('aria-expanded', 'false');
            sideMenu.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('menu-open');
        }

        burgerToggle.addEventListener('click', function () {
            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        closeBtn.addEventListener('click', closeMenu);
        overlay.addEventListener('click', closeMenu);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen) {
                closeMenu();
            }
        });

        var menuLinks = sideMenu.querySelectorAll('a');
        menuLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                closeMenu();
            });
        });
    });
})();