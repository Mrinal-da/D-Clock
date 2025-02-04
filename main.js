const t = document.getElementById('clock');

setInterval(function () {
    let date = new Date();
    t.innerText = date.toLocaleTimeString();
}, 1000);