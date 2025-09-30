/**
    * @class
    * @constructor
    * @classdesc Klass som hanterar grundläggande logik, såsom händelselyssnare
 */
function Desktop() {
    function init() {
        document.getElementById("icon-dice").addEventListener("click", this.createDiceApp.bind(this));
    }
    init.call(this);
}
/**
    * Instansierar en ny DiceApp-applikation.
    * 
    * @private
 */
Desktop.prototype.createDiceApp = function () {
    var diceApp = new DiceApp();
}

window.onload = function () {
    var desktop = new Desktop();
}