document.body.classList.add('js-enabled');

const startRangeBtn = document.getElementById('start-range-btn');
const aimArena = document.getElementById('aim-arena');
const targetScore = document.getElementById('target-score');
const cursorCoords = document.getElementById('cursor-coords');

let spawnIntervalId = null; // ID активного setInterval (null = полигон выключен)
let score = 0;              // Счёт поражённых целей

const TARGET_SIZE = 40;     // Размер цели в пикселях
const SPAWN_DELAY = 700;    // Интервал спавна целей (мс)
const TARGET_LIFETIME = 2500; // Время жизни цели (мс)
const HIT_REMOVE_DELAY = 150;  // Задержка удаления поражённой цели (мс)

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatCoord(value) {
    return String(value).padStart(3, '0');
}

startRangeBtn.addEventListener('click', function () {
    if (spawnIntervalId === null) {
        spawnIntervalId = setInterval(spawnTarget, SPAWN_DELAY);
        startRangeBtn.textContent = 'ОСТАНОВИТЬ ПОЛИГОН';
        startRangeBtn.classList.add('btn-outline');
    } else {
        clearInterval(spawnIntervalId);
        spawnIntervalId = null;
        startRangeBtn.textContent = 'ЗАПУСТИТЬ ПОЛИГОН';
        startRangeBtn.classList.remove('btn-outline');
    }
});

function spawnTarget() {
    const target = document.createElement('div');
    target.className = 'tactical-target';

    const maxX = aimArena.clientWidth - TARGET_SIZE;
    const maxY = aimArena.clientHeight - TARGET_SIZE;

    target.style.left = getRandomNumber(0, maxX) + 'px';
    target.style.top = getRandomNumber(0, maxY) + 'px';

    target.addEventListener('click', hitTarget);
    target.addEventListener('mouseenter', hitTarget);

    aimArena.appendChild(target);

    setTimeout(function () {
        if (target.parentNode === aimArena) {
            target.remove();
        }
    }, TARGET_LIFETIME);
}

function hitTarget(event) {
    const target = event.currentTarget;

    if (target.classList.contains('hit')) {
        return;
    }

    target.classList.add('hit');
    score++;
    targetScore.textContent = score;

    setTimeout(function () {
        target.remove();
    }, HIT_REMOVE_DELAY);
}

document.addEventListener('mousemove', function (event) {
    cursorCoords.textContent =
        'X: ' + formatCoord(event.clientX) + ' Y: ' + formatCoord(event.clientY);
});

document.addEventListener('keydown', function (event) {
    if (event.code === 'KeyR') {
        score = 0;
        targetScore.textContent = '0';

        targetScore.classList.remove('score-flash');
        void targetScore.offsetWidth;
        targetScore.classList.add('score-flash');
    }
});

const revealBoxes = document.querySelectorAll('.tactical-box');

function revealOnScroll() {
    const triggerPoint = window.innerHeight - 60;

    revealBoxes.forEach(function (box) {
        const boxTop = box.getBoundingClientRect().top;
        if (boxTop < triggerPoint) {
            box.classList.add('revealed');
        }
    });
}

document.addEventListener('scroll', revealOnScroll, { passive: true });

revealOnScroll();
