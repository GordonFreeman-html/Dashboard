let noteInEl = document.getElementById("noteIn");
let noteOutEl = document.getElementById("note-out");
let btnEl = document.getElementById("noteBtn")
let clearEl = document.getElementById("clearBtn")

btnEl.addEventListener("click", notePreview);
clearEl.addEventListener("click", clear);

function notePreview() {
    let nValue = noteInEl.value;
    let outString = "Note:" + nValue + "";
    noteOutEl.innerHTML = outString;
}
function clear(){
    noteInEl.value = "";
    noteOutEl.innerHTML = "Your note will appear here!";
}