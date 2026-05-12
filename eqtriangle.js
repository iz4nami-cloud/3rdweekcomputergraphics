let canvas = document.getElementById("myCanvas");
let nelson = canvas.getContext("2d");

function drawTriangle() {
    nelson.clearRect(0, 0, canvas.clientWidth, canvas.height);

    nelson.fillStyle = "#FFFFFF";
    nelson.fillRect(0, 0, canvas.clientWidth, canvas.height);

    let height = 200 * Math.cos(Math.PI / 6);

    nelson.beginPath();
    nelson.moveTo(100, 80);
    nelson.lineTo(300, 80);
    nelson.lineTo(200, 300);
    nelson.closePath();

    nelson.lineWidth = 10;
    nelson.strokeStyle = '#666666';
    nelson.stroke();

    nelson.fillStyle = "#FFCC00";
    nelson.fill();
}
drawTriangle();