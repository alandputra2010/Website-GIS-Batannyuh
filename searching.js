const websiteData = [
    {
        title: "Home",
        description: "Halaman utama website",
        keywords: "beranda pembuka utama",
        url: "GIS_Batannyuh1.html"
    },
    {
        title: "GIS Mapping",
        description: "Pemetaan lokasi strategis",
        keywords: "peta lokasi geografis mapping",
        url: "mapping.html"
    },
    {
        title: "Hak cipta",
        description: "Informasi terkait hak cipta",
        keywords: "Hak cipta",
        url: "hak_cipta.html"
    },
    {
        title: "About",
        description: "Tentang website dan pengembang",
        keywords: "tentang profil informasi",
        url: "about.html"
    }
];

function searchWebsite() {

    const keyword = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const results = document
        .getElementById("searchResults");

    results.innerHTML = "";

    if (!keyword) {
        results.textContent = "Masukkan kata pencarian!";
        return;
    }

    const filtered = websiteData.filter(item => {

        const content = (
            item.title + " " +
            item.description + " " +
            item.keywords
        ).toLowerCase();

        return content.includes(keyword);

    });

    if (filtered.length === 0) {
        results.textContent = "Tidak ada hasil ditemukan.";
        return;
    }

    filtered.forEach(item => {

        const result = document.createElement("div");

        result.className = "result-item";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        const link = document.createElement("a");
        link.href = item.url;
        link.textContent = "Open page";

        result.append(title, description, link);

        results.appendChild(result);

    });

}

// Enter untuk mencari
document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchWebsite();
        }
    });