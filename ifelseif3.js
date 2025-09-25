
function scoreChecking(){
let score = document.getElementById("score").value;

if (score >= 90){
    document.getElementById("result").innerText = "Excellent";
}else if(score >= 80 && score <= 89){
   document.getElementById("result").innerText = "Good";
}else if(score >= 70 && score <= 79){
    document.getElementById("result").innerText = "Fair";
}else{
     document.getElementById("result").innerText = "Failed";
}
}