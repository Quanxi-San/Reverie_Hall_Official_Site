(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var hero = document.getElementById('dishHero');
        if (!hero) return;

        var heroImage = document.getElementById('heroImage');
        var heroTitle = document.getElementById('heroTitle');
        var heroDesc = document.getElementById('heroDesc');
        var heroIngredients = document.getElementById('heroIngredients');
        var heroKbju = document.getElementById('heroKbju');
        var heroPrice = document.getElementById('heroPrice');

        var cards = document.querySelectorAll('.menu-card');
        if (!cards.length) return;

        function fillHero(card) {
            var title = card.getAttribute('data-title') || '';
            var desc = card.getAttribute('data-desc') || '';
            var ingredients = card.getAttribute('data-ingredients') || '';
            var kbju = card.getAttribute('data-kbju') || '';
            var price = card.getAttribute('data-price') || '';
            var img = card.getAttribute('data-img') || '';

            if (heroTitle) heroTitle.textContent = title;
            if (heroDesc) heroDesc.textContent = desc;
            if (heroPrice) heroPrice.textContent = price;
            if (heroImage && img) heroImage.src = img;

            if (heroIngredients) {
                heroIngredients.innerHTML = '';
                if (ingredients) {
                    ingredients.split('|').forEach(function (item) {
                        var span = document.createElement('span');
                        span.textContent = '— ' + item.trim();
                        heroIngredients.appendChild(span);
                    });
                }
            }

            if (heroKbju) {
                var parts = kbju.split('|');
                var labels = ['Kcal', 'Protein', 'Fat', 'Carbs'];
                var values = [
                    parts[0] || '0',
                    (parts[1] || '0') + ' g',
                    (parts[2] || '0') + ' g',
                    (parts[3] || '0') + ' g'
                ];
                heroKbju.innerHTML = '';
                for (var i = 0; i < 4; i++) {
                    var div = document.createElement('div');
                    var label = document.createElement('span');
                    label.className = 'kbju-label';
                    label.textContent = labels[i];
                    var value = document.createElement('span');
                    value.className = 'kbju-value';
                    value.textContent = values[i];
                    div.appendChild(label);
                    div.appendChild(value);
                    heroKbju.appendChild(div);
                }
            }

            hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        cards.forEach(function (card) {
            card.addEventListener('click', function (e) {
                if (e.target.closest('.menu-card__actions')) return;
                fillHero(card);
            });
        });
    });
})();