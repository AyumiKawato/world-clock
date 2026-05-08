const cities = [
    { name: '東京', timezone: 'Asia/Tokyo', emoji: '🇯🇵' },
    { name: 'ニューヨーク', timezone: 'America/New_York', emoji: '🗽' },
    { name: 'ロンドン', timezone: 'Europe/London', emoji: '🇬🇧' },
    { name: 'パリ', timezone: 'Europe/Paris', emoji: '🇫🇷' },
    { name: 'ドバイ', timezone: 'Asia/Dubai', emoji: '🇦🇪' },
    { name: 'シドニー', timezone: 'Australia/Sydney', emoji: '🇦🇺' },
    { name: 'ロサンゼルス', timezone: 'America/Los_Angeles', emoji: '🌴' },
    { name: 'バンコク', timezone: 'Asia/Bangkok', emoji: '🇹🇭' },
];

function updateClocks() {
    const container = document.getElementById('clocksContainer');

    cities.forEach(city => {
        let card = document.getElementById(`clock-${city.timezone}`);

        if (!card) {
            card = document.createElement('div');
            card.className = 'clock-card';
            card.id = `clock-${city.timezone}`;
            container.appendChild(card);
        }

        const time = new Date().toLocaleString('ja-JP', {
            timeZone: city.timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const date = new Date().toLocaleString('ja-JP', {
            timeZone: city.timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            weekday: 'short'
        });

        card.innerHTML = `
            <div class="city-name">${city.emoji} ${city.name}</div>
            <div class="timezone">${city.timezone}</div>
            <div class="clock-display">${time}</div>
            <div class="date-display">${date}</div>
        `;
    });
}

updateClocks();
setInterval(updateClocks, 1000);
