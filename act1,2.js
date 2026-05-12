let canvas = document.getElementById("myCanvas");
let nelson = canvas.getContext("2d");

function drawDiamond() {

    nelson.beginPath();

    nelson.moveTo(150, 50);
    nelson.lineTo(220, 150);
    nelson.lineTo(150, 250);
    nelson.lineTo(80, 150);
    nelson.closePath();

    nelson.lineWidth + 5;
    nelson.strokeStyle = "blue";
    nelson.fillStyle = "blue";

    nelson.stroke();
    nelson.fill();
}
drawDiamond();