let canvas = document.getElementById("myCanvas");
let nelson = canvas.getContext("2d");
  

  function drawL() {

    nelson.beginPath();

    nelson.moveTo(50, 50);
    nelson.lineTo(50, 150);

    nelson.lineTo(150, 150);

    nelson.lineWidth = 10;
    nelson.strokeStyle = "red";

    nelson.stroke();
  }

  drawL();