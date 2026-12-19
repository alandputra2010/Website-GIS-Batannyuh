var map = L.map('map').setView(
    [-8.5061, 115.1681],
    15
);

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap'
    }
).addTo(map);

map.on('load', function() {console.log('peta berhasil dimuat');});

L.marker([-8.507275, 115.167869])
    .addTo(map)
    .bindPopup('Batannyuh, Kec.Marga, Tabanan, Bali');

    fetch('Jalan_Desa_Batannyuh.GeoJSON')
    .then(response => response.json())
    .then(data => {
        L.geoJSON(data, {
            style: function(feature){
                let jenis = feature.properties.highway;

    if (jenis === 'primary') {
        return {
            color: 'red',
            weight: 5
        };
    }
    if (jenis === 'secondary') {
        return {
            color: 'orange',
            weight: 4
        };
    }
    if (jenis === 'residential') {
        return {
            color: 'blue',
            weight: 3
        };
    }
    return {
        color: 'gray',
        weight: 2
    };
            }
        }).addTo(map);
    });


const iconKesehatan = L.icon({
    iconUrl: 'Logo-Kesehatan.png',
    iconSize: [60, 60],
    iconAnchor: [30, 60],
    popupAnchor: [-3, -76]
})

const iconPemerintahan = L.icon({
    iconUrl: 'Logo-Pemerintahan.png',
    iconSize: [60, 60],
    iconAnchor: [30, 60],
    popupAnchor: [-3, -76]
})

const iconPendidikan = L.icon({
    iconUrl: 'Logo-Pendidikan.png',
    iconSize: [60, 60],
    iconAnchor: [30, 60],
    popupAnchor: [-3, -76]
})

const iconPerdagangan = L.icon({
    iconUrl: 'Logo-Perdagangan.png',
   iconSize: [60, 60],
    iconAnchor: [30, 60],
    popupAnchor: [-3, -76]
})

const iconBudaya = L.icon({
    iconUrl: 'Logo-Budaya.png',
   iconSize: [60, 60],
    iconAnchor: [30, 60],
    popupAnchor: [-3, -76]
})

L.marker([-8.5013413,115.1692435], {
    icon: iconKesehatan})
    .addTo(map)
    .bindPopup('Klinik Bunda Setia Tabanan')

L.marker([-8.5059589,115.1678023], {
    icon: iconPemerintahan})
    .addTo(map)
    .bindPopup('KANTOR PERBEKEL DESA BATANNYUH')

L.marker([-8.512833, 115.167900], {
    icon: iconPendidikan})
    .addTo(map)
    .bindPopup('SMK Negeri 2 Tabanan')

L.marker([-8.505364, 115.168611], {
    icon: iconPendidikan})
    .addTo(map)
    .bindPopup('SD Negeri 1 Batannyuh')

L.marker([-8.512228, 115.168286], {
    icon: iconPendidikan})
    .addTo(map)
    .bindPopup('SD Negeri 2 Batannyuh')

    L.marker([-8.5101406,115.168082], {
    icon: iconPendidikan})
    .addTo(map)
    .bindPopup('TK Graha Wiyata')

    L.marker([-8.508272, 115.166472], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Dewa Bali Ukir')

     L.marker([-8.5048651, 115.1681558], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Bm Mart x Toya Apit Jaring')

     L.marker([-8.5057694, 115.1673693], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Maudeng Bali 1')

    L.marker([-8.5126454, 115.1657501], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Jezen Ukir 1')

    L.marker([-8.5098993, 115.165942], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Surya Bali Art')

    L.marker([-8.5103763,115.1661683], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Nyoman Ukir')

    L.marker([-8.5088554, 115.1663301], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Sukla Photography')

     L.marker([-8.5078067,115.1665846], {
    icon: iconPerdagangan})
    .addTo(map)
    .bindPopup('Dwi Gangga Laundry')

    L.marker([-8.511722, 115.167747], {
    icon: iconBudaya})
    .addTo(map)
    .bindPopup('Giriya Belayu Wang Bang Manuabe')

    L.marker([-8.506233, 115.170622], {
    icon: iconBudaya})
    .addTo(map)
    .bindPopup('Wisata Tubing Yeh Sungi')

    L.marker([-8.505835, 115.1696656], {
    icon: iconBudaya})
    .addTo(map)
    .bindPopup('Bale Banjar Batannyuh Belayu')

    L.marker([-8.5065368, 115.1718275], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Guama Centre Point')

     L.marker([-8.5051136, 115.1674576], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Pura Pucak Luhur Bantas')

     L.marker([-8.5020061, 115.1756576], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Sunset Point Subak Guama')

    L.marker([-8.511571, 115.1669298], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Balai Banjar Umadiwang')

    L.marker([-8.5122676, 115.1678178], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Pura Prajapati Belayu')

    L.marker([-8.5109631,115.1679687], {
        icon: iconBudaya})
    .addTo(map)
    .bindPopup('Karang Suci GIRIYA Belayu Bang Manuaba')


