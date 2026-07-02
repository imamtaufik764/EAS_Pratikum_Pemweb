// ==========================================
// RentEase - Data Pelanggan
// ==========================================

// ===============================
// Cek Index
// ===============================
if(localStorage.getItem("index")!="true"){

    window.location.href="index.html";

}

// ===============================
// Local Storage
// ===============================

let pelanggan=JSON.parse(localStorage.getItem("pelanggan")) || [];

// ===============================
// Komponen
// ===============================

const tabel=document.getElementById("tabelPelanggan");
const btnSimpan=document.getElementById("btnSimpan");
const search=document.getElementById("search");

let editIndex=-1;

// ===============================
// Tampilkan Data
// ===============================

function tampilData(data=pelanggan){

    tabel.innerHTML="";

    if(data.length==0){

        tabel.innerHTML=`
        <tr>
            <td colspan="6" class="text-center">
                Belum ada data pelanggan.
            </td>
        </tr>
        `;

        return;

    }

    data.forEach((item,index)=>{

        tabel.innerHTML+=`

        <tr>

            <td>${index+1}</td>

            <td>${item.nama}</td>

            <td>${item.hp}</td>

            <td>${item.email}</td>

            <td>${item.alamat}</td>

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
// Simpan
// ===============================

btnSimpan.onclick=function(){

    let data={

        nama:document.getElementById("nama").value,

        hp:document.getElementById("hp").value,

        email:document.getElementById("email").value,

        alamat:document.getElementById("alamat").value

    };

    if(

        data.nama=="" ||

        data.hp=="" ||

        data.email=="" ||

        data.alamat==""

    ){

        alert("Semua data wajib diisi!");

        return;

    }

    if(editIndex==-1){

        pelanggan.push(data);

    }else{

        pelanggan[editIndex]=data;

        editIndex=-1;

    }

    localStorage.setItem(

        "pelanggan",

        JSON.stringify(pelanggan)

    );

    tampilData();

    document.getElementById("formTambah").reset();

    bootstrap.Modal.getInstance(

        document.getElementById("modalTambah")

    ).hide();

};

// ===============================
// Edit
// ===============================

function editData(index){

    editIndex=index;

    let item=pelanggan[index];

    document.getElementById("nama").value=item.nama;

    document.getElementById("hp").value=item.hp;

    document.getElementById("email").value=item.email;

    document.getElementById("alamat").value=item.alamat;

    new bootstrap.Modal(

        document.getElementById("modalTambah")

    ).show();

}

// ===============================
// Hapus
// ===============================

function hapusData(index){

    if(confirm("Yakin ingin menghapus data?")){

        pelanggan.splice(index,1);

        localStorage.setItem(

            "pelanggan",

            JSON.stringify(pelanggan)

        );

        tampilData();

    }

}

// ===============================
// Search
// ===============================

search.addEventListener("keyup",function(){

    let keyword=this.value.toLowerCase();

    let hasil=pelanggan.filter(item=>

        item.nama.toLowerCase().includes(keyword)||

        item.hp.toLowerCase().includes(keyword)||

        item.email.toLowerCase().includes(keyword)

    );

    tampilData(hasil);

});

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

tampilData();