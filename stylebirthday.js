// 1. Tiup Lilin
// 1. Fungsi Tiup Lilin
function blowCandle() {
    document.getElementById('flame').classList.add('hidden');
    document.getElementById('instruction').innerText = "Horee! ✨";
    document.getElementById('hbd-text').classList.remove('hidden');
    document.getElementById('start-btn').classList.remove('hidden');

    confetti({ 
        particleCount: 100, 
        spread: 70, 
        origin: { y: 0.6 } 
    });
}

// 2. Transisi ke Ucapan & Putar Musik
function startSurprise() {
    document.getElementById('cake-section').classList.add('hidden');
    document.getElementById('message-section').classList.remove('hidden');
    
    const song = document.getElementById('birthday-song');
    if (song) {
        song.play().catch(e => console.log("Musik butuh klik manual sesuai kebijakan browser."));
    }
}

// 3. Fungsi Kirim Wish ke WhatsApp (SUDAH DIPERBAIKI)
function sendWish() {
    const wish = document.getElementById('user-wish').value;
    
    // Data yang sudah aku cek dari link kamu:
    const formID = "1FAIpQLSdWEY_48GI3ja6U7V2SbRfL9P1LUCgw4FYIob2BJsln3If_OQ";
    const entryID = "entry.1697204855"; 

    if (wish.trim() === "") {
        alert("Isi dulu dong permohonannya! ✨");
        return;
    }

    // Link untuk submit data secara otomatis
    const googleFormURL = `https://docs.google.com/forms/d/e/${formID}/formResponse?${entryID}=${encodeURIComponent(wish)}&submit=Submit`;

    // Trik mengirim data di latar belakang
    const sendData = new Image();
    sendData.src = googleFormURL;

    // Munculkan pesan sukses
    alert("Permohonanmu sudah dicatat semesta! ✨");

    // 3. Lanjut ke section pertanyaan kado
    document.getElementById('message-section').classList.add('hidden');
    document.getElementById('question-section').classList.remove('hidden');
}

// 4. Logika Tombol "Gak" yang Lari-lari
document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    
    if (noBtn) {
        noBtn.addEventListener('mouseover', () => {
            // Biar tombolnya gak keluar layar, kita batasi areanya
            const x = Math.random() * (window.innerWidth - 150);
            const y = Math.random() * (window.innerHeight - 150);
            
            noBtn.style.position = 'fixed'; // Gunakan fixed agar lari di seluruh layar
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
            noBtn.style.zIndex = "999";
        });

        noBtn.addEventListener('click', () => {
            alert("Gak bisa nolak ya Arista! 😜");
        });
    }
});

// 5. Fungsi Navigasi Gacha
function goToGacha() {
    document.getElementById('question-section').classList.add('hidden');
    document.getElementById('gift-section').classList.remove('hidden');
}

// 6. Fungsi Buka Kado (Hasil Akhir)
function openGift() {
    document.getElementById('gift-section').classList.add('hidden');
    document.getElementById('result-section').classList.remove('hidden');
    
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#ffffff', '#1e3a8a']
    });
}