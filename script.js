const apartemenData = [
  {
    id: 1,
    nama: "Skyline Residence",
    harga: 4500000,
    image: "WhatsApp Image 2026-02-24 at 12.11.43.jpeg",
    fas: "Infinity Pool, Private Gym, Rooftop Bar",
    desc: "Pusat bisnis utama dengan akses MRT langsung.",
    loc: "Jakarta Pusat",
  },
  {
    id: 2,
    nama: "Green Valley Suites",
    harga: 3200000,
    image: "WhatsApp Image 2026-02-24 at 12.05.44.jpeg",
    fas: "Jogging Track, Taman Bermain",
    desc: "Suasana asri cocok untuk keluarga muda.",
    loc: "Jakarta Selatan",
  },
  {
    id: 3,
    nama: "The Loft SCBD",
    harga: 9000000,
    image: "WhatsApp Image 2026-02-24 at 12.05.45.jpeg",
    fas: "Smart Home, VIP Lift",
    desc: "Hunian eksklusif di kawasan SCBD.",
    loc: "Jakarta Selatan",
  },
  {
    id: 4,
    nama: "Metro Central Tower",
    harga: 5500000,
    image: "WhatsApp Image 2026-02-24 at 12.05.46 (1).jpeg",
    fas: "Cinema Room, Meeting Hub",
    desc: "Terhubung langsung dengan mall utama.",
    loc: "Jakarta Barat",
  },
  {
    id: 5,
    nama: "Azure Bay",
    harga: 6200000,
    image: "WhatsApp Image 2026-02-24 at 12.05.46.jpeg",
    fas: "Sea View, Yacht Club Access",
    desc: "Pemandangan laut lepas setiap pagi.",
    loc: "Jakarta Utara",
  },
  {
    id: 6,
    nama: "Serenity Heights",
    harga: 3800000,
    image: "WhatsApp Image 2026-02-24 at 12.05.45 (1).jpeg",
    fas: "Yoga Studio, Sky Garden",
    desc: "Konsep hunian tenang dan meditatif.",
    loc: "Tangerang",
  },
  {
    id: 7,
    nama: "Park Avenue",
    harga: 7200000,
    image: "WhatsApp Image 2026-02-24 at 12.05.47 (1).jpeg",
    fas: "Indoor Pool, Tennis Court",
    desc: "Fasilitas olahraga standar internasional.",
    loc: "Menteng",
  },
  {
    id: 8,
    nama: "Urban Oasis",
    harga: 4100000,
    image: "WhatsApp Image 2026-02-24 at 12.05.47.jpeg",
    fas: "Food Court, Clinic",
    desc: "Segala kebutuhan dalam satu gedung.",
    loc: "Jakarta Timur",
  },
  {
    id: 9,
    nama: "Breezy Point",
    harga: 2800000,
    image: "WhatsApp Image 2026-02-24 at 12.11.20.jpeg",
    fas: "Security 24h, Balcony",
    desc: "Hunian minimalis harga ekonomis.",
    loc: "Bekasi",
  },
  {
    id: 10,
    nama: "Grand Menteng",
    harga: 12000000,
    image: "WhatsApp Image 2026-02-24 at 12.05.45 (2).jpeg",
    fas: "Private Lift, Wine Cellar",
    desc: "Simbol kemewahan di jantung kota.",
    loc: "Menteng",
  },
  {
    id: 11,
    nama: "South Hills",
    harga: 8500000,
    image: "WhatsApp Image 2026-02-24 at 12.05.45.jpeg",
    fas: "Olympic Pool, BBQ Area",
    desc: "Dikelilingi pusat kuliner elit.",
    loc: "Kuningan",
  },
  {
    id: 12,
    nama: "Pacific Place Apt",
    harga: 15000000,
    image: "WhatsApp Image 2026-02-24 at 12.05.46 (2).jpeg",
    fas: "Full Five Star Service",
    desc: "Layanan hotel bintang 5 setiap hari.",
    loc: "SCBD",
  },
];

let modeSimulasi = "sewa";

window.onload = () => {
  renderGrid("featured-grid", apartemenData.slice(0, 6));
  renderGrid("apartment-grid", apartemenData);
};

function renderGrid(containerId, data) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  data.forEach((item) => {
    container.innerHTML += `
            <div class="card">
                <img src="${item.image}" alt="${item.nama}" style="width:100%; height:220px; object-fit:cover;">
                <div class="card-body">
                    <span class="badge">Eksklusif</span>
                    <h3>${item.nama}</h3>
                    <span class="price">Rp ${item.harga.toLocaleString("id-ID")} / bln</span>
                    <p style="color:#718096; font-size:0.9rem; margin-bottom:20px;"><i class="fas fa-map-marker-alt" style="color:#2563eb"></i> ${item.loc}</p>
                    <button class="btn-calculate btn-block" onclick="openModal(${item.id})">Detail Unit</button>
                </div>
            </div>
        `;
  });
}

function showSection(id, element) {
  document
    .querySelectorAll(".page-section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document
    .querySelectorAll(".nav-item")
    .forEach((link) => link.classList.remove("active-link"));
  if (element) element.classList.add("active-link");
  window.scrollTo(0, 0);
}

function filterData() {
  const val = document.getElementById("sortFilter").value;
  let sorted = [...apartemenData];
  if (val === "murah") sorted.sort((a, b) => a.harga - b.harga);
  if (val === "mahal") sorted.sort((a, b) => b.harga - a.harga);
  renderGrid("apartment-grid", sorted);
}

function openModal(id) {
  const apt = apartemenData.find((x) => x.id === id);
  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
        <div class="modal-grid">
            <div>
                <h2>${apt.nama}</h2>
                <p class="price">Rp ${apt.harga.toLocaleString("id-ID")}</p>
                <p><strong>Lokasi:</strong> ${apt.loc}</p>
                <hr style="margin:20px 0">
                <p><strong>Fasilitas:</strong> ${apt.fas}</p>
                <br>
                <p><strong>Deskripsi:</strong> ${apt.desc}</p>
                <br>
                <button class="btn-calculate btn-block" onclick="closeModal(); showSection('simulasi', document.querySelectorAll('.nav-item')[2]);">Cek Simulasi</button>
            </div>
            <div style="background:#edf2f7; border-radius:20px; display:flex; align-items:center; justify-content:center; overflow:hidden;">
                <img src="${apt.image}" style="width:100%; height:100%; object-fit:cover;">
            </div>
        </div>
    `;
  document.getElementById("detailModal").style.display = "block";
}

function closeModal() {
  document.getElementById("detailModal").style.display = "none";
}

function toggleSimulasi(mode) {
  modeSimulasi = mode;
  document
    .getElementById("btn-sewa")
    .classList.toggle("active", mode === "sewa");
  document
    .getElementById("btn-beli")
    .classList.toggle("active", mode === "beli");
  document.getElementById("labelHarga").innerText =
    mode === "sewa" ? "Harga Sewa per Tahun (Rp)" : "Harga Beli Properti (Rp)";
  document.getElementById("hasilTitle").innerText =
    mode === "sewa"
      ? "Estimasi Cicilan Per Bulan:"
      : "Estimasi Passive Income Per Bulan:";
  document
    .getElementById("invest-note")
    .classList.toggle("hidden", mode === "sewa");
}

function hitungKredit() {
  const harga = document.getElementById("inputHarga").value;
  const dp = document.getElementById("inputDP").value / 100;
  const tenor = document.getElementById("inputTenor").value;
  if (!harga) return alert("Masukkan nominal harga!");

  if (modeSimulasi === "sewa") {
    const pokok = harga - harga * dp;
    const cicilan = (pokok + pokok * 0.05) / tenor;
    document.getElementById("cicilanHasil").innerText =
      "Rp " + Math.round(cicilan).toLocaleString("id-ID");
  } else {
    const income = (harga * 0.05) / 12;
    document.getElementById("cicilanHasil").innerText =
      "Rp " + Math.round(income).toLocaleString("id-ID");
  }
}
