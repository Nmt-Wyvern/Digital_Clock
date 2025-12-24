// const clock = document.querySelector(".clock");
// const toggleformat = document.getElementById("toggleformat");

// let now = new Date();
// console.log(now.getHours(), now.getMinutes(), now.getSeconds());

// let minutes = 5;
// console.log(minutes);

// let formattedminutes = minutes.toString().padStart(2, "0");
// console.log(formattedminutes);
// console.log(formattedminutes);

// let formattedhours = hours.toString().padStart(2,"0");

// let hours = 24;
// console.log(hours);

// // ? ternary operator
// let ampm = hours >= 12 ? "PM" : "AM";
// console.log(ampm);

// let formattedhours = hours%12 || 12;

// console.log(`${formattedhours} ${ampm}`);

// document.getElementById("timezone").addEventListener("change", function(){
//   let selectedvalue = this.value;
//   console.log("Selected time zone offset: " + selectedvalue);
// });


let is24HourFormat = true;
let timeoffset = 0;

function updateClock(){
  let now = new Date();
  let utc = now.getTime() + now.getTimezoneOffset() * 60000;

  let localTime = new Date(utc + (timeoffset * 3600000));
  let hours = localTime.getHours();
  let minutes = localTime.getMinutes().toString().padStart(2,"0");
  let seconds = localTime.getSeconds().toString().padStart(2,"0");

  let ampm = "";

  if(!is24HourFormat){
    ampm = hours >= 12 ? "PM":"AM";
    hours = hours % 12 || 12;
  
  }
  else{
    hours = hours.toString().padStart(2,"0");
  }
  document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
}

document.getElementById("toggleformat").addEventListener("click", function(){
  is24HourFormat = !is24HourFormat;
  this.textContent = is24HourFormat ? "Switch to 12-hour":"Switch to 24-hour";
  updateClock();
})

document.getElementById("timezone").addEventListener("change", function(){
  timeoffset = this.value;
  updateClock();
})

setInterval(updateClock,1000); // calling updateclock() every 1000 ms (1s)
updateClock();
