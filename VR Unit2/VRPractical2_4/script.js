let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, ufos, rockets = [];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 

  for(let i=0; i<100; i++){
    let x = rnd(15,30);
    let z = rnd(-30,30);
    let ufo = new UFO(x,y,z);
    ufos.push(ufo)
  }

  for(let i=0; i<100; i++){
    let x = rnd(15,30);
    let z = rnd(-30,30);
    let rocket = new Rocket(x,y,z);
    rockets.push(rocket)
  }


  loop();
})

function loop(){

  for(let ufo of ufos){
    ufo.fall();
  }

  for(let rocket of rockets){
    rocket.rise();
  }

  
  window.requestAnimationFrame( loop );
}
