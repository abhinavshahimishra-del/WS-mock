function showTime() {
    let t = new Date();
  let hours = t.getHours();
  let minutes = t.getMinutes();
  let seconds = t.getSeconds();

  document.querySelector(".clock").innerText = hours + ":" + minutes + ":" + seconds;
  
}

showTime();
setInterval(showTime, 1000);
