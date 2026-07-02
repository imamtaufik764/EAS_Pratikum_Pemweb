// ================================
// RentEase - Kendaraan
// ================================

// Cek Index
if (localStorage.getItem("index") !== "true") {
    window.location.href = "index.html";
}

// Data
let kendaraan = JSON.parse(localStorage.getItem("kendaraan")) || [];

// Komponen
const tabel = document.getElementById("tabelKendaraan");
const btnSimpan = document.getElementById("btnSimpan");
const search = document.getElementById("search");

let editIndex = -1;

// ========================
// Tampil Data
// ========================

function tampilData(data = kendaraan) {

    tabel.innerHTML = "";

    if (data.length === 0) {

        tabel.innerHTML = `
        <tr>
            <td colspan="8" class="text-center">
                Belum ada data kendaraan.
            </td>
        </tr>
        `;

        return;
    }

    data.forEach((item, index) => {

        let warna = "success";

        if (item.status == "Disewa") warna = "danger";

        if (item.status == "Maintenance") warna = "warning";

        tabel.innerHTML += `
        <tr>

            <td>${index + 1}</td>

            <td>${item.nama}</td>

            <td>${item.jenis}</td>

            <td>${item.merek}</td>

            <td>${item.plat}</td>

            <td>Rp ${Number(item.harga).toLocaleString("id-ID")}</td>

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

// ========================
// Simpan
// ========================

btnSimpan.onclick = function () {

    let data = {

        nama: document.getElementById("nama").value,

        jenis: document.getElementById("jenis").value,

        merek: document.getElementById("merek").value,

        plat: document.getElementById("plat").value,

        harga: document.getElementById("harga").value,

        status: document.getElementById("status").value

    };

    if (
        data.nama == "" ||
        data.merek == "" ||
        data.plat == "" ||
        data.harga == ""
    ) {

        alert("Semua data wajib diisi!");

        return;

    }

    if (editIndex == -1) {

        kendaraan.push(data);

    } else {

        kendaraan[editIndex] = data;

        editIndex = -1;

    }

    localStorage.setItem("kendaraan", JSON.stringify(kendaraan));

    tampilData();

    document.getElementById("formTambah").reset();

    bootstrap.Modal.getInstance(document.getElementById("modalTambah")).hide();

};

// ========================
// Edit
// ========================

function editData(index) {

    editIndex = index;

    let item = kendaraan[index];

    document.getElementById("nama").value = item.nama;

    document.getElementById("jenis").value = item.jenis;

    document.getElementById("merek").value = item.merek;

    document.getElementById("plat").value = item.plat;

    document.getElementById("harga").value = item.harga;

    document.getElementById("status").value = item.status;

    new bootstrap.Modal(document.getElementById("modalTambah")).show();

}

// ========================
// Hapus
// ========================

function hapusData(index) {

    if (confirm("Yakin ingin menghapus data?")) {

        kendaraan.splice(index, 1);

        localStorage.setItem("kendaraan", JSON.stringify(kendaraan));

        tampilData();

    }

}

// ========================
// Search
// ========================

search.addEventListener("keyup", function () {

    let keyword = this.value.toLowerCase();

    let hasil = kendaraan.filter(item =>

        item.nama.toLowerCase().includes(keyword) ||

        item.merek.toLowerCase().includes(keyword) ||

        item.plat.toLowerCase().includes(keyword)

    );

    tampilData(hasil);

});

// ========================
// Logout
// ========================

function logout() {

    localStorage.removeItem("index");

    window.location.href = "index.html";

}

// ========================

tampilData();