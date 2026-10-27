const DATA_URL = 'weapons.json';

let productsData = [];

async function loadProduct() {
    const response = await fetch(DATA_URL);
    productsData = await response.json();
    renderProductsList(productsData);
}

function renderProductsList(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('article');
        card.className = 'tactical-box weapon-card';

        const imgBox = document.createElement('div');
        imgBox.className = 'weapon-img-box';
        const img = document.createElement('img');
        img.src = 'img/weapons/' + product.image;
        img.alt = product.name;
        imgBox.appendChild(img);

        const label = document.createElement('span');
        label.className = 'box-label';
        label.textContent = product.name;

        const title = document.createElement('h3');
        title.textContent = product.name;

        const desc = document.createElement('p');
        desc.className = 'weapon-desc';
        desc.textContent = product.description;

        const price = document.createElement('span');
        price.className = 'box-label';
        price.textContent = `${product.price.toLocaleString()} CR`;

        card.appendChild(imgBox);
        card.appendChild(label);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(price);

        card.addEventListener('click', () => showProductDetail(product.id));

        grid.appendChild(card);
    });
}

function showProductDetail(product_id) {
    const product = productsData.find(p => p.id === product_id);
    if (!product) return;

    const detailCard = document.getElementById('detail-card');

    const img = document.createElement('img');
    img.src = 'img/weapons/' + product.image;
    img.alt = product.name;
    img.className = 'detail-img';

    const name = document.createElement('h2');
    name.textContent = product.name;

    const desc = document.createElement('p');
    desc.className = 'detail-desc';
    desc.textContent = product.description;

    const specsTitle = document.createElement('span');
    specsTitle.className = 'box-label';
    specsTitle.textContent = 'ХАРАКТЕРИСТИКИ // SPECS';

    const specsList = document.createElement('ul');
    specsList.className = 'detail-specs';

    Object.entries(product.specs).forEach(([key, value]) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = key + ':';
        li.appendChild(strong);
        li.appendChild(document.createTextNode(' ' + value));
        specsList.appendChild(li);
    });

    detailCard.innerHTML = '';
    detailCard.appendChild(img);
    detailCard.appendChild(name);
    detailCard.appendChild(desc);
    detailCard.appendChild(specsTitle);
    detailCard.appendChild(specsList);

    document.getElementById('detail-section').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', loadProduct);

const closeBtn = document.getElementById('close-btn');
const detailSection = document.getElementById('detail-section');

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        detailSection.classList.add('hidden');
    });
}

if (detailSection) {
    detailSection.addEventListener('click', (event) => {
        if (event.target === detailSection) {
            detailSection.classList.add('hidden');
        }
    });
}
