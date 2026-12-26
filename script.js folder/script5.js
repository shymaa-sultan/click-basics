const showbtn = document.getElementById('showbtn');
const notshowbtn = document.getElementById('notshowbtn');
const titlebtn = document.getElementById('titlebtn');

let isshow = false;
showbtn.onclick = () => {
    isshow = !isshow;
    if(isshow){
        showbtn.classList.remove("border-[#0578B7]" , "text-0" , "text-[#0578B7]");
        showbtn.classList.add("border-[#E5484D]" , "bg-[#FDE8E8]", "text-[#E5484D]");
        showbtn.innerHTML = '<i class="fa-solid fa-heart"></i> Liked ';
        notshowbtn.textContent = "1 like";
        titlebtn.innerHTML = ' <span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> After clicking the heart' ;
    }
    else{
     showbtn.classList.remove("border-[#E5484D]" , "bg-[#FDE8E8]", "text-[#E5484D]");
       showbtn.classList.add("border-[#0578B7]" , "text-0" , "text-[#0578B7]");
        showbtn.innerHTML = ' <i class="fa-regular fa-heart"></i> Like ';
        notshowbtn.textContent = "0 like";
        titlebtn.innerHTML = ' <span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> start' ;
    }
};