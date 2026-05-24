document.addEventListener("DOMContentLoaded",()=>{
    const backTopBtn=document.getElementById('back-top');

    window.addEventListener("scroll",()=>{
        if(window.scrollY > 1){
            backTopBtn.style.display="flex";
        }
        else{
            backTopBtn.style.display="none";
        }
    });

    backTopBtn.addEventListener("click",()=>{
        window.scrollTo({top: 0, behavior: "smooth"});
    });
    
});