function getRandomNumber(){
    let randomNumber = Math.floor(Math.random()* 4)

    while(randomNumber === lastIndex){
        randomNumber = Math.floor(Math.random() * 4)
    } 
message = options[randomNumber];
lastIndex = randomNumber;
   drawView()
}

function askQuestion(yourQuestion){
questionAsked = yourQuestion;
getRandomNumber()
}
