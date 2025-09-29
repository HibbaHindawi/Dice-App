class Desktop{
    constructor(){
        this.init(); //anropar metoden init
        this.highestZIndex = 1;
    }

    init(){
        document.getElementById("icon-dice").addEventListener("click", ()=> {
            this.createDiceApp();
        });
        document.getElementById("icon-clock").addEventListener("click", ()=> {
            this.createClockApp();
        });
    }

    createDiceApp(){
        var diceApp = new DiceApp(); //skapar nytt objekt
        diceApp.render(); //anropar metoden för att visa fönstret
        this.bringToFront(diceApp.window);
        diceApp.window.addEventListener("mousedown", () => {
            this.bringToFront(diceApp.window);
        });
    }
    createClockApp(){
        console.log("new clock");
    }
    bringToFront(window){
        this.highestZIndex += 1;
        window.style.zIndex = this.highestZIndex;
    }
}

window.addEventListener("DOMContentLoaded", () => {
    new Desktop();
})