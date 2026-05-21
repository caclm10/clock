function updateClock() {
    const now = new Date();

    // Hari dalam bahasa Indonesia
    const dayOptions = { weekday: 'long' };
    const dayName = new Intl.DateTimeFormat('id-ID', dayOptions).format(now);

    // Tanggal dalam bahasa Indonesia
    const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const dateString = new Intl.DateTimeFormat('id-ID', dateOptions).format(now);

    // Waktu (Jam, Menit, Detik)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Update elemen HTML
    document.getElementById('day').textContent = dayName;
    document.getElementById('date').textContent = dateString;
    document.getElementById('time').textContent = timeString;
}

// Jalankan updateClock setiap detik
setInterval(updateClock, 1000);

// Panggil sekali di awal agar tidak menunggu 1 detik
updateClock();
