const DATA_URL = '../logic/weapons.json';
const STORAGE_KEY = 'cod_saved_weapons';

let weaponsData = [];

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

async function fetchWeapons() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored !== '[]') {
        weaponsData = JSON.parse(stored);
        renderWeaponsList(weaponsData);
    } else {
        const response = await fetch(DATA_URL);
        weaponsData = await response.json();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(weaponsData));
        renderWeaponsList(weaponsData);
    }
}

function renderWeaponsList(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    products.forEach(weapon => {
        const card = document.createElement('article');
        card.className = 'tactical-box weapon-card';

        const imgBox = document.createElement('div');
        imgBox.className = 'weapon-img-box';
        const img = document.createElement('img');
        img.src = '../media/images/weapons/' + weapon.image;
        img.alt = weapon.name;
        imgBox.appendChild(img);

        const label = document.createElement('span');
        label.className = 'box-label';
        label.textContent = weapon.name;

        const title = document.createElement('h3');
        title.textContent = weapon.name;

        const price = document.createElement('span');
        price.className = 'box-label';
        price.textContent = `${weapon.price.toLocaleString()} CR`;

        card.appendChild(imgBox);
        card.appendChild(label);
        card.appendChild(title);
        card.appendChild(price);

        const actionsBox = document.createElement('div');
        actionsBox.className = 'weapon-actions';

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'link-badge';
        editBtn.setAttribute('data-action', 'edit');
        editBtn.setAttribute('data-id', weapon.id);
        editBtn.textContent = 'РЕДАКТИРОВАТЬ';

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'link-badge';
        deleteBtn.setAttribute('data-action', 'delete');
        deleteBtn.setAttribute('data-id', weapon.id);
        deleteBtn.textContent = 'УДАЛИТЬ';

        actionsBox.appendChild(editBtn);
        actionsBox.appendChild(deleteBtn);
        card.appendChild(actionsBox);

        card.addEventListener('click', (e) => {
            if (e.target.closest('.link-badge') || e.target.closest('button')) {
                return;
            }
            showWeaponDetail(weapon.id);
        });

        grid.appendChild(card);
    });
}

document.getElementById('product-grid').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-action="edit"]');
    const deleteBtn = e.target.closest('[data-action="delete"]');

    if (editBtn) {
        const id = parseInt(editBtn.dataset.id);
        editWeapon(id);
    } else if (deleteBtn) {
        const id = parseInt(deleteBtn.dataset.id);
        deleteWeapon(id);
    }
});

document.getElementById('weaponForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('weaponId').value;
    const name = document.getElementById('weaponName').value;
    const price = parseInt(document.getElementById('weaponPrice').value);
    const image = document.getElementById('weaponImage').value || '../media/images/weapons/weapon-m4.png';
    const caliber = document.getElementById('weaponCaliber').value;
    const damage = document.getElementById('weaponDamage').value;
    const desc = document.getElementById('weaponDesc').value;

    let weapon;

    if (id) {
        weapon = weaponsData.find(w => w.id === parseInt(id));
        if (weapon) {
            weapon.name = name;
            weapon.price = price;
            weapon.image = image;
            weapon.description = desc;
            weapon.specs = {
                'Калибр': caliber,
                'Урон': damage,
                'Точность': '',
                'Мобильность': '',
                'Магазин': ''
            };
        }
    } else {
        const newId = Math.max(...weaponsData.map(w => w.id), 0) + 1;
        weapon = {
            id: newId,
            name: name,
            price: price,
            image: image,
            description: desc,
            specs: {
                'Калибр': caliber,
                'Урон': damage,
                'Точность': '',
                'Мобильность': '',
                'Магазин': ''
            }
        };
        weaponsData.unshift(weapon);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(weaponsData));
    renderWeaponsList(weaponsData);

    document.getElementById('weaponForm').reset();
    document.getElementById('weaponId').value = '';
    document.getElementById('submitBtn').textContent = 'ДОБАВИТЬ В АРСЕНАЛ';
    document.getElementById('cancelBtn').style.display = 'none';
});

function editWeapon(id) {
    const weapon = weaponsData.find(w => w.id === id);
    if (!weapon) return;

    document.getElementById('weaponId').value = weapon.id;
    document.getElementById('weaponName').value = weapon.name;
    document.getElementById('weaponPrice').value = weapon.price;
    document.getElementById('weaponImage').value = weapon.image;
    document.getElementById('weaponCaliber').value = weapon.specs ? weapon.specs['Калибр'] : '';
    document.getElementById('weaponDamage').value = weapon.specs ? weapon.specs['Урон'] : '';
    document.getElementById('weaponDesc').value = weapon.description;

    document.getElementById('submitBtn').textContent = 'СОХРАНИТЬ ИЗМЕНЕНИЯ';
    document.getElementById('cancelBtn').style.display = 'inline-block';
}

function deleteWeapon(id) {
    if (confirm('Удалить это оружие из арсенала?')) {
        weaponsData = weaponsData.filter(w => w.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(weaponsData));
        renderWeaponsList(weaponsData);
    }
}

document.getElementById('resetStorageBtn').addEventListener('click', (e) => {
    if (confirm('Сбросить базу данных до оригинального состояния?')) {
        localStorage.removeItem(STORAGE_KEY);
        weaponsData = [];
        fetch(DATA_URL).then(res => res.json()).then(data => {
            weaponsData = data;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(weaponsData));
            renderWeaponsList(weaponsData);
        });
    }
});

function showWeaponDetail(weaponId) {
    const weapon = weaponsData.find(w => w.id === weaponId);
    if (!weapon) return;

    const detailCard = document.getElementById('detail-card');
    detailCard.innerHTML = '';

    const img = document.createElement('img');
    img.src = '../media/images/weapons/' + weapon.image;
    img.alt = weapon.name;
    img.className = 'detail-img';
    detailCard.appendChild(img);

    const name = document.createElement('h2');
    name.textContent = weapon.name;
    detailCard.appendChild(name);

    const desc = document.createElement('p');
    desc.className = 'detail-desc';
    desc.textContent = weapon.description;
    detailCard.appendChild(desc);

    const specsTitle = document.createElement('span');
    specsTitle.className = 'box-label';
    specsTitle.textContent = 'ХАРАКТЕРИСТИКИ // SPECS';
    detailCard.appendChild(specsTitle);

    const specsList = document.createElement('ul');
    specsList.className = 'detail-specs';

    const specsOrder = ['Калибр', 'Урон', 'Точность', 'Мобильность', 'Магазин'];
    specsOrder.forEach(key => {
        const value = weapon.specs ? weapon.specs[key] : '';
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = key + ':';
        li.appendChild(strong);
        li.appendChild(document.createTextNode(' ' + value));
        specsList.appendChild(li);
    });

    detailCard.appendChild(specsList);

    document.getElementById('detail-section').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', fetchWeapons);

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

const cancelBtn = document.getElementById('cancelBtn');
if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
        document.getElementById('weaponForm').reset();
        document.getElementById('weaponId').value = '';
        document.getElementById('submitBtn').textContent = 'ДОБАВИТЬ В АРСЕНАЛ ->';
        cancelBtn.style.display = 'none';
    });
}