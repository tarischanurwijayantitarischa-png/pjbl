// Database Awal
const defaultKraftaDB = {
    pengguna: [
        { id: 1, nama: "Ahmad Subagio", email: "ahmad.sub@gmail.com", telp: "081234567890", alamat: "Jakarta Selatan", role: "Pelanggan" },
        { id: 2, nama: "Siti Aminah", email: "siti.aminah@yahoo.com", telp: "089876543210", alamat: "Bandung Barat", role: "Pelanggan" },
        { id: 3, nama: "Bambang Pamungkas", email: "bambang.p@outlook.com", telp: "085612345678", alamat: "Surabaya Timur", role: "Pelanggan" },
        { id: 4, nama: "Dewi Lestari", email: "dewi.lestari@gmail.com", telp: "081122334455", alamat: "Yogyakarta", role: "Pelanggan" },
        { id: 5, nama: "Hendra Wijaya", email: "hendra.w@gmail.com", telp: "082233445566", alamat: "Medan Baru", role: "Editor Desain" },
        { id: 6, nama: "Rina Kartika", email: "rina.kartika@live.com", telp: "083344556677", alamat: "Semarang Utara", role: "Pelanggan" }
    ],
    pemesanan: [
        { id: "ORD-9923", pelanggan: "Ahmad Subagio", produk: "Rautan Custom Nama", jumlah: 2, total: 120000, status: "Proses", tanggal: "12 Okt 2023" },
        { id: "ORD-9922", pelanggan: "Siti Aminah", produk: "Rautan Karakter Hewan", jumlah: 1, total: 45000, status: "Selesai", tanggal: "12 Okt 2023" },
        { id: "ORD-9921", pelanggan: "Bambang Pamungkas", produk: "Rautan Bentuk Buah", jumlah: 5, total: 175000, status: "Pending", tanggal: "11 Okt 2023" },
        { id: "ORD-9920", pelanggan: "Dewi Lestari", produk: "Rautan Kayu Klasik", jumlah: 1, total: 35000, status: "Selesai", tanggal: "10 Okt 2023" },
        { id: "ORD-9919", pelanggan: "Hendra Wijaya", produk: "Rautan Karakter Hewan", jumlah: 2, total: 110000, status: "Selesai", tanggal: "09 Okt 2023" },
        { id: "ORD-9918", pelanggan: "Rina Kartika", produk: "Rautan Custom Nama", jumlah: 1, total: 60000, status: "Proses", tanggal: "08 Okt 2023" }
    ],
    barang: [
        { id: 1, icon: "🐼", nama: "Rautan Karakter Hewan", kategori: "Karakter", harga: 45000, stok: 84, terjual: 142, deskripsi: "Rautan plastik lucu berbentuk hewan." },
        { id: 2, icon: "🪵", nama: "Rautan Custom Nama", kategori: "Custom Kayu", harga: 60000, stok: 42, terjual: 98, deskripsi: "Rautan berbahan kayu jati." },
        { id: 3, icon: "🍌", nama: "Rautan Bentuk Buah", kategori: "Karakter", harga: 35000, stok: 120, terjual: 85, deskripsi: "Rautan warna-warni berbentuk buah." },
        { id: 4, icon: "📦", nama: "Rautan Kayu Klasik", kategori: "Klasik", harga: 35000, stok: 15, terjual: 60, deskripsi: "Model minimalis kayu." }
    ]
};

function getDB() {
    const data = localStorage.getItem('krafta_full_db');
    if (!data) {
        localStorage.setItem('krafta_full_db', JSON.stringify(defaultKraftaDB));
        return JSON.parse(JSON.stringify(defaultKraftaDB));
    }
    return JSON.parse(data);
}

function saveDB(db) {
    localStorage.setItem('krafta_full_db', JSON.stringify(db));
}

function formatRp(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
}

// Inisialisasi Saat Halaman Dimuat
document.addEventListener('DOMContentLoaded', () => {
    injectUIComponents();
    
    const page = document.body.getAttribute('data-page');
    if (page === 'dashboard') initDashboard();
    if (page === 'pengguna') initPengguna();
    if (page === 'pemesanan') initPemesanan();
    if (page === 'barang') initBarang();
    if (page === 'laporan') initLaporan();
});

// Toast & Modal Sistem
function injectUIComponents() {
    const ui = `
    <div id="kraftaToast" class="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl text-sm transform translate-y-20 opacity-0 transition-all duration-300 z-50 flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
        <span id="toastText">Berhasil!</span>
    </div>
    <div id="kraftaModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm hidden items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div class="bg-krafta-blue text-white px-6 py-4 flex justify-between items-center">
                <h3 id="modalTitle" class="font-bold text-base">Formulir Aksi</h3>
                <button onclick="closeKraftaModal()" class="text-xl font-bold">&times;</button>
            </div>
            <form id="modalForm" class="p-6 space-y-4 text-sm"></form>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', ui);
}

function showToast(msg) {
    const t = document.getElementById('kraftaToast');
    document.getElementById('toastText').textContent = msg;
    t.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => t.classList.add('translate-y-20', 'opacity-0'), 3000);
}

function closeKraftaModal() {
    const m = document.getElementById('kraftaModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
}

function openKraftaModal(title, htmlContent, onSubmit) {
    document.getElementById('modalTitle').textContent = title;
    const form = document.getElementById('modalForm');
    form.innerHTML = htmlContent + `
        <div class="flex justify-end gap-2 pt-4 border-t">
            <button type="button" onclick="closeKraftaModal()" class="px-4 py-2 border rounded-lg text-slate-600 hover:bg-slate-50">Batal</button>
            <button type="submit" class="px-4 py-2 bg-krafta-blue text-white rounded-lg font-medium">Simpan Data</button>
        </div>`;
    form.onsubmit = (e) => {
        e.preventDefault();
        onSubmit(new FormData(form));
        closeKraftaModal();
    };
    const m = document.getElementById('kraftaModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
}

// 1. Dashboard Logic
function initDashboard() {
    const db = getDB();
    document.getElementById('statUser').textContent = (1242 + db.pengguna.length).toLocaleString();
    document.getElementById('statOrder').textContent = (3886 + db.pemesanan.length).toLocaleString();
    document.getElementById('statItem').textContent = (446 + db.barang.length).toLocaleString();
    
    const tbody = document.getElementById('tableDashOrder');
    if (tbody) {
        tbody.innerHTML = db.pemesanan.slice(0, 4).map((o, idx) => `
            <tr class="hover:bg-slate-50">
                <td class="p-3 text-slate-400">${idx+1}</td>
                <td class="p-3 font-semibold">${o.pelanggan}</td>
                <td class="p-3 text-slate-600">${o.produk}</td>
                <td class="p-3">${o.jumlah}</td>
                <td class="p-3"><span class="px-2.5 py-1 rounded text-xs font-medium ${o.status==='Selesai'?'badge-selesai':(o.status==='Proses'?'badge-proses':'badge-pending')}">${o.status}</span></td>
                <td class="p-3 text-slate-400 text-xs">${o.tanggal}</td>
            </tr>`).join('');
    }
}

// 2. Pengguna Logic
function initPengguna() {
    renderPenggunaTable();
    document.getElementById('searchPengguna')?.addEventListener('input', renderPenggunaTable);
}

function renderPenggunaTable() {
    const db = getDB();
    const q = (document.getElementById('searchPengguna')?.value || '').toLowerCase();
    const filtered = db.pengguna.filter(u => u.nama.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    
    const tbody = document.getElementById('tbodyPengguna');
    if (!tbody) return;

    tbody.innerHTML = filtered.length ? filtered.map((u, i) => `
        <tr class="hover:bg-slate-50">
            <td class="p-3.5 text-slate-400">${i+1}</td>
            <td class="p-3.5 font-semibold">${u.nama}</td>
            <td class="p-3.5 text-slate-500">${u.email}</td>
            <td class="p-3.5 text-slate-500">${u.telp}</td>
            <td class="p-3.5 text-slate-500">${u.alamat}</td>
            <td class="p-3.5"><span class="px-2.5 py-1 rounded text-xs badge-pelanggan">${u.role}</span></td>
            <td class="p-3.5 flex gap-2">
                <button onclick="editPengguna(${u.id})" class="p-1.5 text-slate-500 hover:text-blue-600"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                <button onclick="hapusPengguna(${u.id})" class="p-1.5 text-red-500 hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
        </tr>`).join('') : `<tr><td colspan="7" class="p-6 text-center text-slate-400">Data tidak ditemukan</td></tr>`;
    lucide.createIcons();
}

function tambahPengguna() {
    openKraftaModal('Tambah Pengguna Baru', `
        <div><label class="block text-xs mb-1">Nama</label><input name="nama" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Email</label><input type="email" name="email" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Telepon</label><input name="telp" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Alamat</label><input name="alamat" required class="w-full border rounded-lg px-3 py-2"></div>
    `, fd => {
        const db = getDB();
        db.pengguna.push({ id: Date.now(), nama: fd.get('nama'), email: fd.get('email'), telp: fd.get('telp'), alamat: fd.get('alamat'), role: 'Pelanggan' });
        saveDB(db);
        renderPenggunaTable();
        showToast('Pengguna berhasil ditambahkan!');
    });
}

function editPengguna(id) {
    const db = getDB();
    const u = db.pengguna.find(x => x.id === id);
    if (!u) return;
    openKraftaModal('Edit Pengguna', `
        <div><label class="block text-xs mb-1">Nama</label><input name="nama" value="${u.nama}" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Email</label><input name="email" value="${u.email}" required class="w-full border rounded-lg px-3 py-2"></div>
    `, fd => {
        u.nama = fd.get('nama');
        u.email = fd.get('email');
        saveDB(db);
        renderPenggunaTable();
        showToast('Pengguna diperbarui!');
    });
}

function hapusPengguna(id) {
    if (confirm('Hapus pengguna ini?')) {
        const db = getDB();
        db.pengguna = db.pengguna.filter(x => x.id !== id);
        saveDB(db);
        renderPenggunaTable();
        showToast('Pengguna dihapus.');
    }
}

// 3. Pemesanan Logic
function initPemesanan() {
    renderPemesananTable();
    document.getElementById('searchPemesanan')?.addEventListener('input', renderPemesananTable);
    document.getElementById('statusFilter')?.addEventListener('change', renderPemesananTable);
}

function renderPemesananTable() {
    const db = getDB();
    const q = (document.getElementById('searchPemesanan')?.value || '').toLowerCase();
    const stat = document.getElementById('statusFilter')?.value || 'semua';

    const filtered = db.pemesanan.filter(p => {
        const matchQ = p.id.toLowerCase().includes(q) || p.pelanggan.toLowerCase().includes(q);
        const matchS = stat === 'semua' || p.status.toLowerCase() === stat.toLowerCase();
        return matchQ && matchS;
    });

    const tbody = document.getElementById('tbodyPemesanan');
    if (!tbody) return;

    tbody.innerHTML = filtered.length ? filtered.map(p => `
        <tr class="hover:bg-slate-50">
            <td class="p-3.5 font-semibold text-krafta-blue">${p.id}</td>
            <td class="p-3.5 font-semibold">${p.pelanggan}</td>
            <td class="p-3.5 text-slate-500">${p.produk}</td>
            <td class="p-3.5">${p.jumlah}</td>
            <td class="p-3.5 font-semibold">${formatRp(p.total)}</td>
            <td class="p-3.5"><span class="px-2.5 py-1 rounded text-xs font-medium ${p.status==='Selesai'?'badge-selesai':(p.status==='Proses'?'badge-proses':'badge-pending')}">${p.status}</span></td>
            <td class="p-3.5 text-slate-400 text-xs">${p.tanggal}</td>
            <td class="p-3.5 flex gap-1.5">
                <button onclick="editPemesanan('${p.id}')" class="p-1.5 text-slate-500 hover:text-blue-600"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                <button onclick="hapusPemesanan('${p.id}')" class="p-1.5 text-red-500 hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
        </tr>`).join('') : `<tr><td colspan="8" class="p-6 text-center text-slate-400">Pemesanan tidak ditemukan</td></tr>`;
    lucide.createIcons();
}

function tambahPemesanan() {
    const db = getDB();
    const opts = db.barang.map(b => `<option value="${b.nama}">${b.nama} (${formatRp(b.harga)})</option>`).join('');
    openKraftaModal('Tambah Pemesanan', `
        <div><label class="block text-xs mb-1">Nama Pelanggan</label><input name="pelanggan" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Produk</label><select name="produk" class="w-full border rounded-lg px-3 py-2 bg-white">${opts}</select></div>
        <div><label class="block text-xs mb-1">Jumlah</label><input type="number" name="jumlah" value="1" min="1" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Status</label><select name="status" class="w-full border rounded-lg px-3 py-2 bg-white"><option value="Pending">Pending</option><option value="Proses">Proses</option><option value="Selesai">Selesai</option></select></div>
    `, fd => {
        const b = db.barang.find(x => x.nama === fd.get('produk'));
        const jml = Number(fd.get('jumlah'));
        db.pemesanan.unshift({
            id: 'ORD-' + Math.floor(1000 + Math.random()*9000),
            pelanggan: fd.get('pelanggan'),
            produk: fd.get('produk'),
            jumlah: jml,
            total: (b ? b.harga : 40000) * jml,
            status: fd.get('status'),
            tanggal: 'Baru saja'
        });
        saveDB(db);
        renderPemesananTable();
        showToast('Pemesanan ditambahkan!');
    });
}

function editPemesanan(id) {
    const db = getDB();
    const p = db.pemesanan.find(x => x.id === id);
    if (!p) return;
    openKraftaModal(`Edit Pesanan (${p.id})`, `
        <div><label class="block text-xs mb-1">Status</label><select name="status" class="w-full border rounded-lg px-3 py-2 bg-white"><option value="Pending" ${p.status==='Pending'?'selected':''}>Pending</option><option value="Proses" ${p.status==='Proses'?'selected':''}>Proses</option><option value="Selesai" ${p.status==='Selesai'?'selected':''}>Selesai</option></select></div>
    `, fd => {
        p.status = fd.get('status');
        saveDB(db);
        renderPemesananTable();
        showToast('Status pesanan diperbarui!');
    });
}

function hapusPemesanan(id) {
    if (confirm('Hapus pesanan ini?')) {
        const db = getDB();
        db.pemesanan = db.pemesanan.filter(x => x.id !== id);
        saveDB(db);
        renderPemesananTable();
        showToast('Pesanan dihapus.');
    }
}

// 4. Barang Logic
function initBarang() {
    renderBarangTable();
    document.getElementById('searchBarang')?.addEventListener('input', renderBarangTable);
}

function renderBarangTable() {
    const db = getDB();
    const q = (document.getElementById('searchBarang')?.value || '').toLowerCase();
    const filtered = db.barang.filter(b => b.nama.toLowerCase().includes(q) || b.kategori.toLowerCase().includes(q));

    const tbody = document.getElementById('tbodyBarang');
    if (!tbody) return;

    tbody.innerHTML = filtered.length ? filtered.map((b, i) => `
        <tr class="hover:bg-slate-50">
            <td class="p-3.5 text-slate-400">${i+1}</td>
            <td class="p-3.5 font-semibold flex items-center gap-3"><span class="w-8 h-8 bg-amber-100 rounded flex items-center justify-center">${b.icon}</span>${b.nama}</td>
            <td class="p-3.5 text-slate-500">${b.kategori}</td>
            <td class="p-3.5 font-semibold">${formatRp(b.harga)}</td>
            <td class="p-3.5 font-semibold ${b.stok<=20?'text-red-600':''}">${b.stok} ${b.stok<=20?'<span class="badge-low px-1 rounded text-[10px]">Low</span>':''}</td>
            <td class="p-3.5 text-slate-400 text-xs">${b.deskripsi}</td>
            <td class="p-3.5 flex gap-2">
                <button onclick="editBarang(${b.id})" class="p-1.5 text-slate-500 hover:text-blue-600"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                <button onclick="hapusBarang(${b.id})" class="p-1.5 text-red-500 hover:text-red-700"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </td>
        </tr>`).join('') : `<tr><td colspan="7" class="p-6 text-center text-slate-400">Barang tidak ditemukan</td></tr>`;
    lucide.createIcons();
}

function tambahBarang() {
    openKraftaModal('Tambah Barang Baru', `
        <div><label class="block text-xs mb-1">Nama Barang</label><input name="nama" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Kategori</label><input name="kategori" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Harga (Rp)</label><input type="number" name="harga" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Stok</label><input type="number" name="stok" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Deskripsi</label><input name="deskripsi" class="w-full border rounded-lg px-3 py-2"></div>
    `, fd => {
        const db = getDB();
        db.barang.push({ id: Date.now(), icon: "📦", nama: fd.get('nama'), kategori: fd.get('kategori'), harga: Number(fd.get('harga')), stok: Number(fd.get('stok')), terjual: 0, deskripsi: fd.get('deskripsi') });
        saveDB(db);
        renderBarangTable();
        showToast('Barang berhasil ditambahkan!');
    });
}

function editBarang(id) {
    const db = getDB();
    const b = db.barang.find(x => x.id === id);
    if (!b) return;
    openKraftaModal('Edit Barang', `
        <div><label class="block text-xs mb-1">Nama</label><input name="nama" value="${b.nama}" required class="w-full border rounded-lg px-3 py-2"></div>
        <div><label class="block text-xs mb-1">Harga</label><input type="number" name="harga" value="${b.harga}" required class="w-full border rounded-lg px-3 py-2"></div>
    `, fd => {
        b.nama = fd.get('nama');
        b.harga = Number(fd.get('harga'));
        saveDB(db);
        renderBarangTable();
        showToast('Barang diperbarui!');
    });
}

function hapusBarang(id) {
    if (confirm('Hapus barang ini?')) {
        const db = getDB();
        db.barang = db.barang.filter(x => x.id !== id);
        saveDB(db);
        renderBarangTable();
        showToast('Barang dihapus.');
    }
}

// 5. Laporan Logic
function initLaporan() {
    const ctx = document.getElementById('salesChart')?.getContext('2d');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: { labels: ['Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep'], datasets: [{ data: [12.5, 16.0, 18.45, 14.1, 19.2, 25.4], backgroundColor: '#26547c', borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}