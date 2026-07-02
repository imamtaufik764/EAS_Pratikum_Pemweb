// ==============================
// RentEase Index
// ==============================

// Jika sudah index
if(localStorage.getItem("index")=="true"){

    window.location.href="dashboard.html";

}

// ==============================
// Form Index
// ==============================

const form=document.getElementById("indexForm");

form.addEventListener("submit",function(e){

    e.preventDefault();

    let email=document.getElementById("email").value.trim();

    let password=document.getElementById("password").value.trim();

    if(email==="admin@gmail.com" && password==="admin123"){

        localStorage.setItem("index","true");

        alert("Index Berhasil");

        window.location.href="dashboard.html";

    }else{

        alert("Email atau Password Salah!");

    }

});