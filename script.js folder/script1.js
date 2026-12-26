
const Counterbtn = document.getElementById('Counterbtn');
const minusbtn = document.getElementById('minusbtn');
const resetbtn = document.getElementById('resetbtn');
const plusbtn = document.getElementById('plusbtn');



let count=0
plusbtn.onclick = () => {
count++;
Counterbtn.textContent=count;
} ;
resetbtn.onclick = () => {
count=0
Counterbtn.textContent=count;
} ;
minusbtn.onclick = () => {
count--;
Counterbtn.textContent=count;
} ;