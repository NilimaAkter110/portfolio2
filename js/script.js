





function updateClock() {
  const now = new Date();
  const options = { 
    dateStyle: 'medium', 
    timeStyle: 'medium' 
  };
  document.getElementById('live-clock').textContent = now.toLocaleString(undefined, options);
}
updateClock();
setInterval(updateClock, 1000);
