const clock = document.getElementById('clock');
// OR
//const clock = document.querySelector('#clock');

//setInterval have two parametes functions and time interval in milliseconds
setInterval(function () {
  let date = new Date();
  clock.innerHTML = date.toLocaleTimeString();
}, 1000);
