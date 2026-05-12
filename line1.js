var canvas = document.getElementById("myCanvas");
   var line = canvas.getContext("2d");

   line.moveTo(160, 130);
   line.lineTo(75, 200);
   line.lineTo(160, 275);
   line.closePath();

   line.lineWidth = 10;
   line.strokeStyle = "#221f1f";
   line.fillStyle = "#34d42e";
   line.fill();
   line.stroke();