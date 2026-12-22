// Yıl bilgisini otomatik güncelle
document.getElementById("year").textContent = new Date().getFullYear();

// Tema değiştirme (Karanlık / Aydınlık)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const root = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Mobil menü
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Proje Detay Modal
const projectDetails = {
  sentinel: {
    badge: "TEKNOFEST 2242 • Türkiye 5. (2026)",
    title: "SENTINEL: Teknolojinin Endüstriyel Güvenlik Sistemleri ile Entegresi",
    html: `
      <h4>Projenin Amacı<h4>
      <p>Sanayi ve üretim sahalarında
      İSG standartlarını en üst düzeye çıkarmak için görüntü işleme ve yapay zekâ ile
      kişisel koruyucu donanım kullanımı, tehlikeli bölge ihlalleri ve olası iş kazalarını
      kesintisiz takip eden; olayları zaman damgalı veri tabanına işleyip web panel üzerinden
      raporlayan çok katmanlı otonom izleme ve uyarı sistemi.</p>
      <h4>Rolüm</h4>
      <p>Takım Kaptanı &amp; Yazılım Sorumlusu<p>
      <h4>Yaptıklarım</h4>
      <p>Projenin analiz web sayfasını, genel yazılım kodlamasını, görüntü işlemesini, Raspberry Pi 4 ü bilgisayar ile haberleştirme ve sistemi denemek için izin aldığımız ve anlaştığımız fabrikaya özel veri seti eğitimi üzerine çalıştım.</p>
      <h4>Kullanılan Teknolojiler</h4>
      <ul>
        <li>YOLOv8</li>
        <li>Bilgisayarlı Görü &amp; Görüntü İşleme</li>
        <li>HTML Tabanlı Analiz Web Sayfası</li>
      </ul>

      <h4>Kullanılan Malzemeler</h4>
      <ul>
        <li>Raspberry Pi 4 (4GB)</li>
        <li>Raspberry Pi HQ Camera</li>
      </ul>
    `
  },
  tubitak: {
    badge: "TÜBİTAK 2209-B • Araştırma Projesi",
    title: "4 Eksenli Haptik Geri Bildirimli Robot Kol",
    html: `
      <h4>Projenin Amacı<h4>
      <p>Laboratuvar ortamında insan elinin tutamayacağı ve yeterli güç uygulayamayacağı cisimleri uzaktan kontrol etmek için geliştirilen 4 eksenli robot kol projesi. Kontrol için kolluk tasarlandı.
      Kolluk üzerinde haptik geri bildirim, ısı/sıcaklık ve basınç sensörlerinin sayısal değerlerini anlık gösteren dijital ekran yer almaktadır.</p>
      <h4>Rolüm</h4>
      <p>Donanım ve Elektronik Ağırlıklı Geliştirici — Araştırmacı</p>
      <h4>Yaptıklarım</h4>
      <p>Projenin donanım, mekanik ve yazılım kısmını 1 arkadaşımla ortak olarak yürüttüm. Ağırlıklı olarak donanım ve elektronik geliştirme süreçlerini üstlendim.</p>
      <h4>Kullanılan Malzemeler</h4>
      <ul>
        <li>Robotun bütün eklem ve mekanik parçaları 3D yazıcıdan basıldı.</li>
        <li>ESP32 WROOM-32 DevKit V1</li>
        <li>MG996R Servo x4, MG90S Servo x3 </li>
        <li>608 Rulman x1, 6203 Rulman x2</li>
        <li>Çeşitli bağlantı elemanları. (Civata, Jumper kabloları...) </li>
        <li>Adafruit tipi flex basnıç sensörü </li>
        <li>FSR basınç Sensörü </li>
        <li>7.4V Li-Po pil</li>
      </ul>
    `
  },
  agat: {
    badge: "Kulüp & Ar-Ge • 2022 – 2024",
    title: "Agat Robotic / Robo-Çubuk Kulübü",
    html: `
      <h4>İHA Droneları</h4>
      <p>Elektronik ve donanım bağlantıları görevindeydim. Pilleri, şasesi ve tüm malzemeleri ayrı ayrı temin edilerek kendimizin topladığı özel bir drone projesiydi.</p>
      <h4>Otonom Renk Algılama ile Çöp Ayrıştırma ve Toplama Robotu</h4>
      <p>Veri seti eğitimi ve yazılım kısmındaydım. Fiziksel devreyi breadboard üzerinde kurduk.</p>
      <ul>
        <li>ESP32-CAM &amp; ESP32-WROOM-32U</li>
        <li>TCS34725 Renk Algılama Sensörü</li>
        <li>Çeşitli kondansatör, direnç, LED vb. elektronik bileşenler</li>
      </ul>
      <h4>Otonom Çizgi İzleyen Robot</h4>
      <p>Mikrodenetleyici programlama kısmındaydım.</p>
      <ul>
        <li>ESP32-S3 mikrodenetleyici</li>
        <li>QTR-8A çizgi izleme sensörü</li>
      </ul>
    `
  },
  frc: {
    badge: "Yarışma • FRC",
    title: "FRC (First Robotics Competition)",
    html: `
      <h4>Rolüm</h4>
      <p>Teknik Destek (Saha Arkası — Elektronik &amp; Donanım)</p>
      <h4>Yaptıklarım</h4>
      <p>Genel olarak sahada değil arka planda görev aldım. Elektronik ve donanım kısmında yer alarak yarışma öncesi son kontrolleri tamamladım ve iyileştirmeler yaptım.</p>
    `
  }
};

const modal = document.getElementById("projectModal");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

if (modal) {
  document.querySelectorAll(".read-more-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projectDetails[btn.dataset.project];
      if (!data) return;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.html;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}
