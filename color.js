
function setColor() {
    const color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    document.getElementById('colorFill').style.backgroundColor = color;
    document.body.style.backgroundColor = color;
}
setColor();