/** 
    * @class
    * @constructor
    * @classdesc Klass som representerar en tärning.
 */
function Dice() {
    /**
     * @type {Object} liElem - li-element.
     */
    this.liElem = document.createElement('li');
    
    /**
     * @type {number} value - Tärningens värde.
     */
    this.value = this.roll();
}

/**
    * Genererar ett värde mellan 1 och 6
    * 
    * @public
    * @returns {number} - Den genererade värdet
 */
Dice.prototype.roll = function () {
    this.value = Math.floor(Math.random() * 6) + 1;
    this.liElem.className = "dice dice-side-" + this.valueAsString();
    return this.value;
};

/**
    * Returnerar tärningens värde
    * 
    * @public
    * @returns {number} - Tärningens värde
 */
Dice.prototype.getValue = function () {
   return this.value;
};

/**
    * Hämtar li-elementet för tärningen
    *
    * @returns {Object} Ett <li>-element som representerar tärningen.
    * @public
 */
Dice.prototype.getLi = function() {
    return this.liElem;
};

/**
    * Omvandlar värdet till dess representativa ord och returnerar resultatet i form av HTML-kod.
    * 
    * @returns {string} Ord-representationen av värdet (t.ex. 'one', 'two', etc.)
    * @private
 */
Dice.prototype.valueAsString = function() {
    var numberToWord = {
        1: 'one',
        2: 'two',
        3: 'three',
        4: 'four',
        5: 'five',
        6: 'six'
    };
    return numberToWord[this.value];
};
