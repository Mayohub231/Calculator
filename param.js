function displayInfo(param){
alert("Hello," + param + '!')
display.innerHTML = `Welcome <i>${param}</i>, we are excited to see you`
}
function addNumbers(a,b){
    console.log(a-b)
}
addNumbers(20,30)

function multiplyNum(a,b= 7){
    console.log(a*b)
}
multiplyNum(20)
function displayNumber(value){
    console.log(value)

}
function displayNumber(value){
    console.log(value);
    document.getElementById("display_1").value +=value  
}
function sumNumber(){
    console.log(document.getElementById("display_1").value)
    let value = document.getElementById("display_1").value
    let evaluate = eval(value)
    console.log(evaluate)
    document.getElementById("display_1").value = evaluate
    
}

function clearDisplay(){
    document.getElementById("display_1").value = ""
}


