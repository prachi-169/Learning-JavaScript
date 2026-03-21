let gamenum=25;
let usernum=prompt("Guess the game number");
//The prompt() function in JavaScript is primarily used to display a dialog box 
// that asks the user for a small piece of input (usually text or a number) in a web browser. 
// It is a simple, built-in method for basic user interaction
while(usernum != gamenum){
usernum=prompt("You have entered a wrong number, Guess again!");
}

console.log("congrats! You get the right number.");
