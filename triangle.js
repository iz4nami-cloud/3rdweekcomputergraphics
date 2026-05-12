var canvas = document.getElementById("myCanvas");
 var thirdweek = canvas.getContext('2d');


 thirdweek.beginPath();
 thirdweek.moveTo(100, 100);
 thirdweek.lineTo(100, 300);
 thirdweek.lineTo(300, 300);
 thirdweek.closePath();

 thirdweek.lineWidth = 10;
 thirdweek.strokeStyle = '#666666';
 thirdweek.stroke();

 thirdweek.fillStyle = "#FFCC00";
 thirdweek.fill();



