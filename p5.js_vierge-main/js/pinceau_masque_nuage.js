
let imgListe = [];
let imgMasque = [];
let compteur = 0; 
let gomme =0;


let newFeuille;

let pinceau;

function preload(){
for (let i = 1; i <8; i++) {//importer les images 
	imgListe[i-1]=loadImage('images/nuages ('+i+').png');   
	}   

        for (let i = 1; i <10; i++) {//importer les images 
	imgMasque[i-1]=loadImage('images/masque/masque ('+i+').png');   
	}   

    pinceau = loadImage('images/brushtest.png')

}



function setup(){
        //frameRate(2)
        pinceau.resize(100,0)
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);
		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(100,0) //choisir la taille ici
}

        for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,100) //choisir la taille ici
}

newFeuille = createGraphics(width,height);
newFeuille.background(255);
newFeuille.blendMode(REMOVE);
newFeuille.imageMode(CENTER)
newFeuille.image(imgMasque[0],width/2,height/2)
}

function draw(){

  tint(255,0,0)
       image(pinceau,mouseX,mouseY) //dessiner
       noTint()
    image((newFeuille),width/2,height/2)
}
		

function mousePressed(){ // changer d'image au clic
				compteur++ 
	   if(compteur>imgListe.length-1){
        compteur = 0;
        }
}


function keyPressed(){ /// mode gomme ou dessin 
          if(gomme == 1){
                gomme =0
                blendMode(BLEND)
        }else{
                gomme = 1
                blendMode(REMOVE)
        }

}
