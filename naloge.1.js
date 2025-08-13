var a = parseFloat(prompt("Vpiši stevilo 1"));
var b = parseFloat(prompt("Vpiši stevilo 2"));
var operacija = prompt("Vpiši operacijo")
var n = Number
if (operacija == "-") {
   var odstevanje = a - b
   console.log("Rezultat odštevanja je " + odstevanje)
 } 

 if (operacija == "+") {
   var sestevanje = a + b
   console.log("Rezultat seštevanja je " + sestevanje)
 } 

 if (operacija == "*") {
   var mnozenje = a * b
   console.log("Rezultat množenja je " + mnozenje)
 }

 if (operacija == "/") {
   var deljenje = a / b
   console.log("Rezultat deljenja je " + deljenje)       
 } 

 if (operacija == "**") {
   var potenciranje = a**b
   console.log("Rezultat potenciranja je " + potenciranje)
 }

 if (operacija == "//") {
   var korenjenje = Math.sqrt (a) 
   var korenjenje2 = Math.sqrt (b)
  console.log("Rezultat kvadratnega korena prvega števila je " + korenjenje)
  console.log("Rezultat kvadratnega korena drugega števila je " + korenjenje2)
 } 
