
const messages = [
    "hai kenalin nama asli gue Karin, tapi orang-orang manggil gue Kalin",
    "kenapa kalin ? karna gue cadel",
    "gue cewek tinggi, tinggi gue di atas 170 cm",
    "gue suka olahraga, terutama basket, lari, dan badminton",
    "gue juga suka gambar dan ngelukis pemandangan secara on the spot",
    "gue suka banget pantai, apalagi hunting sunrise",
    "gue juga suka nyolong lengkeng sama telur MBG",
    "dan kata temen-temen gue, gue aneh karena suka makan anggur yang dikupasin 😹💖"
];


let i = 0;

function nextPopup() {
    i++;
    if (i < messages.length) {
        document.getElementById("popupText").innerText = messages[i];
    } else {
        // Menyembunyikan popup dan menampilkan halaman pertanyaan
        document.getElementById("popup").classList.remove("active");
        document.getElementById("questionPage").classList.add("active");
    }
}

// Fungsi untuk memindahkan tombol "Tidak"
function moveNoBtn() {
    const btn = document.getElementById("noBtn");
    const x = Math.random() * window.innerWidth * 0.8;
    const y = Math.random() * window.innerHeight * 0.8;
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

// Fungsi untuk melanjutkan ke halaman galeri
function goToGallery() {
    document.getElementById("questionPage").classList.remove("active");
    document.getElementById("galleryPage").classList.add("active");
}

// Fungsi untuk otomatis memindahkan galeri ke gambar berikutnya (slide)
const gallery = document.querySelector(".gallery");
let currentIndex = 0;

function autoSlide() {
    const images = gallery.querySelectorAll("img");
    const totalImages = images.length;

    // Slide ke gambar berikutnya
    currentIndex++;

    if (currentIndex >= totalImages) {
        currentIndex = 0; // Kembali ke gambar pertama setelah mencapai yang terakhir
    }

    // Memindahkan posisi galeri untuk menampilkan gambar selanjutnya
    gallery.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Menggunakan setInterval untuk memicu auto-slide setiap 3 detik
let slideInterval = setInterval(autoSlide, 3000);

// Jika kamu ingin menghentikan slide, kamu bisa menggunakan:
// clearInterval(slideInterval);
