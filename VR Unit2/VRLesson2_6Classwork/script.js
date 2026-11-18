let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  
  mechTemplate = document.getElementById("mech-1");

  for(let x = 1; x < 20; x += 1){
    for(let z = -10; z < 10; z += 2){
      let m = new Mech(x, 1, z);
      army.push(m)
    }
  }
 
  loop();
})
function loop(){
  

  window.requestAnimationFrame( loop );
}
