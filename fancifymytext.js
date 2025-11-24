function biggifyText() {
    document.getElementById("userText").style.fontSize = "24pt";
}

function fancify() {
    let textArea = document.getElementById("userText");
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
    document.getElementById("boringRadio").checked = false; 
}

function unfancify() { 
    let textArea = document.getElementById("userText");
    textArea.style.fontWeight = "normal";    
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
    document.getElementById("fancyRadio").checked = false; 
}

function mooify() {
    let textArea = document.getElementById("userText");
    textArea.value = textArea.value.toUpperCase().split('.').join('-Moo.');
}
window.onload = function() {
    document.getElementById("bigButton").onclick = biggifyText;
    document.getElementById("fancyRadio").onchange = fancify;
    document.getElementById("boringRadio").onchange = unfancify;
    document.getElementById("mooButton").onclick = mooify;
};