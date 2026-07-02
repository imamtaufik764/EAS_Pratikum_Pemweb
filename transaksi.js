// =====================================
// RentEase - Transaksi Rental
// =====================================

// ===============================
// Cek Index
// ===============================
if (localStorage.getItem("index") != "true") {
    window.location.href = "index.html";
}

// ===============================
// Local Storage
// ===============================
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];
let pelanggan = JSON.parse(localStorage.getItem("pelanggan")) || [];
let kendaraan = JSON.parse(localStorage.getItem("kendaraan")) || [];

// ===============================
// Komponen
// ===============================
const tabel = document.getElementById("tabelTransaksi");
const btnSimpan = document.getElementById("btnSimpan");

const pelangganSelect = document.getElementById("pelanggan");
const kendaraanSelect = document.getElementById("kendaraan");

const tglSewa = document.getElementById("tglSewa");
const tglKembali = document.getElementById("tglKembali");

const total = document.getElementById("total");
const status = document.getElementById("status");

let editIndex = -1;

// ===============================
// Load Data Pelanggan
// ===============================
function loadPelanggan() {

    pelangganSelect.innerHTML = "";

    pelanggan.forEach((item) => {

        pelangganSelect.innerHTML += `
            <option value="${item.nama}">
                ${item.nama}
            </option>
        `;

    });

}

// ===============================
// Load Kendaraan
// ===============================
function loadKendaraan() {

    kendaraanSelect.innerHTML = "";

    kendaraan
        .filter(item => item.status === "Tersedia")
        .forEach((item) => {

            kendaraanSelect.innerHTML += `
                <option
                    value="${item.nama}"
                    data-harga="${item.harga}">
                    ${item.nama}
                </option>
            `;

        });

}
// ===============================
// Hitung Total Biaya
// ===============================

function hitungTotal() {

    if (kendaraanSelect.selectedIndex == -1) return;

    let harga = Number(
        kendaraanSelect.options[kendaraanSelect.selectedIndex].dataset.harga
    );

    if (tglSewa.value == "" || tglKembali.value == "") {
        total.value = "";
        return;
    }

    let mulai = new Date(tglSewa.value);
    let selesai = new Date(tglKembali.value);

    let selisih = (selesai - mulai) / (1000 * 60 * 60 * 24);

    if (selisih < 1) {
        selisih = 1;
    }

    total.value = harga * selisih;
}

kendaraanSelect.addEventListener("change", hitungTotal);
tglSewa.addEventListener("change", hitungTotal);
tglKembali.addEventListener("change", hitungTotal);

// ===============================
// Simpan Transaksi
// ===============================

btnSimpan.onclick = function () {

    let data = {

        pelanggan: pelangganSelect.value,

        kendaraan: kendaraanSelect.value,

        tglSewa: tglSewa.value,

        tglKembali: tglKembali.value,

        total: total.value,

        status: status.value

    };

    if (
        data.pelanggan == "" ||
        data.kendaraan == "" ||
        data.tglSewa == "" ||
        data.tglKembali == ""
    ) {

        alert("Semua data wajib diisi!");

        return;

    }

    if (editIndex == -1) {

        transaksi.push(data);

        // Update status kendaraan menjadi Disewa
        let index = kendaraan.findIndex(
            item => item.nama == data.kendaraan
        );

        if (index != -1) {

            kendaraan[index].status = "Disewa";

            localStorage.setItem(
                "kendaraan",
                JSON.stringify(kendaraan)
            );

        }

    } else {

        transaksi[editIndex] = data;

        editIndex = -1;

    }

    localStorage.setItem(
        "transaksi",
        JSON.stringify(transaksi)
    );

    tampilData();

    document.getElementById("formTambah").reset();

    total.value = "";

    bootstrap.Modal
        .getInstance(document.getElementById("modalTambah"))
        .hide();

};
// ===============================
// Tampilkan Data
// ===============================

function tampilData(data = transaksi) {

    tabel.innerHTML = "";

    if (data.length === 0) {

        tabel.innerHTML = `
        <tr>
            <td colspan="8" class="text-center">
                Belum ada transaksi.
            </td>
        </tr>
        `;

        return;
    }

    data.forEach((item, index) => {

        let warna = "warning";

        if (item.status == "Disewa") {
            warna = "primary";
        }

        if (item.status == "Selesai") {
            warna = "success";
        }

        tabel.innerHTML += `

        <tr>

            <td>${index + 1}</td>

            <td>${item.pelanggan}</td>

            <td>${item.kendaraan}</td>

            <td>${item.tglSewa}</td>

            <td>${item.tglKembali}</td>

            <td>
                Rp ${Number(item.total).toLocaleString("id-ID")}
            </td>

            <td>
                <span class="badge bg-${warna}">
                    ${item.status}
                </span>
            </td>

            <td>

                <button
                class="btn btn-warning btn-sm"
                onclick="editData(${index})">

                Edit

                </button>

                <button
                class="btn btn-danger btn-sm"
                onclick="hapusData(${index})">

                Hapus

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Edit Data
// ===============================

function editData(index){

    editIndex = index;

    let item = transaksi[index];

    pelangganSelect.value = item.pelanggan;

    kendaraanSelect.value = item.kendaraan;

    tglSewa.value = item.tglSewa;

    tglKembali.value = item.tglKembali;

    total.value = item.total;

    status.value = item.status;

    new bootstrap.Modal(
        document.getElementById("modalTambah")
    ).show();

}

// ===============================
// Hapus Data
// ===============================

function hapusData(index){

    if(confirm("Yakin ingin menghapus transaksi?")){

        let namaKendaraan = transaksi[index].kendaraan;

        let cari = kendaraan.find(
            item => item.nama == namaKendaraan
        );

        if(cari){

            cari.status = "Tersedia";

            localStorage.setItem(
                "kendaraan",
                JSON.stringify(kendaraan)
            );

        }

        transaksi.splice(index,1);

        localStorage.setItem(
            "transaksi",
            JSON.stringify(transaksi)
        );

        tampilData();

    }

}

// ===============================
// Search
// ===============================

const search = document.createElement("input");

search.className = "form-control mb-3";

search.placeholder = "Cari transaksi...";

document.querySelector(".card-body").prepend(search);

search.addEventListener("keyup",function(){

    let keyword = this.value.toLowerCase();

    let hasil = transaksi.filter(item =>

        item.pelanggan.toLowerCase().includes(keyword) ||

        item.kendaraan.toLowerCase().includes(keyword) ||

        item.status.toLowerCase().includes(keyword)

    );

    tampilData(hasil);

});

// ===============================
// Logout
// ===============================

function logout(){

    if(confirm("Yakin ingin logout?")){

        localStorage.removeItem("index");

        window.location.href = "index.html";

    }

}

// ===============================
// Load Awal
// ===============================

loadPelanggan();

loadKendaraan();

tampilData();