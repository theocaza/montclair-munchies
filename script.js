
const map = L.map('map').setView([40.8290, -74.2090], 15);

// Load OpenStreetMap tiles
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Add Montclair State University marker
L.marker([40.8290, -74.2090])
    .addTo(map)
    .bindPopup("<b>Montclair State University</b><br>Start exploring!")
    .openPopup();