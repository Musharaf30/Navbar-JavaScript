var a = document.getElementById("btn1");
var b = document.getElementById("btn2");
var c = document.getElementById("btn3");
var d = document.getElementById("btn4");
var e = document.getElementById("result");



function change1() {
    e.innerText = a.innerText
    b.classList.remove("active")
    c.classList.remove("active")
    d.classList.remove("active")
    a.classList.add("active")
};

function change2() {
    e.innerText = b.innerText
    a.classList.remove("active")
    c.classList.remove("active")
    d.classList.remove("active")
    b.classList.add("active")
};

function change3() {
    e.innerText = c.innerText
    a.classList.remove("active")
    b.classList.remove("active")
    d.classList.remove("active")
    c.classList.add("active")
};

function change4() {
    e.innerText = d.innerText
    a.classList.remove("active")
    b.classList.remove("active")
    c.classList.remove("active")
    d.classList.add("active")
};