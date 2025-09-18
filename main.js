fetch('menu.html')
.then(response => response.text())
.then(data => {
    document.getElementById('top-menu').innerHTML = data;
});