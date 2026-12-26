const backgroundbtn = document.getElementById('backgroundbtn');
const titlebtn = document.getElementById('titlebtn');
const colorbtn = document.getElementById('colorbtn');
const lightbtn = document.getElementById('lightbtn');
const contentbtn = document.getElementById('contentbtn');
const togglebtn = document.getElementById('togglebtn');
const textbtn = document.getElementById('textbtn');

let isDark = false;
togglebtn.onclick = () =>{
    isDark = !isDark;
    if(isDark){
        backgroundbtn.style.backgroundColor = '#02112c';
        titlebtn.style.color = '#ffffff';
        colorbtn.style.backgroundColor = '#011755';
        lightbtn.style.color = '#ffffff';
        contentbtn.textContent = 'The page is dark now.';
        contentbtn.style.color = '#C7E2F2' ;
        togglebtn.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode' ;
        textbtn.innerHTML = '<span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> After clicking "Dark Mode"';
    }
    else{
        backgroundbtn.style.backgroundColor = '#f4fbff';
        titlebtn.style.color = '#02112c';
        colorbtn.style.backgroundColor = '#ffffff';
        lightbtn.style.color = '#02112c';
        contentbtn.textContent = 'The page is light now.';
        contentbtn.style.color = '#3D5D7D';
        togglebtn.innerHTML = '<i class="fa-regular fa-moon"></i> Dark Mode' ;
        textbtn.innerHTML = '<span class="w-2 h-2 bg-[#e39f25] rounded-full "></span>  start';
    }
};