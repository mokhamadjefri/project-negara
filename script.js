window.addEventListener('DOMContentLoaded', function () {
    this.setTimeout(function () {
        var loading = document.getElementById('loading');
        var utama = document.getElementById('utama');

        if (utama) utama.style.display = 'block';

        setTimeout(function () {
            if (loading) {
                loading.style.opacity = '0';
            }

            if (utama) {
                utama.classList.add('tampil');
            }

            setTimeout(function () {
                if (loading) loading.style.display = 'none';
            }, 2500);
        }, 2500);
    }, 2500);
});

function lanjutkan() {
    var halPembuka = document.getElementById('hal-pembuka');
    var halTanya = document.getElementById('hal-tanya');

    if (halPembuka && halTanya) {
        halPembuka.classList.add('slide-keluar');
        setTimeout(function () {
            halPembuka.style.display = 'none';
            halTanya.classList.add('slide-bersiap')
            halTanya.style.display = 'block';
            setTimeout(function () {
                halTanya.classList.remove('slide-bersiap');
            }, 50);
        }, 200);
    }
}

function kabur() {
    var tombolTidak = document.getElementById('tombol-tidak');

    if (tombolTidak) {
        tombolTidak.style.position = 'fixed';

        var x = Math.random() * (window.innerWidth - 130);
        var y = Math.random() * (window.innerHeight - 60);

        tombolTidak.style.left = x + 'px';
        tombolTarget = tombolTidak.style.top = y + 'px';
    }
}

function buatHatiAcak() {
    const daftarHati = ['💗', '💕', '❤️‍🔥', '🤍', '❤️', '💖', '💘', '💝'];
    const hati = document.createElement('div');
    hati.classList.add('hujan-hati');
    hati.innerText = daftarHati[Math.floor(Math.random() * daftarHati.length)];
    hati.style.left = Math.random() * 100 + "vw";
    hati.style.fontSize = Math.random() * 15 + 15 + "px";
    hati.style.animationDuration = Math.random() * 2 + 4 + "s";
    document.body.appendChild(hati);

    setTimeout(() => {
        hati.remove();
    }, 8000);


}

function terima() {
    // 1. Mengubah isi teks pesan setelah diterima
    document.getElementById('judul-confes').innerText = "Benerannn! 💗";
    document.getElementById('pesan-confes').innerText = "Makasih yaa udah mau jawab, maaff tengil dikit!";

    // 2. Menyembunyikan area tombol
    document.querySelector('#hal-tanya .area-tombol').style.display = 'none';

    // 3. EFEK MELEDAK SEPERTI SURPRISE ULANG TAHUN (Confetti)
    // Ledakan pertama di tengah layar
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });

    const halHadiah = document.getElementById('hal-hadiah');
    if (halHadiah) {
        halHadiah.style.display = 'block';

        const semuaKado = document.querySelectorAll('.kado-item');
        if (semuaKado.length >= 3) {
            setTimeout(() => { semuaKado[0].classList.add('efek-bubble'); }, 300);
            setTimeout(() => { semuaKado[1].classList.add('efek-bubble'); }, 500);
            setTimeout(() => { semuaKado[2].classList.add('efek-bubble'); }, 700);
        }

    }

    // Ledakan susulan dari sisi kiri dan kanan bawah biar makin meriah
    let durasi = 3 * 1000; // ledakan susulan selama 3 detik
    let akhir = Date.now() + durasi;

    (function frame() {
        // Ledakan dari kiri
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.8 }
        });
        // Ledakan dari kanan
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.8 }
        });

        if (Date.now() < akhir) {
            requestAnimationFrame(frame);
        }
    }());
}

setInterval(buatHatiAcak, 400);