var lives=10;
var guess_number=Math.round(Math.random()*100);
function game(){
    lives--;
    let ptag=document.getElementById("g3").value;

    if(ptag==guess_number){
        window.location.href="./win.html";
    }else if(lives==0){
       window.location.href="./lose.html";
    }
    else if(ptag>guess_number){
        console.log("oops! the number is greater than the guess_number");
        document.getElementById("p").innerHTML="oops! the number is greater than the guess_number"; 
    }
    else if(ptag<guess_number){
        console.log("oops! the number is small than the guess number");
        document.getElementById("p").innerHTML="oops! the number is small than the guess number"; 
    }
    document.getElementById("g6").innerHTML = lives;
}