
function searchContent() {

    const input = document.getElementById("searchinput");
    const results = document.getElementById("searchResults");

    const keyword = input.value.toLowerCase().trim();

    results.innerHTML = "";

    if (!keyword) {
        results.textContent = "Masukkan nama lokasi!";
        return;
    }

    let lokasiDitemukan = [];

    map.eachLayer(function(layer) {

        if (layer instanceof L.Marker && layer.getPopup()) {

            const nama = layer.getPopup().getContent();

            if (
                typeof nama === "string" &&
                nama.toLowerCase().includes(keyword)
            ) {
                lokasiDitemukan.push({
                    nama: nama,
                    marker: layer
                });
            }
        }

    });

    if (lokasiDitemukan.length === 0) {
        results.textContent = "Lokasi tidak ditemukan!";
        return;
    }

    lokasiDitemukan.forEach(function(lokasi) {

        const item = document.createElement("div");

        item.className = "result-item";
        item.textContent = lokasi.nama;

        item.style.cursor = "pointer";

        item.addEventListener("click", function() {

            map.setView(lokasi.marker.getLatLng(), 18);

            lokasi.marker.openPopup();

        });

        results.appendChild(item);

    });

}

// Pencarian menggunakan tombol Enter
document.getElementById("searchinput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchContent();
        }

    });
