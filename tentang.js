// ==== tentang.js ====

// Ambil semua paper
const papers = document.querySelectorAll('.paper');
let currentIndex = 0;

// Ambil tombol Next / Previous dari masing-masing paper
const btnNext = document.querySelector('#paper-lb .btn-next');
const btnPrev = document.querySelector('#paper-sejarah .btn-prev');

// Fungsi untuk menampilkan paper sesuai index
function showPaper(index) {
    papers.forEach((paper, i) => {
        if (i === index) {
            paper.classList.add('active');
        } else {
            paper.classList.remove('active');
        }
    });
}

// Animasi pindah ke paper berikutnya
function slideNext() {
    if (currentIndex < papers.length - 1) {
        const currentPaper = papers[currentIndex];
        const nextPaper = papers[currentIndex + 1];

        // Animasi keluar currentPaper
        currentPaper.style.transition = 'all 0.6s ease';
        currentPaper.style.transform = 'translateX(-50px)';
        currentPaper.style.opacity = '0';

        setTimeout(() => {
            currentIndex++;
            showPaper(currentIndex);

            // Animasi masuk nextPaper
            nextPaper.style.transform = 'translateX(50px)';
            nextPaper.style.opacity = '0';

            setTimeout(() => {
                nextPaper.style.transition = 'all 0.6s ease';
                nextPaper.style.transform = 'translateX(0)';
                nextPaper.style.opacity = '1';
            }, 50);
        }, 300);
    }
}

// Animasi pindah ke paper sebelumnya
function slidePrev() {
    if (currentIndex > 0) {
        const currentPaper = papers[currentIndex];
        const prevPaper = papers[currentIndex - 1];

        // Animasi keluar currentPaper
        currentPaper.style.transition = 'all 0.6s ease';
        currentPaper.style.transform = 'translateX(50px)';
        currentPaper.style.opacity = '0';

        setTimeout(() => {
            currentIndex--;
            showPaper(currentIndex);

            // Animasi masuk prevPaper
            prevPaper.style.transform = 'translateX(-50px)';
            prevPaper.style.opacity = '0';

            setTimeout(() => {
                prevPaper.style.transition = 'all 0.6s ease';
                prevPaper.style.transform = 'translateX(0)';
                prevPaper.style.opacity = '1';
            }, 50);
        }, 300);
    }
}

// Pasang event listener
btnNext.addEventListener('click', slideNext);
btnPrev.addEventListener('click', slidePrev);

// Inisialisasi paper pertama
showPaper(currentIndex);
