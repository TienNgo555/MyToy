document.addEventListener("DOMContentLoaded",()=>{
    const icon=document.getElementById('mobile-menu');
    const menu=document.querySelector('.nav-menu');
    const overlay=document.getElementById('nav-overlay');

    icon.addEventListener("click",()=>{
        menu.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener("click",()=>{
        menu.classList.toggle('active');
        overlay.classList.toggle('active');
    });
});