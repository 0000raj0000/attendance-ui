import './style.css';
import starter from './starter_anim';
import submit from './submit';

const WEBHOOK_URL = "https://boatforclaz2.app.n8n.cloud/webhook-test/project-6"

document.addEventListener("DOMContentLoaded",()=>{starter();})
// document.addEventListener("DOMContentLoaded",()=>{add();})
// document.


//ip tracer
fetch('https://api.ipify.org').then(r => r.text()).then(ip => document.querySelector('[name="ip"]').value = ip);

//submit handler
document.getElementById('mainForm').addEventListener('submit', function(e) {
  e.preventDefault();
  fetch(WEBHOOK_URL, {method: 'POST', body: new FormData(e.target)}).then(res => res.json()); // or show success message
});

//submit event animation
// document.getElementById('submitBtn').addEventListener("click",()=>{
//     console.log("target button pressed");
//     tl = gsap.timeline();
//     tl.from("#mainForm",{
//       scale:0.8,
//       duration: 0.5
//     })
// })

document.getElementById('submitBtn').addEventListener("click", (e)=>{
  submit();
  //fetch(WEBHOOK_URL,{method:'POST',body: new FormData(form)}).then(res=>res.join())
});