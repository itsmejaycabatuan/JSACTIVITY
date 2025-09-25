function numberChecking(){
let number = document.getElementById("num").value;

if (number % 2 != 0){
  document.getElementById("result").innerText = "The number is odd";

}
else{
  document.getElementById("result").innerText = "The number is even";
}
}