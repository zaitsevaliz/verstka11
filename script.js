const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search-input');
const tabs = document.getElementById('tabs');
const counter = document.getElementById('counter');
const banner = document.getElementById('banner');
const themeBtn = document.getElementById('theme-btn');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalCategory = document.getElementById('modal-category');

let categoryList = [];
let activeFilter = 'all';

function updateCounter() {
    counter.textContent = 'Артефактов: ' + gallery.children.length;
}

function showBanner(text) {
    banner.textContent = text;
    banner.classList.add('show');
    setTimeout(function() {
        banner.classList.remove('show');
    }, 2000);
}

function addTab(category) {
    if (!categoryList.includes(category)) {
        categoryList.push(category);
        const tab = document.createElement('div');
        tab.classList.add('tab');
        tab.textContent = category;
        tab.dataset.category = category;
        tab.addEventListener('click', function() {
            activeFilter = category;
            document.querySelectorAll('.tab').forEach(function(t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');
            filterCards();
        });
        tabs.appendChild(tab);
    }
}

function filterCards() {
    const searchValue = searchInput.value.toLowerCase();
    for (let i = 0; i < gallery.children.length; i++) {
        const card = gallery.children[i];
        const category = card.dataset.category.toLowerCase();
        const matchesSearch = category.includes(searchValue);
        const matchesTab = activeFilter === 'all' || card.dataset.category === activeFilter;
        if (matchesSearch && matchesTab) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    }
}

addBtn.addEventListener('click', function() {
    const title = titleInput.value.trim();
    const category = categoryInput.value.trim();
    const image = imageInput.value.trim();

    if (!title || !image) {
        showBanner('Заполните название и URL изображения');
        return;
    }

    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.category = category || 'Без категории';

    const img = document.createElement('img');
    img.src = image;
    img.alt = title;

    const h3 = document.createElement('h3');
    h3.textContent = title;

    const p = document.createElement('p');
    p.textContent = category || 'Без категории';

    const buttons = document.createElement('div');
    buttons.classList.add('card-buttons');

    const favBtn = document.createElement('button');
    favBtn.classList.add('fav-btn');
    favBtn.textContent = '★';
    favBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        if (card.classList.contains('favorite')) {
            card.classList.remove('favorite');
        } else {
            card.classList.add('favorite');
        }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        card.remove();
        updateCounter();
    });

    buttons.appendChild(favBtn);
    buttons.appendChild(deleteBtn);

    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(buttons);

    card.addEventListener('mouseover', function() {
        card.classList.add('hovered');
    });
    card.addEventListener('mouseout', function() {
        card.classList.remove('hovered');
    });

    card.addEventListener('click', function() {
        modalImg.src = image;
        modalTitle.textContent = title;
        modalCategory.textContent = category || 'Без категории';
        modal.classList.add('show');
    });

    gallery.appendChild(card);

    addTab(category || 'Без категории');

    titleInput.value = '';
    categoryInput.value = '';
    imageInput.value = '';

    updateCounter();
    filterCards();
});

searchInput.addEventListener('input', function() {
    filterCards();
});

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
});

modalClose.addEventListener('click', function() {
    modal.classList.remove('show');
});

modal.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        modal.classList.remove('show');
    }
});