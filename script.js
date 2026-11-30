let jamSekarang = new Date().getHours();
let sapaan;

if (jamSekarang < 11) {
    sapaan = "Good morning";
} else if (jamSekarang < 15) {
    sapaan = "Good afternoon";
} else if (jamSekarang < 18) {
    sapaan = "Good evening";
} else {
    sapaan = "Good night";
}

document.querySelector("#beranda h3").textContent =
    sapaan.toUpperCase() + "! WELCOME TO MY PORTFOLIO";

let teksHome = document.querySelectorAll("#beranda h1, #beranda h4, #beranda p");

for (let i = 0; i < teksHome.length; i++) {
    teksHome[i].onmouseover = function () {
        this.style.color = "#E96279";
    };
    teksHome[i].onmouseout = function () {
        this.style.color = "";
    };
}

let formKontak = document.querySelector("#kontak form");
let kotakNama = document.getElementById("nama");
let kotakEmail = document.getElementById("email");
let kotakPesan = document.getElementById("pesan");

let jumlahKarakter = document.createElement("small");
jumlahKarakter.textContent = "0 characters";
jumlahKarakter.style.color = "#755968";
jumlahKarakter.style.fontSize = "13px";
kotakPesan.insertAdjacentElement("afterend", jumlahKarakter);

kotakPesan.oninput = function () {
    jumlahKarakter.textContent = kotakPesan.value.length + " characters";
};

let pesanForm = document.createElement("span");
pesanForm.style.marginLeft = "12px";
pesanForm.style.fontWeight = "600";
formKontak.querySelector("button").insertAdjacentElement("afterend", pesanForm);

formKontak.onsubmit = function (event) {
    event.preventDefault();
    let isiNama = kotakNama.value.trim();
    let isiEmail = kotakEmail.value.trim();
    let isiPesan = kotakPesan.value.trim();
    if (isiNama === "" || isiEmail === "" || isiPesan === "") {
        pesanForm.textContent = "Please fill in all fields.";
        pesanForm.style.color = "#dc2626";
    } else {
        pesanForm.textContent = "Thank you, " + isiNama + "! Your message has been sent. I'll get back to you soon.";
        pesanForm.style.color = "#16a34a";
        formKontak.reset();
        jumlahKarakter.textContent = "0 characters";
    }
};