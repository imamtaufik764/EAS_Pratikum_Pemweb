// ======================================
// RentEase - Pengembalian
// ======================================

// ===============================
// Cek Index
// ===============================
if(localStorage.getItem("index")!="true"){

    window.location.href="index.html";

}

// ===============================
// Local Storage
// ===============================

let pengembalian = JSON.parse(localStorage.getItem("pengembalian")) || [];

let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

let kendaraan = JSON.parse(localStorage.getItem("kendaraan")) || [];

// ===============================
// Komponen
// ===============================

const tabel = document.getElementById("tabelPengembalian");

const btnSimpan = document.getElementById("btnSimpan");

const transaksiSelect = document.getElementById("transaksi");

const tanggal = document.getElementById("tanggal");

const denda = document.getElementById("denda");

const status = document.getElementById("status");

let editIndex = -1;

// ===============================
// Load Transaksi
// ===============================

function loadTransaksi(){

    transaksiSelect.innerHTML="";

    transaksi
    .filter(item=>item.status!="Selesai")
    .forEach((item,index)=>{

        transaksiSelect.innerHTML+=`

        <option value="${index}">

        ${item.pelanggan} - ${item.kendaraan}

        </option>

        `;

    });

}

// ===============================
// Hitung Denda
// ===============================

tanggal.addEventListener("change",function(){

    if(transaksiSelect.value=="") return;

    let data = transaksi[transaksiSelect.value];

    let kembali = new Date(data.tglKembali);

    let real = new Date(tanggal.value);

    let telat = (real-kembali)/(1000*60*60*24);

    if(telat>0){

        denda.value = telat * 50000;

        status.value="Terlambat";

    }else{

        denda.value=0;

        status.value="Selesai";

    }

});
// ===============================
// Simpan Pengembalian
// ===============================

btnSimpan.onclick = function () {

    if (transaksiSelect.value == "") {

        alert("Pilih transaksi terlebih dahulu!");

        return;

    }

    let trx = transaksi[transaksiSelect.value];

    let data = {

        pelanggan: trx.pelanggan,

        kendaraan: trx.kendaraan,

        tanggal: tanggal.value,

        denda: Number(denda.value),

        status: status.value

    };

    if (tanggal.value == "") {

        alert("Tanggal pengembalian harus diisi!");

        return;

    }

    if (editIndex == -1) {

        pengembalian.push(data);

    } else {

        pengembalian[editIndex] = data;

        editIndex = -1;

    }

    // ===============================
    // Update Status Transaksi
    // ===============================

    trx.status = "Selesai";

    localStorage.setItem(
        "transaksi",
        JSON.stringify(transaksi)
    );

    // ===============================
    // Update Status Kendaraan
    // ===============================

    let cari = kendaraan.find(
        item => item.nama == trx.kendaraan
    );

    if (cari) {

        cari.status = "Tersedia";

        localStorage.setItem(
            "kendaraan",
            JSON.stringify(kendaraan)
        );

    }

    // ===============================
    // Simpan Pengembalian
    // ===============================

    localStorage.setItem(
        "pengembalian",
        JSON.stringify(pengembalian)
    );

    tampilData();

    loadTransaksi();

    document.getElementById("formTambah").reset();

    bootstrap.Modal.getInstance(
        document.getElementById("modalTambah")
    ).hide();

};
// ===============================
// Tampilkan Data
// ===============================

function tampilData(data = pengembalian){

    tabel.innerHTML = "";

    if(data.length == 0){

        tabel.innerHTML = `
        <tr>
            <td colspan="7" class="text-center">
                Belum ada data pengembalian.
            </td>
        </tr>
        `;

        return;

    }

    data.forEach((item,index)=>{

        let warna = item.status=="Terlambat"
            ? "danger"
            : "success";

        tabel.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${item.pelanggan}</td>

            <td>${item.kendaraan}</td>

            <td>${item.tanggal}</td>

            <td>
                Rp ${Number(item.denda).toLocaleString("id-ID")}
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
// Edit
// ===============================

function editData(index){

    editIndex = index;

    let item = pengembalian[index];

    tanggal.value = item.tanggal;

    denda.value = item.denda;

    status.value = item.status;

    new bootstrap.Modal(
        document.getElementById("modalTambah")
    ).show();

}

// ===============================
// Hapus
// ===============================

function hapusData(index){

    if(confirm("Yakin ingin menghapus data?")){

        pengembalian.splice(index,1);

        localStorage.setItem(
            "pengembalian",
            JSON.stringify(pengembalian)
        );

        tampilData();

    }

}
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

loadTransaksi();

tampilData();