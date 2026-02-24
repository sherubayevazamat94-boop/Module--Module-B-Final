function updateClock() {
    const now = new Date();

    // padStart әдісін қолдану - заманауи әрі қысқа жол
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById('clock').textContent = timeString;
}

// Әр секунд сайын жаңарту
setInterval(updateClock, 1000);

// Бірден іске қосу
updateClock();