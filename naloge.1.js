var n = parseInt(prompt("Vpisi stevilo 1"));
var x = parseInt(prompt("Vpisi stevilo 2"));
var operacija = prompt("Vpisi operacijo")
 if (operacija == "-") {
   var odstevanje = n - x
   console.log("Rezultat odstevanja je " + odstevanje)
 }
 if (operacija == "+") {
   var sestevanje = n + x
   console.log("Rezultat sestevanja je " + sestevanje)
 } 
 if (operacija == "*") {
   var mnozenje = n * x
   console.log("Rezultat mnozenja je " + mnozenje)
 }
 if (operacija == "/") {
   var deljenje = n / x
   console.log("Rezultat deljenja je " + deljenje)       
 }
 if (operacija == "**") {
   var potenciranje = n**x
   console.log("Rezultat potenciranja je " + potenciranje)
 } 
 if (operacija == "//") {
   var korenjenje = Math.sqrt (n)
  console.log("Rezultat kvadratnega korena prvega stevila je " + korenjenje)
 }