let display=document.getElementById("display");
function appendValue(value){
display.value+= value;
}
function clearDisplay(){
    display.value="";
}
function deletelast(){
    display.value=display.value.slice(0,-1);
}
function calculate(){
    try{
       display.value=eval(display.value);
    }
    catch{
        display.value="Error";

    }
  
}
function squareRoot(){
    display.value = Math.sqrt(display.value);

}
function cubeRoot(){
    display.value= Math.cbrt(display.value);
}
function power(){
    let base=prompt("Enter base(x):");
    let exponent= prompt("Enter power(y):");
    display.value= Math.pow(base,exponent);
}
