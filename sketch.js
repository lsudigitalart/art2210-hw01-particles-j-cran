let particles = []
let randomX,randomY
let timer = 0
let interval = 500

function preload(){
    bush = loadImage('Firefly_Bush.png')
    swampBackground = loadImage('swamp.png')
}

function setup(){
 createCanvas(900,600);
}

function draw(){
 background(swampBackground);
 fill(255);
 textFont('courier new')
 textSize(36);
 text('Press any key to add wind',15,40);

 noStroke();
 
 image(bush,10,400,windowWidth/12,windowHeight/5);
 image(bush,160,450,windowWidth/12,windowHeight/5);
 image(bush,300,380,windowWidth/12,windowHeight/5);
 image(bush,450,395,windowWidth/12,windowHeight/5);
 image(bush,600,380,windowWidth/12,windowHeight/5);
 image(bush,750,460,windowWidth/12,windowHeight/5);

randomX = random(0,900);
randomY = random(400,500);

if(millis() - timer > interval) {
    particles.push(new Particle(randomX, randomY))
    timer = millis();
  }

  for(let i = 0; i < particles.length; i++) {
    particles[i].display();
    particles[i].update();
  }

}

class Particle {
  
  constructor(tx, ty){
    
    this.tx = tx;
    this.ty = ty;
    this.tSize = random(5,30);
  }

  display() {
    fill(232, 229, 144)
    rect(this.tx, this.ty,this.tSize)
  }

  update() {
    this.ty--;

    if (keyIsPressed){
        this.tx++;
        
    }
  }


}

