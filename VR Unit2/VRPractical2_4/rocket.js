class rocket{
    constructor(x,y,z){
        this.dy = 0;
        this.ddy = 1;

        let tip = document.createElement("cone");
        tip.setAttribute("position", {});
        tip.setAttribute("height", );
        tip.setAttribute("radius", );
        tip.setAttribute("color", "");
        
        let body = document.createElement("cylinder");
        body.setAttribute("position", {});
        body.setAttribute("height", );
        body.setAttribute("radius", );
        body.setAttribute("color", "");

        let thruster = document.createElement("cylinder");
        thruster.setAttribute("position", {});
        thruster.setAttribute("height", );
        thruster.setAttribute("radius", );
        thruster.setAttribute("color", "");

        let fire = document.createElement("cone");
        fire.setAttribute("position", {});
        fire.setAttribute("height", );
        fire.setAttribute("radius", );
        fire.setAttribute("color", "orange");

    }
    rise(){
        this.dy+=this.ddy;
        this.y += this.dy;
        this.obj.setAttribute("position",{y:this.y});
        if(this.y>100){
            this.y=rnd(-5,-2);
            this.dy=rnd(0,2);
        }
    }
}