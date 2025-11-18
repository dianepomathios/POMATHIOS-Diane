let imgListe = [];

let reset = 0;
let compteur = 0; 
let gomme =0;
let imgMasque = [];
let bgImage; // nouvelle image de fond



let newFeuille;

let pinceau; 

let size =10;

let x=100;
let y=100;

function preload(){
for (let i = 1; i <6; i++) {//importer les images pinceaux
    
	imgListe[i-1]=loadImage('images/brushes/bursh ('+i+').png');   
	}   


    for (let i = 1; i <7; i++) {//importer les images masque
	imgMasque[i-1]=loadImage('images/formes/forme ('+i+').png');   
	} 

    bgImage = loadImage('images/fond/seabg.jpg');

}

function setup() {
        rectMode(CENTER)
        angleMode(DEGREES)
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);
		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(100,0) //choisir la taille ici
	}

    for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,height*1.5) //choisir la taille ici
	}

 x=width/2
 y=height/2

//  image(bgImage, width/2, height/2, width, height);

////création d'un masque : 
    newFeuille = createGraphics(width,height)
    newFeuille.background(255);
    newFeuille.blendMode(REMOVE);
    newFeuille.imageMode(CENTER)
    newFeuille.image(imgMasque[1],width/2,height/2, 2500,2500,80)
}

  function draw(){


//     background(255)
// let step =50
// blanc
    // y =noise (200+frameCount*0.005)*height
    // x =noise (frameCount*0.005)*width
    // fill(2207, 190, 118, 20)
    // noStroke()
    // image (imgListe[4],x,y,600,600)
    
//rose
    y =noise (200+frameCount*0.01)*height
    x =noise (frameCount*0.01)*width
     tint(135, 41, 80,99)
    image(imgListe[1],x,y,2000,2000)

    //vert
    let y1 =noise (500+frameCount*0.01)*height
    let x1 =noise (frameCount*0.01)*width
     tint(158, 181, 83, 90)
    image(imgListe[compteur],x1,y1, size,size)
   
   
	// 	image(imgListe[compteur],mouseX,mouseY) //dessiner 
        // noTint()
        // image(newFeuille,width/2,height/2)*

         noTint();
    push();
    let shakeAmount = 23; // amplitude du tremblement
    let shakeX = (noise(frameCount*0.1)-0.5) * shakeAmount*2;
    let shakeY = (noise(frameCount*0.1 + 1000)-0.5) * shakeAmount*2;
    translate(width/2 + shakeX, height/2 + shakeY);
    image(newFeuille, 0, 0); // on dessine au centre après translation
    pop();

// translate(300,300)
// rotate(mouseX)
//     image(imgListe[1],0,0)
    // square(0,0,20


reset++;
if(reset>200){
    reset =0
    newFeuille.blendMode(BLEND);
      newFeuille.background(255);
    newFeuille.blendMode(REMOVE);
    newFeuille.imageMode(CENTER);
    // tint(255,125)
    newFeuille.image(random(imgMasque),width/2,height/2, 800+random(-10000,10000),800+random(-10000,10000))
}

//  push()
//  translate(mouseX,mouseY)
//  rotate(frameCount)
//  image(imageListe[compteur],0,0)
// pop()
// image(imageListe[compteur],100,50)    

 }

  

function mouseDragged(){
    
    // violet
    tint(118, 71, 120, 98)
	image(imgListe[4],mouseX,mouseY,800,800) //dessiner 
    
}

function mousePressed(){ // changer d'image au clic
                compteur+=1  
	   if(compteur>imgListe.length-1){
        compteur = 0;
        }
}


function keyPressed(){ /// mode gomme ou dessin 
    
console.log(size)

    if(key=='ArrowUp'){
    size+=20
    }

     if(key=='ArrowDown'){
     size-=20
     }
    }

        //   if(gomme == 1){
        //         gomme =0
        //         blendMode(BLEND)
        // }else{
        //         gomme = 1
        //         blendMode(REMOVE)
        // }
     