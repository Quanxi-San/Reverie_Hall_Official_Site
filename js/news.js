document.addEventListener('DOMContentLoaded', function () {
    var cards = document.querySelectorAll('.news-card');
    var filterButtons = document.getElementById('filterButtons');
    var filterSection = document.getElementById('newsFilter');
    var filterToggle = document.getElementById('filterToggle');

    var topics = [];
    cards.forEach(function (card) {
        card.getAttribute('data-topics').split(',').forEach(function (t) {
            t = t.trim();
            if (topics.indexOf(t) === -1) topics.push(t);
        });
    });
    topics.sort();

    function makeButton(label, value, active) {
        var btn = document.createElement('button');
        btn.className = 'news-filter__btn' + (active ? ' active' : '');
        btn.textContent = label;
        btn.setAttribute('data-topic', value);
        filterButtons.appendChild(btn);
    }

    makeButton('All', 'all', true);
    topics.forEach(function (t) {
        makeButton(t.charAt(0).toUpperCase() + t.slice(1), t, false);
    });

    filterToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        filterSection.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
        if (!filterSection.contains(e.target)) {
            filterSection.classList.remove('open');
        }
    });

    filterButtons.addEventListener('click', function (e) {
        var btn = e.target.closest('.news-filter__btn');
        if (!btn) return;

        filterButtons.querySelectorAll('.news-filter__btn').forEach(function (b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');

        var topic = btn.getAttribute('data-topic');

        cards.forEach(function (card) {
            if (topic === 'all') {
                card.style.display = '';
                return;
            }
            var cardTopics = card.getAttribute('data-topics').split(',').map(function (t) {
                return t.trim();
            });
            card.style.display = cardTopics.indexOf(topic) > -1 ? '' : 'none';
        });

        filterSection.classList.remove('open');
    });

    var form = document.getElementById('newsletterForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            form.reset();
        });
    }
});