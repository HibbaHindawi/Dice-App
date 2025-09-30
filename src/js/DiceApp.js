/**
    * @class
    * @constructor
    * @classdesc En klass som hanterar tärningsapplikationen.
 */
function DiceApp() {
    /**
     * Array som innehåller alla tärningar
     * @type {Array}
     */
    this.dice = [];
    
    /**
     * Det totala antalet poäng från tärningarna
     * @type {number}
     */
    this.total = 0;
    
    /**
     * Kontrollvariabel för att spåra om fönstret dras.
     * @type {boolean}
     */
    this.isDragging = false;

    /**
     * X-offset vid dragning av fönstret.
     * @type {number}
     */
    this.offsetX = 0;

    /**
     * Y-offset vid dragning av fönstret.
     * @type {number}
     */
    this.offsetY = 0;

    /**
     * Verktygslistans '<ul>'-element.
     * @type {Object|null}
     */
    this.toolUl = null;

    /**
     * Referens till fönstrets huvud '<div>'-element.
     * @type {Object|null}
     */
    this.windowDiv = null;

    this.render();
}

/**
    * Renderar fönstret för DiceApp och lägger till det i DOM. Skapar och sätter upp alla nödvändiga element. Lägger till händelsehantering och säkerställer att fönstret kan dras.
    * 
    * @private
 */
DiceApp.prototype.render = function () {
    var parentDiv = document.getElementById("page-content-wrapper");
    this.windowDiv = document.createElement('div');
    this.windowDiv.className = "dice-window-wrapper";

    var menuBar = this.createMenubar();
    this.windowDiv.appendChild(menuBar);

    var toolbar = this.createToolbar();
    this.windowDiv.appendChild(toolbar);

    var contentArea = this.createContentWindow();
    this.windowDiv.appendChild(contentArea);

    parentDiv.appendChild(this.windowDiv);

    this.addEventListeners();
    this.setHighestZIndex(this.windowDiv);
    this.addDragFunctionality(menuBar);
    this.updateTotal();
}

/**
 * Skapar HTML-element för menyraden samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för menyraden
 */
DiceApp.prototype.createMenubar = function(){
    var menuBar = document.createElement('div');
    menuBar.className = "dice-menubar-wrapper";
    var closeBtn = document.createElement('div');
    closeBtn.className = "close";
    menuBar.appendChild(closeBtn);
    return menuBar;
}
/**
 * Skapar HTML-element för Verktygsraden samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för verktygsraden
 */
DiceApp.prototype.createToolbar = function(){
    var toolbar = document.createElement("div");
    toolbar.className = "dice-toolbar-wrapper";
    this.toolUl = document.createElement("ul");
    
    var addLi = this.createAddBtn();
    this.toolUl.appendChild(addLi);

    var removeLi = this.createRemoveBtn();
    this.toolUl.appendChild(removeLi);

    var rollLi = this.createRollBtn();
    this.toolUl.appendChild(rollLi);

    var counterLi = this.createCounterbar();
    this.toolUl.appendChild(counterLi);

    toolbar.appendChild(this.toolUl);
    return toolbar;
}
/**
 * Skapar HTML-element för Lägg till knappen samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för "lägg till"-knappen
 */
DiceApp.prototype.createAddBtn = function(){
    var addLi = document.createElement("li");
    addLi.className = "add";
    return addLi;
}
/**
 * Skapar HTML-element för Ta bort knappen samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för "Ta bort"-knappen
 */
DiceApp.prototype.createRemoveBtn = function(){
    var removeLi = document.createElement("li");
    removeLi.className = "remove";
    return removeLi;
}
/**
 * Skapar HTML-element för Kasta knappen samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för "Kasta"-knappen
 */
DiceApp.prototype.createRollBtn = function(){
    var rollLi = document.createElement("li");
    rollLi.className = "roll";
    return rollLi;
}
/**
 * Skapar HTML-element för poängvisaren samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för poängvisaren
 */
DiceApp.prototype.createCounterbar = function(){
    var counterLi = document.createElement("li");
    var counterUl = document.createElement("ul");
    counterUl.className = "dice-toolbar-counter-wrapper";
    counterLi.appendChild(counterUl);
    return counterLi;
}
/**
 * Skapar HTML-element för innehållsfönstret samt tilldelar specifika CSS-klasser, returnerar slutligen huvudelementet
 * @private
 * @returns {Node} - HTML-taggen för innehållsfönstret
 */
DiceApp.prototype.createContentWindow = function(){
    var contentArea = document.createElement('div');
    contentArea.className = "dice-content-wrapper";
    return contentArea;
}

/**
    * Lägger till händelselyssnare för interaktioner i fönstret. Hanterar klick på "lägg till", "ta bort", "rulla tärningar" och "stäng". Gör att fönstret flyttas fram i Z-index när det klickas.
    * 
    * @private 
 */
DiceApp.prototype.addEventListeners = function () {
    this.onAddDice = this.addDice.bind(this);
    this.onRemoveDice = this.removeDice.bind(this);
    this.onRollDice = this.rollDice.bind(this);
    this.onCloseWindow = this.closeWindow.bind(this);
    this.onSetHighestZIndex = function () {
        this.setHighestZIndex(this.windowDiv);
    }.bind(this);

    this.windowDiv.querySelector('.add').addEventListener('click', this.onAddDice);
    this.windowDiv.querySelector('.remove').addEventListener('click', this.onRemoveDice);
    this.windowDiv.querySelector('.roll').addEventListener('click', this.onRollDice);
    this.windowDiv.querySelector('.close').addEventListener('click', this.onCloseWindow);
    this.windowDiv.addEventListener("mousedown", this.onSetHighestZIndex);
};


/**
    * Uppdaterar innehållet i applikationen genom att skapa en lista med tärningar och lägga till dem i DOM. Anropar slutligen 'updateTotal' för att uppdatera den totala poängen.
    * 
    * @private
 */
DiceApp.prototype.updateContent = function () {
    var contentWrapper = this.windowDiv.querySelector('.dice-content-wrapper');
    contentWrapper.innerHTML = "";
    var ul = document.createElement('ul');

    this.dice.forEach(function (die) {
        ul.appendChild(die.getLi());
    }.bind(this));

    contentWrapper.appendChild(ul);
    this.updateTotal();
}

/** 
    * Funktion som uppdaterar det totala antalet poäng som visas i gränssnittet.
    * 
    * @private
 */
DiceApp.prototype.updateTotal = function () {
    var totalElem = this.windowDiv.querySelector(".dice-toolbar-counter-wrapper");
    totalElem.innerHTML = "";
    this.total = 0;
    this.dice.forEach(function (die) {
        this.total += die.getValue();
    }.bind(this));

    var totalString = this.total.toString().padStart(5, '0');

    for (var i = 0; i < totalString.length; i++) {
        var digit = totalString[i];
        var li = document.createElement('li');
        li.className = this.getDigitClass(digit);
        totalElem.appendChild(li);
    }
}

/**
    * Räknar ut antalet tillåtna tärningar baserat på tärningarnas storlek, mellanrum och förälderföntrets storlek
    * 
    * @private
    * @returns {number} Summan av antal rader och kolumner
 */
DiceApp.prototype.getMaxDiceCount = function () {
    var contentWrapper = this.windowDiv.querySelector('.dice-content-wrapper');
    var dieSize = 25;
    var gap = 8;
    var totalDieSize = dieSize + gap;

    var cols = Math.floor(contentWrapper.clientWidth / totalDieSize);
    var rows = Math.floor(contentWrapper.clientHeight / totalDieSize);

    return rows * cols;
};

/**
    * Lägger till en ny tärning i applikationens 'dice'-array om antalet tärningar är mindre än 40. Anropar sedan funktionerna 'playClickSound' och 'updateContent'.
    * 
    * @private
    * 
 */
DiceApp.prototype.addDice = function () {
    var maxDice = this.getMaxDiceCount();
    if (this.dice.length >= maxDice) return;
    var newDie = new Dice();
    this.dice.push(newDie);
    this.playClickSound();
    this.updateContent();
}

/**
    * Tar bort en tärning från applikationens 'dice'-array om antalet tärningar är större än 0. Anropar sedan funktionerna 'playClickSound' och 'updateContent'.
    * 
    * @private
 */
DiceApp.prototype.removeDice = function () {
    if (this.dice.length <= 0) return;
    this.dice.pop();
    this.playClickSound();
    this.updateContent();
}

/**
    * Kastar om varje tärning genom att gå igenom varje tärning i dice-arrayen och anropar deras roll()-funktion. Anropar slutligen playClickSound() och updateContent()
    * 
    * @private
 */
DiceApp.prototype.rollDice = function () {
    this.dice.forEach(function (die) {
        die.roll();
    });
    this.playClickSound();
    this.updateContent();
}

/**
    * Rensar dice-arrayen och händelselyssnare, samt tar bort instansen av DiceApp
    * 
    * @private
 */
DiceApp.prototype.closeWindow = function () {
    this.dice = [];
    this.removeEventListeners(this.windowDiv.querySelector('.dice-menubar-wrapper'));
    this.windowDiv.remove();
}

/**
    * Tar bort händelselyssnare för fönstret samt händelselyssnare för drag-funktionalitet
    * 
    * @private
    * @param {Object} menuBar 
 */
DiceApp.prototype.removeEventListeners = function (menuBar) {
    this.windowDiv.querySelector('.add').removeEventListener('click', this.onAddDice);
    this.windowDiv.querySelector('.remove').removeEventListener('click', this.onRemoveDice);
    this.windowDiv.querySelector('.roll').removeEventListener('click', this.onRollDice);
    this.windowDiv.querySelector('.close').removeEventListener('click', this.onCloseWindow);
    this.windowDiv.removeEventListener('mousedown', this.onSetHighestZIndex);

    menuBar.removeEventListener('mousedown', this.onDragStart);
    document.removeEventListener('mousemove', this.onDragMove);
    document.removeEventListener('mouseup', this.onDragEnd);
};

/**
    * Spelar upp 'add.wav' ljudfilen
    * 
    * @private
 */
DiceApp.prototype.playClickSound = function () {
    var audio = new Audio('src/wav/add.wav');
    audio.play();
}

/**
    * En variabel som håller reda på det högsta Z-index-värdet för alla instanser av DiceApp. Används för att ge fönstren unika Z-index-värden.
    * 
    * @type {number} - Värdet av högsta Z-index
 */
DiceApp.prototype.highestZIndex = 0;

/**
    * Ändrar instansens Z-index till det högsta värdet och uppdaterar den statiska variabeln 'highestZIndex' för DiceApp.
    * 
    * @private
    * @param {Object} app - Fönstrets DOM-element som får det nya Z-indexet.
 */
DiceApp.prototype.setHighestZIndex = function (app) {
    DiceApp.prototype.highestZIndex = DiceApp.prototype.highestZIndex + 1;
    app.style.zIndex = DiceApp.prototype.highestZIndex;
}

/**
    * Lägger till händelselyssnare för att aktivera dragning av fönstret via menyraden. Gör det möjligt att dra fönstret genom att klicka och hålla ned musen på menyraden.
    * 
    * @private
    * @param {Object} menuBar - Instansens menyrad som används för att dra fönstret.
 */
DiceApp.prototype.addDragFunctionality = function (menuBar) {
    this.onDragStart = function (e) {
        this.isDragging = true;
        this.windowDiv.style.opacity = "0.75";
        this.offsetX = e.clientX - this.windowDiv.getBoundingClientRect().left;
        this.offsetY = e.clientY - this.windowDiv.getBoundingClientRect().top;
        menuBar.style.cursor = 'grabbing';
    }.bind(this);

    this.onDragMove = function (e) {
        if (this.isDragging) {
            var x = e.clientX - this.offsetX;
            var y = e.clientY - this.offsetY;

            if (y < 22) {
                y = 22;
            }
            this.windowDiv.style.left = x + "px";
            this.windowDiv.style.top = y + "px";
        }
    }.bind(this);

    this.onDragEnd = function () {
        if (this.isDragging) {
            this.isDragging = false;
            this.windowDiv.style.opacity = "1";
            menuBar.style.cursor = 'grab';
        }
    }.bind(this);

    menuBar.addEventListener('mousedown', this.onDragStart);
    document.addEventListener('mousemove', this.onDragMove);
    document.addEventListener('mouseup', this.onDragEnd);
}

/**
    * Returnerar den bokstavliga representationen av en given siffra.
    * Används för att mappa siffror (0–9) till deras motsvarande textrepresentationer.
    * 
    * @private
    * @param {string} digit - En enkel siffra i form av en sträng.
    * @returns {string} - Bokstavlig representation av siffran, eller 'zero' om siffran är ogiltig.
*/
DiceApp.prototype.getDigitClass = function (digit) {
    var digitMap = {
        '0': 'zero',
        '1': 'one',
        '2': 'two',
        '3': 'three',
        '4': 'four',
        '5': 'five',
        '6': 'six',
        '7': 'seven',
        '8': 'eight',
        '9': 'nine'
    };
    return digitMap[digit] || 'zero';
}
