let canvas = document.getElementById("myCanvas");
let nelson = canvas.getContext("2d");

function star() {

    nelson.beginPath();

    nelson.moveTo(250, 50);
    nelson.lineTo(300, 150);
    nelson.lineTo(400, 160);
    nelson.lineTo(330, 230);
    nelson.lineTo(350, 330);
    nelson.lineTo(250, 280);
    nelson.lineTo(150, 330);
    nelson.lineTo(170, 230);
    nelson.lineTo(100, 160);
    nelson.lineTo(200, 150);
    nelson.closePath();

    nelson.lineWidth + 5;
    nelson.strokeStyle = "black";
    nelson.fillStyle = "#f4cf4f"

    nelson.stroke();
    nelson.fill();
}
star();