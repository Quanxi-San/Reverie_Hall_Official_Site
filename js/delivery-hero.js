(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var hero = document.getElementById('dishHero');
        var heroImage = document.getElementById('heroImage');
        var heroTitle = document.getElementById('heroTitle');
        var heroDesc = document.getElementById('heroDesc');
        var heroIngredients = document.getElementById('heroIngredients');
        var heroKbju = document.getElementById('heroKbju');
        var heroPrice = document.getElementById('heroPrice');

        var cards = document.querySelectorAll('.menu-card');

        var cartItems = document.querySelector('.cart-items');
        var cartEmpty = document.querySelector('.cart-empty');
        var cartTotal = document.querySelector('.cart-total-price');
        var checkoutButton = document.querySelector('.cart-checkout-btn');

        var checkoutSection = document.querySelector('.checkout-section');
        var checkoutForm = document.querySelector('.checkout-form');

        var cart = new Map();

        function formatPrice(price) {
            return price.toLocaleString('ru-RU') + ' ₽';
        }

        function getPrice(card) {
            var button = card.querySelector('.menu-card__add-btn');
            var price = button ? button.getAttribute('data-price') : '';

            if (!price) {
                price = card.getAttribute('data-price') || '0';
            }

            return Number(String(price).replace(/[^\d]/g, '')) || 0;
        }

        function getProductData(card) {
            var nameElement = card.querySelector('.menu-card__name');

            return {
                title: card.getAttribute('data-title') ||
                    (nameElement ? nameElement.textContent.trim() : 'Dish'),
                price: getPrice(card)
            };
        }

        function fillHero(card) {
            if (!hero) return;

            var title = card.getAttribute('data-title') || '';
            var desc = card.getAttribute('data-desc') || '';
            var ingredients = card.getAttribute('data-ingredients') || '';
            var kbju = card.getAttribute('data-kbju') || '';
            var price = card.getAttribute('data-price') || '';
            var img = card.getAttribute('data-img') || '';

            if (heroTitle) {
                heroTitle.textContent = title;
            }

            if (heroDesc) {
                heroDesc.textContent = desc;
            }

            if (heroPrice) {
                heroPrice.textContent = price;
            }

            if (heroImage && img) {
                heroImage.src = img;
            }

            if (heroIngredients) {
                heroIngredients.innerHTML = '';

                ingredients.split('|').forEach(function (item) {
                    if (!item.trim()) return;

                    var span = document.createElement('span');
                    span.textContent = '— ' + item.trim();

                    heroIngredients.appendChild(span);
                });
            }

            if (heroKbju) {
                var parts = kbju.split('|');

                var labels = [
                    'Kcal',
                    'Protein',
                    'Fat',
                    'Carbs'
                ];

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

            hero.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function updateCardControls(card, quantity) {
            var addButton = card.querySelector('.menu-card__add-btn');
            var qtyControl = card.querySelector('[data-qty-control]');
            var qtyValue = card.querySelector('.qty-value');

            if (addButton) {
                addButton.hidden = quantity > 0;
            }

            if (qtyControl) {
                qtyControl.hidden = quantity === 0;
            }

            if (qtyValue) {
                qtyValue.textContent = quantity || 1;
            }
        }

        function renderCart() {
            if (!cartItems || !cartTotal) return;

            cartItems.innerHTML = '';

            var total = 0;
            var count = 0;

            cart.forEach(function (item, card) {
                var itemTotal = item.price * item.quantity;

                total += itemTotal;
                count += item.quantity;

                var row = document.createElement('div');
                row.className = 'cart-item';

                var info = document.createElement('div');
                info.className = 'cart-item__info';

                var name = document.createElement('span');
                name.className = 'cart-item__name';
                name.textContent = item.title + ' × ' + item.quantity;

                var right = document.createElement('div');
                right.className = 'cart-item__right';

                var price = document.createElement('span');
                price.className = 'cart-item__price';
                price.textContent = formatPrice(itemTotal);

                var removeButton = document.createElement('button');
                removeButton.className = 'cart-item__remove';
                removeButton.type = 'button';
                removeButton.textContent = '×';
                removeButton.setAttribute('aria-label', 'Remove item');

                removeButton.addEventListener('click', function () {
                    cart.delete(card);

                    updateCardControls(card, 0);
                    renderCart();
                });

                info.appendChild(name);

                right.appendChild(price);
                right.appendChild(removeButton);

                row.appendChild(info);
                row.appendChild(right);

                cartItems.appendChild(row);
            });

            cartTotal.textContent = formatPrice(total);

            if (cartEmpty) {
                cartEmpty.hidden = count > 0;
            }

            if (checkoutButton) {
                checkoutButton.disabled = count === 0;
            }
        }

        function addToCart(card) {
            var item = cart.get(card);

            if (item) {
                item.quantity += 1;
            } else {
                var product = getProductData(card);

                cart.set(card, {
                    title: product.title,
                    price: product.price,
                    quantity: 1
                });
            }

            updateCardControls(card, cart.get(card).quantity);

            renderCart();
        }

        function changeQuantity(card, change) {
            var item = cart.get(card);

            if (!item) return;

            item.quantity += change;

            if (item.quantity <= 0) {
                cart.delete(card);

                updateCardControls(card, 0);
            } else {
                updateCardControls(card, item.quantity);
            }

            renderCart();
        }

        cards.forEach(function (card) {
            var addButton = card.querySelector('.menu-card__add-btn');
            var plusButton = card.querySelector('.qty-plus');
            var minusButton = card.querySelector('.qty-minus');

            card.addEventListener('click', function (e) {
                if (e.target.closest('.menu-card__actions')) {
                    return;
                }

                fillHero(card);
            });

            if (addButton) {
                addButton.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();

                    addToCart(card);
                });
            }

            if (plusButton) {
                plusButton.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();

                    changeQuantity(card, 1);
                });
            }

            if (minusButton) {
                minusButton.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();

                    changeQuantity(card, -1);
                });
            }
        });

        if (checkoutButton && checkoutSection) {
            checkoutButton.addEventListener('click', function () {
                if (cart.size === 0) return;

                checkoutSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        }

        if (checkoutForm) {
            checkoutForm.addEventListener('submit', function (e) {
                e.preventDefault();

                if (cart.size === 0) {
                    alert('Your cart is empty.');
                    return;
                }

                if (!checkoutForm.checkValidity()) {
                    checkoutForm.reportValidity();
                    return;
                }
            });
        }

        renderCart();
    });
})();