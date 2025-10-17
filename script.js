let input = document.querySelector('input');
let btn = document.querySelector('button');

btn.addEventListener("click",function(){
    let password = 
                'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{};:,.<>?/~';
   


  let passwordlenth =12;

  let password1 ='';
  for (let i =0; i<passwordlenth; i++){
   let allpassword= Math.floor(Math.random()*password.length);
    password1 += password[allpassword];
  }
  input.value = password1;


})