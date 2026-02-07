
// Fungsi untuk mendeteksi scroll dan memunculkan elemen
function reveal() {
    var reveals = document.querySelectorAll("section");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150; // Jarak munculnya elemen

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Menjalankan fungsi saat scroll
window.addEventListener("scroll", reveal);

// Menambahkan class 'reveal' ke semua section secara otomatis
document.querySelectorAll("section").forEach((section) => {
    section.classList.add("reveal");
});

// Jalankan sekali saat loading untuk mengecek posisi awal
reveal();

// --- MODAL FUNCTIONS ---
function openModal(title, image, description, price) {
    document.getElementById('menuModal').style.display = 'block';
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalImage').src = image;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalPrice').textContent = price.toLocaleString('id-ID');
}

function closeModal() {
    document.getElementById('menuModal').style.display = 'none';
}

// Fungsi untuk modal layanan
function openServicesModal() {
    document.getElementById('servicesModal').style.display = 'block';
}

function closeServicesModal() {
    document.getElementById('servicesModal').style.display = 'none';
}

// Fungsi untuk toggle hamburger menu
function toggleMenu() {
    var menu = document.getElementById('nav-menu');
    menu.classList.toggle('show');
}

// Tutup modal saat diklik di luar konten
window.onclick = function(event) {
    var menuModal = document.getElementById('menuModal');
    var servicesModal = document.getElementById('servicesModal');
    if (event.target == menuModal) {
        menuModal.style.display = 'none';
    }
    if (event.target == servicesModal) {
        servicesModal.style.display = 'none';
    }
}
