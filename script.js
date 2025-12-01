let keo = document.getElementById("keo");
let bua = document.getElementById("bua");
let bao = document.getElementById("bao");
let ban = document.getElementById("ban");
let may = document.getElementById("may");
let ketqua = document.getElementById("ketqua");
let diemban = document.getElementById("diemban");
let diemmay = document.getElementById("diemmay");
let scoreBan = 0;
let scoreMay = 0;
function maychon() {
    let arr = ["Kéo", "Búa", "Bao"];
    let random = Math.floor(Math.random() * 3);
    return arr[random];
}
function sosanh(nguoi, may) {
    if (nguoi == may) return "Hoà rùi";
    if (
        (nguoi == "Kéo" && may == "Bao") ||
        (nguoi == "Búa" && may == "Kéo") ||
        (nguoi == "Bao" && may == "Búa")
    ) {
        return "Bạn thắng!";
    }
    return "Bạn thua!";
}
function choi(nguoichon) {
    let computer = maychon();
    ban.innerText = nguoichon;
    may.innerText = computer;
    let result = sosanh(nguoichon, computer);
    ketqua.innerText = result;
    if (result === "Bạn thắng!") {
        scoreBan+=1;
        diemban.innerText = scoreBan;
    } else if (result === "Bạn thua!") {
        scoreMay+=1;
        diemmay.innerText = scoreMay;
    }
}
keo.addEventListener("click", () => choi("Kéo"));
bua.addEventListener("click", () => choi("Búa"));
bao.addEventListener("click", () => choi("Bao"));

