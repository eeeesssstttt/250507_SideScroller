var newElement = document.createElement("div");
newElement.innerHTML = "un texte";
console.log("this is what the new element contains: ");
console.log(newElement);

document.body.appendChild(newElement);

var infoMessage = function(event){
    console.log(event);
    if (event.key == "f"){
        alert("une alerte dans une fonction");
    }
}

// setTimeout(infoMessage, 3000);

console.log(newElement);

newElement.innerHTML = "Un texte - modif";

// newElement.addEventListener("click", infoMessage);
// document.addEventListener("keydown", infoMessage);

var monCanvas = document.createElement("canvas");
monCanvas.height = 250;
monCanvas.width = 250;
document.body.appendChild(monCanvas);
console.log(monCanvas);
var ctx = monCanvas.getContext("2d");
// ctx.fillStyle = "steelblue";
// ctx.fillRect(25,25,100,100);
// ctx.clearRect(50,50,100,100);
// ctx.strokeStyle = "blue";
// ctx.strokeRect(10, 10, 100, 100);

// var rectPosition = 0

// ctx.fillRect(rectPosition, 0, 100, 100);

// var moveRect = function(event){
//     ctx.clearRect(0,0,150,150);
    
//     if (event.key == "q"){
//         rectPosition -= 1;
//     }
//     else if (event.key == "d"){
//         rectPosition += 1;
//     }

//     ctx.fillRect(rectPosition, 0, 100, 100);
// // }

// document.addEventListener("keydown", moveRect);

var bgImg = new Image();
bgImgRight.src = "./img/rosalinam-right.png";
var bgImgRight = new Image();
bgImgRight.src = "./img/rosalinam-right.png";
var bgImgLeft = new Image();
bgImgLeft.src = "./img/rosalinam-left.png";
var bgImgDownRight = new Image()
bgImgDownRight.src = "./img/rosalinam-down-right.png";
var bgImgDownLeft = new Image();
bgImgLeft.src = "./img/rosalinam-down-left.png";
imagePositionX = 0;
imagePositionY = 0;

bgImgRight.onload = function(){
    ctx.drawImage(bgImgRight, imagePositionX, imagePositionY);
}

var moveImage = function(event){
    switch(event.key){
        case "q":
            imagePositionX -= 1;
            ctx.clearRect(0,0,250,250)
            ctx.drawImage(bgImgLeft, imagePositionX, imagePositionY);
            break;
        case "d":
            imagePositionX += 1;
            ctx.clearRect(0,0,250,250)
            ctx.drawImage(bgImgRight, imagePositionX, imagePositionY);
            break;
        case "z":
            imagePositionY -= 1;
            ctx.clearRect(0,0,250,250)
            ctx.drawImage(bgImgRight, imagePositionX, imagePositionY);
            break;
        case "s":
            imagePositionY += 1;
            ctx.clearRect(0,0,250,250)
            ctx.drawImage(bgImgLeft, imagePositionX, imagePositionY);
            break;
    }
}

document.addEventListener("keydown", moveImage);
