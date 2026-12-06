function updateClock(){
  const clock=document.getElementById("clock");
  if(!clock) return;
  clock.textContent=new Date().toLocaleTimeString("en-US",{hour12:false,timeZone:"America/Chicago"});
}
updateClock();
setInterval(updateClock,1000);
