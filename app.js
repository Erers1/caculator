function clicked(input){
    document.getElementById(`algebra`).value += input;
}

function clearscreen(){
    document.getElementById(`algebra`).value = "";
}

function displayresult(){
    display = eval(document.getElementById(`algebra`).value);
    document.getElementById(`algebra`).value = display
}
// document.getElementById(`algebra`).textContent = "hello";