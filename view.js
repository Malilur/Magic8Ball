drawView()
function drawView(){
    document.getElementById('app').innerHTML = /*html*/`
    <input onchange="askQuestion(this.value)">
    <div>${questionAsked}</div>
    <div class="outerDiv"><div class="innerDiv">${message}</div></div>
    `
}