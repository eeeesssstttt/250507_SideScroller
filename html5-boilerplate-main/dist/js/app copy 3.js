var createHero = function(imgPath){
    var self = {};
    var x = 0;
    var y = 0;
    var vx = 0;
    var vy = 0;

    var newImage = new Image();
    newImage.src = imgPath;
    var getSpeed = function(){
        return [vx, vy];
    }
    var setSpeed = function (vitesseX, vitesseY){
        vx = vitesseX;
        vy = vitesseY;
    }
    

    self.setSpeed = setSpeed;
    self.getSpeed = getSpeed
    self.image = newImage;
    self.x = x;
    self.y = y;
    return self;
}

var createIO = function(hero){
    function useKeyDown(event){
        if(event.key == "d"){
            hero.setSpeed(2, 0);
        }
        else if(event.key == "q"){
            hero.setSpeed(-2, 0);
        }
        console.log(hero.getSpeed());
    }
    document.addEventListener("keydown", useKeyDown);
}

var createPhysics = function(hero){
    var self = {};
    var calculate = function(){
        var currentSpeed = hero.getSpeed();
        console.log(hero.currentSpeed);
        hero.x = hero.x + hero.currentSpeed[0];
    }

    self.calculate = calculate;
    return self;
}

var createRenderEngine2d = function(hero){
    var self = {};
    var canvas = document.createElement("canvas");
    canvas.height = 200;
    canvas.width = 500;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var update = function (){
        ctx.clearRect(0, 0, 1000, 1000)
        ctx.fillRect(hero.x, 25, 100, 100);
    }
    self.update = update;
    return self;
}

// ///execution
// var frame = 0;

var cat = createHero("./img/rosalinam-right.png");
var io = createIO(cat);
var physics = createPhysics(cat);
var renderEngine2d = createRenderEngine2d(cat)
console.log(cat);

var executeGame = function(){
    // frame++;
    physics.calculate();
    renderEngine2d.update()
    // console.log(frame);
    console.log(cat)
    window.requestAnimationFrame(executeGame);
}

window.requestAnimationFrame(executeGame);