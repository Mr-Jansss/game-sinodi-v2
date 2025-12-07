// ==== game.js ====

const cards = document.querySelectorAll('.card');
const selectedCountElem = document.getElementById('selectedCount');
const startBtn = document.getElementById('startBtn');
const outputMain = document.getElementById('outputMain');
const outputMainImg = document.getElementById('outputMainImg');
const outputMainText = document.getElementById('outputMainText');
const hasilArea = document.getElementById('hasilArea');
const koki = document.getElementById('koki');
const wajanArea = document.querySelector('.wajan-area');

let selectedCards = [];
const correctIds = [1, 2, 3, 4, 5];
let isCooking = false;

// ==== UTILITY FUNCTIONS ====
function updateSelectedCount() {
    selectedCountElem.textContent = selectedCards.length;
}

function createHistoryItem(success, text) {
    const div = document.createElement('div');
    div.textContent = (success ? '✅ ' : '❌ ') + text;
    hasilArea.prepend(div);
}

// ==== CARD CLICK LOGIC ====
cards.forEach(card => {
    card.addEventListener('click', () => {
        if (isCooking) return;
        const cardId = parseInt(card.getAttribute('data-id'));
        if (!selectedCards.includes(cardId)) {
            selectedCards.push(cardId);
            card.classList.add('selected');
            animateCardToWajan(card);
        } else {
            selectedCards = selectedCards.filter(id => id !== cardId);
            card.classList.remove('selected');
        }
        updateSelectedCount();
    });
});

// ==== ANIMASI KARTU KE WAJAN ====
function animateCardToWajan(card) {
    const rectCard = card.getBoundingClientRect();
    const rectWajan = wajanArea.getBoundingClientRect();

    const dx = rectWajan.left + rectWajan.width/2 - (rectCard.left + rectCard.width/2);
    const dy = rectWajan.top + rectWajan.height/2 - (rectCard.top + rectCard.height/2);

    card.style.position = 'fixed';
    card.style.zIndex = '999';
    card.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
    card.style.transform = `translate(${dx}px, ${dy}px) scale(0.5)`;
    card.style.opacity = '0';

    setTimeout(() => {
        card.style.display = 'none';
    }, 800);
}

// ==== START BUTTON LOGIC ====
startBtn.addEventListener('click', () => {
    if (isCooking) return;
    isCooking = true;
    startBtn.disabled = true;

    // Loading spinner
    const spinner = document.createElement('div');
    spinner.classList.add('spinner');
    spinner.style.position = 'absolute';
    spinner.style.width = '50px';
    spinner.style.height = '50px';
    spinner.style.border = '6px solid #fff';
    spinner.style.borderTop = '6px solid #ffd86b';
    spinner.style.borderRadius = '50%';
    spinner.style.top = wajanArea.getBoundingClientRect().top + window.scrollY + 'px';
    spinner.style.left = wajanArea.getBoundingClientRect().left + wajanArea.offsetWidth/2 - 25 + 'px';
    spinner.style.zIndex = '1000';
    spinner.style.animation = 'spin 1s linear infinite';
    document.body.appendChild(spinner);

    // ==== KOKI GERAK KE SAMPING WAJAN ====
    const kokiRect = koki.getBoundingClientRect();
    const wajanRect = wajanArea.getBoundingClientRect();

    const targetX = wajanRect.left - kokiRect.left - kokiRect.width + 50;
    const targetY = wajanRect.top + wajanRect.height/2 - (kokiRect.top + kokiRect.height/2);

    koki.style.animation = 'none';
    koki.style.transition = 'transform 3s ease-out';
    koki.style.transform = `translate(${targetX}px, ${targetY}px)`;

    // tunggu sampai koki sampai ke wajan
    setTimeout(() => {
        // ==== KOOKI GOYANG SELAMA MEMASAK ====
        let goyangInterval = setInterval(() => {
            const rotateDeg = Math.random() * 6 - 3;
            koki.style.transform = `translate(${targetX}px, ${targetY}px) rotate(${rotateDeg}deg)`;
        }, 400);

        // durasi memasak 4 detik
        setTimeout(() => {
            clearInterval(goyangInterval);
            koki.style.transform = `translate(${targetX}px, ${targetY}px) rotate(0deg)`;
            spinner.remove();

            // ==== HITUNG HASIL ====
            let success = false;
            let outputText = '';
            if (selectedCards.length < 5) {
                outputText = 'Sinoli rusak karena bahan kurang';
            } else if (selectedCards.length > 5) {
                outputText = 'Sinoli rusak karena bahan berlebihan';
            } else {
                success = selectedCards.every(id => correctIds.includes(id));
                outputText = success ? 'Kamu berhasil membuat Sinoli!' : 'Sinoli rusak karena memilih bahan yang salah';
            }

            outputMain.style.display = 'block';
            outputMainImg.src = success ? 'assets/sinoli-berhasil.png' : 'assets/sinoli-rusak.png';
            outputMainText.textContent = outputText;

            createHistoryItem(success, outputText);

            // ==== KOKI KEMBALI KE POJOK BAWAH ====
            koki.style.transition = 'transform 1.2s ease-in';
            koki.style.transform = 'translate(0, 0) rotate(0deg)';

            setTimeout(() => {
                koki.style.animation = 'nafas 3s infinite ease-in-out';
                isCooking = false;
                startBtn.disabled = false;
                resetGame();
            }, 1200);

        }, 2000); // durasi memasak
    }, 1000); // durasi koki ke wajan
});

// ==== RESET GAME ====
function resetGame() {
    selectedCards = [];
    updateSelectedCount();
    cards.forEach(card => {
        card.style.display = 'block';
        card.classList.remove('selected');
        card.style.transform = 'none';
        card.style.opacity = '1';
        card.style.position = 'static';
        card.style.transition = 'none';
        card.style.zIndex = 'auto';
    });
}

// ==== CSS SPINNER ANIMATION ====
const style = document.createElement('style');
style.innerHTML = `
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`;
document.head.appendChild(style);
