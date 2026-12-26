const passwordbtn = document.getElementById('passwordbtn');
const showbtn = document.getElementById('showbtn');
const titlebtn = document.getElementById('titlebtn');

let isshow = false;
showbtn.onclick = () => {
    isshow=!isshow;
    if(isshow){
        passwordbtn.type = Text;
        showbtn.innerHTML= '<i class="fa-regular fa-eye-slash"></i> Hide' ;
        titlebtn.innerHTML =  '<span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> After clicking "Show" ';
    }
    else{
         passwordbtn.type = 'password';
        showbtn.innerHTML= '<i class="fa-regular fa-eye"></i> Show ' ;
        titlebtn.innerHTML = '<span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> start'
    }
};