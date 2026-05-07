let guessinput = document.getElementById('guessinput');
let check = document.getElementById('check');
let result = document.getElementById('result');
let restart = document.getElementById('restart');

let randomNum = Math.floor(Math.random()*100)+ 1;  
check.addEventListener('click' , ()=>{
    let guess = Number(guessinput.value);
    if(guess< 1 || guess>100){
        result.textContent = "Enter a Number between to 100";
         result.style.color = "Red";
    }

  else if(guess === randomNum){
        result.textContent = "Congratulation 🎉,you guess it right 💕";
         restart.style.color = "blue";
         check.disabled = true;
        check.style.disabled = 'block';
    }
    
   else {
        result.textContent = guess < randomNum ? "To low ! Try Again 😢": "To High ! Try Again 👎";
         result.style.color = "black";
    }

 guessinput.value = "";
 guessinput.focus();
})


restart.addEventListener('click',()=>{
randomNum=Math.floor(Math.random()*100)+ 1;
result.textContent = "";
check.disabled = false;
restart.style.display = 'none';
guessinput.focus();
})