// Navigasi tombol otomatis
function gotoPage(page) {
    window.location.href = page;
}


// Tombol tanda tanya → halaman tentang
document.addEventListener("DOMContentLoaded", () => {
    const helpIcon = document.getElementById("help-icon");

    if (helpIcon) {
        helpIcon.addEventListener("click", () => {
            window.location.href = "tentang.html";
        });
    }
});
