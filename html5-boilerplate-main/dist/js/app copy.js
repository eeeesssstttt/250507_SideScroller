// var thisCat = {hp:9};
// var catHealth = thisCat["hp"];
// var question = prompt("Ask a question: ")

// alert("Your cat's health: " + catHealth);
// alert(question) ///prints prompt response recorded in var question

// if (catHealth == 9){
//     alert("condition met.")
// }

var printer = {
    name: "Printer", 
    hp: 10, 
    introductoryMessage: "Hello. I am the printer.", 
    question: "Did you buy ink?",
}
var userResponse;

function damage(target, damagePoints){
    return target.hp -= damagePoints;
}

alert(printer.introductoryMessage);

userResponse = prompt(printer.question);

if (userResponse.toLowerCase() == "no"){
    damage(printer, 5);
    alert("Oh...");
}
else if(userResponse.toLowerCase() == "yes") {
    alert("I thought they didn't sell my cartridges anymore... Are those vintage?");
    alert("game over");
}
else{
    alert("That wasn't very thoughtful of you.");
}

alert(printer.hp);



