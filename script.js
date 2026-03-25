const input = document.getElementById("guessInput")
const button = document.getElementById("guessBtn")
const message = document.getElementById("message")
const intentos = document.getElementById("intentos")
const attemptsText = document.getElementById("attempts")

let secretNumber = Math.round(Math.random() * 100)
let attempts = 0

button.addEventListener("click", checkGuess)

document.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    checkGuess()
  }
})

function checkGuess(){
  
  const guess = input.value
  
  if(attempts > 10){

    message.innerText = `perdiste, el numero era: ${guess}`


  }
  else{
    if(guess >= 1 && guess <= 100 && guess){
      
      intentos.innerText += `${guess},  `
      
      message.innerText += guess
      
      attempts++
      
      attemptsText.innerText = attempts
  
      if(guess == secretNumber){
        message.innerText = "¡Ganaste!"
      }
      
      if(guess < secretNumber){
      message.innerText = "El número es mayor"
      }
      
      if(guess > secretNumber){
        message.innerText = "El número es menor"
      }
      
    } else{
      
      alert("Ese numero no es valido")
      
    }
  }

}