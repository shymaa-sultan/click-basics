const nameInput =document.getElementById('nameInput');
const click =document.getElementById('click');
const messagebtn =document.getElementById('messagebtn');
const titlebtn =document.getElementById('titlebtn');

click.onclick = () =>{
    const userName = nameInput.value;
    if(userName !==" "){
        messagebtn.textContent = "Hello, "+ userName + "!";
        messagebtn.classList.remove("text-[#3D5D7D]","font-medium");
        messagebtn.classList.add("font-bold");
        messagebtn.style.color = "#0578B7";
        messagebtn.style.fontSize = "24px";
        titlebtn.innerHTML = '<span class="w-2 h-2 bg-[#e39f25] rounded-full "></span> After clicking "Say Hello"'
    }
};
