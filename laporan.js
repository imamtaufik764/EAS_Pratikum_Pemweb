// =======================================
// RentEase - Laporan
// =======================================

// ===============================
// Cek Index
// ===============================

if(localStorage.getItem("index")!="true"){

    window.location.href="index.html";

}

// ===============================
// Local Storage
// ===============================

const kendaraan =
JSON.parse(localStorage.getItem("kendaraan")) || [];

const pelanggan =
JSON.parse(localStorage.getItem("pelanggan")) || [];

const transaksi =
JSON.parse(localStorage.getItem("transaksi")) || [];

const pengembalian =
JSON.parse(localStorage.getItem("pengembalian")) || [];

// ===============================
// Statistik Dashboard
// ===============================

document.getElementById("totalKendaraan").innerHTML =
kendaraan.length;

document.getElementById("totalPelanggan").innerHTML =
pelanggan.length;

document.getElementById("totalTransaksi").innerHTML =
transaksi.length;

let pendapatan = 0;

transaksi.forEach(item=>{

    pendapatan += Number(item.total);

});

document.getElementById("totalPendapatan").innerHTML =
"Rp " + pendapatan.toLocaleString("id-ID");

// ===============================
// Tabel Laporan
// ===============================

const tabel =
document.getElementById("tabelLaporan");
function tampilLaporan(){

    tabel.innerHTML="";

    if(transaksi.length==0){

        tabel.innerHTML=`

        <tr>

        <td colspan="7" class="text-center">

        Belum ada transaksi.

        </td>

        </tr>

        `;

        return;

    }

    transaksi.forEach((item,index)=>{

        let warna="warning";

        if(item.status=="Selesai"){

            warna="success";

        }

        if(item.status=="Disewa"){

            warna="primary";

        }

        tabel.innerHTML += `

        <tr>

        <td>${index+1}</td>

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

        </tr>

        `;

    });

}
// ===============================
// Grafik
// ===============================

const ctx =
document.getElementById("chartLaporan");

if(ctx){

new Chart(ctx,{

type:"bar",

data:{

labels:[
"Kendaraan",
"Pelanggan",
"Transaksi"
],

datasets:[{

label:"Jumlah Data",

data:[

kendaraan.length,

pelanggan.length,

transaksi.length

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:false

}

}

}

});

}
// ===============================
// Logout
// ===============================

function logout(){

if(confirm("Yakin ingin logout?")){

localStorage.removeItem("index");

window.location.href="index.html";

}

}

// ===============================
// Load Awal
// ===============================

tampilLaporan();