// ======================================
// MasPaijo Dashboard
// ======================================

// =========================
// Cek Index
// =========================
if (localStorage.getItem("index") !== "true") {
    window.location.href = "index.html";
}

// =========================
// Ambil Data LocalStorage
// =========================
const kendaraan = JSON.parse(localStorage.getItem("kendaraan")) || [];
const pelanggan = JSON.parse(localStorage.getItem("pelanggan")) || [];
const transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

// =========================
// Statistik Dashboard
// =========================
document.getElementById("totalKendaraan").innerHTML = kendaraan.length;
document.getElementById("totalPelanggan").innerHTML = pelanggan.length;
document.getElementById("totalTransaksi").innerHTML = transaksi.length;

// =========================
// Hitung Pendapatan
// =========================
let totalPendapatan = 0;

transaksi.forEach(item => {
    totalPendapatan += Number(item.total || 0);
});

document.getElementById("totalPendapatan").innerHTML =
    "Rp " + totalPendapatan.toLocaleString("id-ID");

// =========================
// Tampilkan Kendaraan
// =========================
const tabel = document.getElementById("tabelDashboard");

function tampilDashboard() {

    tabel.innerHTML = "";

    if (kendaraan.length === 0) {

        tabel.innerHTML = `
        <tr>
            <td colspan="5" class="text-center">
                Belum ada data kendaraan
            </td>
        </tr>
        `;

        return;
    }

    kendaraan.slice(0,5).forEach((item,index)=>{

        let warna = "success";

        if(item.status=="Disewa"){
            warna="danger";
        }

        if(item.status=="Maintenance"){
            warna="warning";
        }

        tabel.innerHTML += `

        <tr>

            <td>${index+1}</td>

            <td>${item.nama}</td>

            <td>${item.jenis}</td>

            <td>${item.plat}</td>

            <td>

                <span class="badge bg-${warna}">

                    ${item.status}

                </span>

            </td>

        </tr>

        `;

    });

}

// =========================
// Aktivitas Terbaru
// =========================
const aktivitas = document.getElementById("aktivitas");

function tampilAktivitas(){

    aktivitas.innerHTML="";

    if(transaksi.length===0){

        aktivitas.innerHTML=`
        <li class="list-group-item">
            Belum ada aktivitas transaksi.
        </li>
        `;

        return;

    }

    transaksi.slice(-5).reverse().forEach(item=>{

        aktivitas.innerHTML += `

        <li class="list-group-item">

            <i class="bi bi-check-circle-fill text-success"></i>

            <b>${item.pelanggan}</b>

            menyewa

            <b>${item.kendaraan}</b>

            <br>

            <small>

                ${item.tglSewa}

            </small>

        </li>

        `;

    });

}

// =========================
// Logout
// =========================
function logout(){

    if(confirm("Yakin ingin logout?")){

        localStorage.removeItem("index");

        window.location.href="index.html";

    }

}

// =========================
// Load Dashboard
// =========================
tampilDashboard();
tampilAktivitas();