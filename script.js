const menu = [
  // 1. Nasi dan makanan berat
  { id: 1, name: "Nasi Kucing Sambal Teri", price: 4000, cat: "Makanan Berat" },
  { id: 2, name: "Nasi Kucing Oseng Tempe", price: 3500, cat: "Makanan Berat" },
  { id: 3, name: "Nasi Kucing Sambal Tongkol", price: 4000, cat: "Makanan Berat" },
  { id: 4, name: "Nasi Kucing Ayam Suwir", price: 5000, cat: "Makanan Berat" },
  { id: 5, name: "Nasi Kucing Sambal Matah", price: 5000, cat: "Makanan Berat" },
  { id: 6, name: "Nasi Bakar", price: 8000, cat: "Makanan Berat" },
  { id: 7, name: "Nasi Goreng", price: 12000, cat: "Makanan Berat" },
  { id: 8, name: "Magelangan", price: 13000, cat: "Makanan Berat" },
  { id: 9, name: "Mi Goreng", price: 8000, cat: "Makanan Berat" },
  { id: 10, name: "Mi Rebus", price: 8000, cat: "Makanan Berat" },
  { id: 11, name: "Mi Dok-Dok", price: 10000, cat: "Makanan Berat" },

  // 2. Aneka sate
  { id: 12, name: "Sate Usus", price: 2500, cat: "Aneka Sate" },
  { id: 13, name: "Sate Telur Puyuh", price: 3000, cat: "Aneka Sate" },
  { id: 14, name: "Sate Ati Ampela", price: 3000, cat: "Aneka Sate" },
  { id: 15, name: "Sate Kulit Ayam", price: 3000, cat: "Aneka Sate" },
  { id: 16, name: "Sate Bakso", price: 3000, cat: "Aneka Sate" },
  { id: 17, name: "Sate Sosis", price: 3000, cat: "Aneka Sate" },
  { id: 18, name: "Sate Kepala Ayam", price: 4000, cat: "Aneka Sate" },
  { id: 19, name: "Sate Sayap Ayam", price: 5000, cat: "Aneka Sate" },
  { id: 20, name: "Sate Ceker", price: 3000, cat: "Aneka Sate" },
  { id: 21, name: "Sate Keong", price: 3500, cat: "Aneka Sate" },
  { id: 22, name: "Sate Jamur", price: 3000, cat: "Aneka Sate" },
  { id: 23, name: "Sate Jangkrik", price: 4000, cat: "Aneka Sate" },
  { id: 24, name: "Sate Belalang", price: 5000, cat: "Aneka Sate" },
  { id: 25, name: "Sate Telur Ayam", price: 3500, cat: "Aneka Sate" },
  { id: 26, name: "Sate Kikil", price: 3500, cat: "Aneka Sate" },
  { id: 27, name: "Sate Kerang", price: 4000, cat: "Aneka Sate" },
  { id: 28, name: "Sate Tahu", price: 2000, cat: "Aneka Sate" },
  { id: 29, name: "Sate Tempe", price: 2000, cat: "Aneka Sate" },
  { id: 30, name: "Sate Pentol", price: 2500, cat: "Aneka Sate" },

  // 3. Gorengan dan camilan
  { id: 31, name: "Tempe Mendoan", price: 2000, cat: "Gorengan & Camilan" },
  { id: 32, name: "Bakwan", price: 1500, cat: "Gorengan & Camilan" },
  { id: 33, name: "Tahu Isi", price: 2000, cat: "Gorengan & Camilan" },
  { id: 34, name: "Pisang Goreng", price: 2000, cat: "Gorengan & Camilan" },
  { id: 35, name: "Singkong Goreng", price: 2000, cat: "Gorengan & Camilan" },
  { id: 36, name: "Tahu Walik", price: 3000, cat: "Gorengan & Camilan" },
  { id: 37, name: "Tahu Crispy", price: 5000, cat: "Gorengan & Camilan" },
  { id: 38, name: "Tempe Bacem", price: 2500, cat: "Gorengan & Camilan" },
  { id: 39, name: "Tahu Bacem", price: 2500, cat: "Gorengan & Camilan" },
  { id: 40, name: "Keripik Singkong", price: 3000, cat: "Gorengan & Camilan" },
  { id: 41, name: "Kerupuk", price: 1500, cat: "Gorengan & Camilan" },
  { id: 42, name: "Kacang Goreng", price: 3000, cat: "Gorengan & Camilan" },
  { id: 43, name: "Martabak Mi Mini", price: 3000, cat: "Gorengan & Camilan" },
  { id: 44, name: "Telur Gulung", price: 2000, cat: "Gorengan & Camilan" },
  { id: 45, name: "Sosis Gulung Mi", price: 3000, cat: "Gorengan & Camilan" },
  { id: 46, name: "Roti Bakar", price: 6000, cat: "Gorengan & Camilan" },
  { id: 47, name: "Pisang Bakar", price: 6000, cat: "Gorengan & Camilan" },
  { id: 48, name: "Pisang Goreng Keju", price: 5000, cat: "Gorengan & Camilan" },
  { id: 49, name: "Keripik Ulat Sagu", price: 8000, cat: "Gorengan & Camilan" },

  // 4. Menu Aneka Sate 2
  { id: 52, name: "Sate Ulat Sagu", price: 6000, cat: "Aneka Sate" },
  { id: 53, name: "Sate Keong Sawah", price: 4000, cat: "Aneka Sate" },
  { id: 54, name: "Belalang Goreng", price: 8000, cat: "Aneka Sate" },
  { id: 55, name: "Jangkrik Goreng", price: 7000, cat: "Aneka Sate" },
  { id: 56, name: "Keripik Jangkrik", price: 8000, cat: "Aneka Sate" },
  { id: 57, name: "Keripik Belalang", price: 9000, cat: "Aneka Sate" },
  { id: 58, name: "Ulat Sagu Goreng", price: 10000, cat: "Aneka Sate" },

  // 6. Minuman panas
  { id: 71, name: "Kopi Hitam", price: 4000, cat: "Minuman Panas" },
  { id: 72, name: "Kopi Susu", price: 5000, cat: "Minuman Panas" },
  { id: 73, name: "Teh Panas", price: 3000, cat: "Minuman Panas" },
  { id: 74, name: "Jeruk Panas", price: 4000, cat: "Minuman Panas" },
  { id: 75, name: "Wedang Jahe", price: 5000, cat: "Minuman Panas" },
  { id: 76, name: "Susu Jahe", price: 6000, cat: "Minuman Panas" },
  { id: 77, name: "Wedang Ronde", price: 8000, cat: "Minuman Panas" },
  { id: 79, name: "Kopi Tubruk", price: 4500, cat: "Minuman Panas" },
  { id: 80, name: "Teh Tarik", price: 6000, cat: "Minuman Panas" },

  // 7. Minuman dingin
  { id: 81, name: "Es Teh", price: 3000, cat: "Minuman Dingin" },
  { id: 82, name: "Es Jeruk", price: 4000, cat: "Minuman Dingin" },
  { id: 83, name: "Es Susu Cokelat", price: 5000, cat: "Minuman Dingin" },
  { id: 84, name: "Es Kopi Susu", price: 7000, cat: "Minuman Dingin" },
  { id: 85, name: "Nutrisari", price: 4000, cat: "Minuman Dingin" },
  { id: 86, name: "Good Day", price: 5000, cat: "Minuman Dingin" },
  { id: 87, name: "Es Sirup", price: 4000, cat: "Minuman Dingin" },
  { id: 88, name: "Es Milo", price: 6000, cat: "Minuman Dingin" },
  { id: 89, name: "Es Teh Tarik", price: 7000, cat: "Minuman Dingin" },
  { id: 90, name: "Es Lemon Tea", price: 5000, cat: "Minuman Dingin" },

  // 8. Menu spesial
  { id: 91, name: "Sate Makhluk Malam", price: 5000, cat: "Spesial" },
  { id: 92, name: "Nasi Kucing Galau", price: 5000, cat: "Spesial" },
  { id: 93, name: "Sate Seribu Kaki", price: 5000, cat: "Spesial" },
  { id: 94, name: "Gorengan Tidak Bersalah", price: 3000, cat: "Spesial" },
  { id: 95, name: "Mi Setan Tobat", price: 10000, cat: "Spesial" },
  { id: 96, name: "Wedang Mantan", price: 6000, cat: "Spesial" },

  // 9. Menu Lain-lainnya
  { id: 97, name: "Rokok Filter", price: 25000, cat: "Lain-lainnya" },
  { id: 98, name: "Rokok Kretek", price: 20000, cat: "Lain-lainnya" },
  { id: 99, name: "Rokok Mild", price: 32000, cat: "Lain-lainnya" },
  { id: 100, name: "Rokok Filter Sebatang", price: 2500, cat: "Lain-lainnya" },
  { id: 101, name: "Rokok Kretek Sebatang", price: 2000, cat: "Lain-lainnya" },
  { id: 102, name: "Rokok Mild Sebatang", price: 2500, cat: "Lain-lainnya" }
];

const $ = (id) => document.getElementById(id);
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const cats = [
  "Semua",
  "Makanan Berat",
  "Aneka Sate",
  "Gorengan & Camilan",
  "Minuman Panas",
  "Minuman Dingin",
  "Spesial",
  "Lain-lainnya"
];

let category = "Semua";
let cart = {};
let receiptURL = "";

function change(id, delta) {
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (!cart[id]) delete cart[id];
  render();
}

function render() {
  $("filters").innerHTML = cats
    .map(
      (c) => `
      <button
        class="${c === category ? "active" : ""}"
        data-cat="${c}"
        aria-pressed="${c === category}"
      >${c}</button>`
    )
    .join("");

  const visibleCats =
    category === "Semua" ? cats.slice(1) : [category];

  const renderRow = (m) => `
      <div class="menu-row">
        <div>
          <div class="menu-name">${m.name}</div>
          <div class="price">${rupiah(m.price)}</div>
        </div>
        <div class="qty">
          <button
            data-id="${m.id}"
            data-delta="-1"
            aria-label="Kurangi ${m.name}"
            ${!cart[m.id] ? "disabled" : ""}
          >−</button>
          <span>${cart[m.id] || 0}</span>
          <button
            class="plus"
            data-id="${m.id}"
            data-delta="1"
            aria-label="Tambah ${m.name}"
          >+</button>
        </div>
      </div>`;

  $("menu").innerHTML = visibleCats
    .map((cat) => {
      const items = menu.filter((m) => m.cat === cat);
      const heading =
        category === "Semua" ? `<h3 class="cat-title">${cat}</h3>` : "";
      return heading + items.map(renderRow).join("");
    })
    .join("");

  const chosen = menu.filter((m) => cart[m.id]);
  const total = chosen.reduce((s, m) => s + m.price * cart[m.id], 0);

  $("items").innerHTML = chosen.length
    ? chosen
        .map(
          (m) => `
      <div class="cartrow">
        <span>${m.name} × ${cart[m.id]}</span>
        <b>${rupiah(m.price * cart[m.id])}</b>
      </div>`
        )
        .join("")
    : '<div class="empty">Belum ada pesanan. Pilih menu dulu ya.</div>';

  $("total").textContent = rupiah(total);
  $("count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("make").disabled = !chosen.length;
  $("reset").disabled = !chosen.length && !$("customerName").value.trim();
}

$("customerName").addEventListener("input", () => {
  const hasItems = menu.some((m) => cart[m.id]);
  $("reset").disabled = !hasItems && !$("customerName").value.trim();
});

$("filters").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat]");
  if (b) {
    category = b.dataset.cat;
    render();
  }
});

$("menu").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-id]");
  if (b) change(Number(b.dataset.id), Number(b.dataset.delta));
});

$("reset").onclick = () => {
  cart = {};
  $("customerName").value = "";
  render();
};

$("make").onclick = () => {
  const chosen = menu.filter((m) => cart[m.id]);
  if (!chosen.length) return;

  const customerName = $("customerName").value.trim();
  const headerOffset = customerName ? 52 : 0;
  const total = chosen.reduce((s, m) => s + m.price * cart[m.id], 0);
  const canvas = document.createElement("canvas");
  const w = 640;
  const h = 340 + headerOffset + chosen.length * 65;
  canvas.width = w;
  canvas.height = h;

  const c = canvas.getContext("2d");
  c.fillStyle = "#fffaf0";
  c.fillRect(0, 0, w, h);

  c.fillStyle = "#30251d";
  c.textAlign = "center";
  c.font = "bold 38px Georgia";
  c.fillText("ANGKRINGAN", w / 2, 60);
  c.font = "bold 52px Georgia";
  c.fillText("MAMANG JO", w / 2, 117);
  c.font = "22px Arial";
  c.fillText("NOTA PESANAN", w / 2, 156);

  function line(y) {
    c.strokeStyle = "#8c7964";
    c.setLineDash([8, 7]);
    c.beginPath();
    c.moveTo(38, y);
    c.lineTo(w - 38, y);
    c.stroke();
    c.setLineDash([]);
  }

  line(180);

  let y = 215;
  if (customerName) {
    c.textAlign = "left";
    c.font = "22px Arial";
    c.fillText("Pemesan: " + customerName, 38, 214, w - 76);
    line(232);
    y = 267;
  }

  c.textAlign = "left";
  c.font = "24px Arial";

  chosen.forEach((m) => {
    c.fillText(m.name + " × " + cart[m.id], 38, y);
    c.textAlign = "right";
    c.fillText(rupiah(m.price * cart[m.id]), w - 38, y + 28);
    c.textAlign = "left";
    y += 65;
  });

  line(y);

  c.font = "bold 29px Arial";
  c.fillText("TOTAL", 38, y + 45);
  c.textAlign = "right";
  c.fillText(rupiah(total), w - 38, y + 45);

  c.textAlign = "center";
  c.font = "21px Arial";
  c.fillText("Terima kasih sudah mampir!", w / 2, y + 98);

  if (receiptURL) URL.revokeObjectURL(receiptURL);
  $("preview").src = canvas.toDataURL("image/png");
  receiptURL = $("preview").src;
  $("receipt").showModal();
};

$("download").onclick = () => {
  if (!receiptURL) return;
  const a = document.createElement("a");
  a.href = receiptURL;
  a.download = "nota-mamang-jo.png";
  a.click();
};

$("close").onclick = $("back").onclick = () => $("receipt").close();

render();
