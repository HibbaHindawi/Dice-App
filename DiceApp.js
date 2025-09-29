class DiceApp {
    constructor() {
        this.dice = []; //sätter antal tärningar till 0
        this.total = 0;
        this.window = null; //används för att spara referens till fönstret
        this.isDragging = false; //kontroll för att kolla om fönstret dras
        this.offsetX = 0;
        this.offsetY = 0;
        this.toolUl = null; //används för att uppdatera visningen av poäng
    }

    render() {
        var parentDiv = document.getElementById("page-content-wrapper");
        var windowDiv = document.createElement('div');
        windowDiv.className = "dice-window-wrapper";

        //menybar
        var menuBar = document.createElement('div');
        menuBar.className = "dice-menubar-wrapper";
        var closeBtn = document.createElement('div');
        closeBtn.className = "close";
        menuBar.appendChild(closeBtn);
        windowDiv.appendChild(menuBar);

        //toolbar
        var toolbar = document.createElement("div");
        toolbar.className = "dice-toolbar-wrapper";
        var toolUl = document.createElement("ul");
        toolUl.innerHTML = `
            <li class="add"></li>
            <li class="remove"></li>
            <li class="roll"></li>
            <li>
                <ul class ='dice-toolbar-counter-wrapper'>
                </ul>
            </li>
        `;
        this.toolUl = toolUl;
        toolbar.appendChild(toolUl);
        windowDiv.appendChild(toolbar);

        //contentArea
        var contentArea = document.createElement('div');
        contentArea.className = "dice-content-wrapper";

        windowDiv.appendChild(contentArea);

        parentDiv.appendChild(windowDiv);
        this.window = windowDiv;
        this.addEventListeners();
        this.addDragFunctionality(menuBar);
        this.updateTotal();
    }

    addEventListeners() {
        this.window.querySelector('.add').addEventListener('click', () => this.addDice());
        this.window.querySelector('.remove').addEventListener('click', () => this.removeDice());
        this.window.querySelector('.roll').addEventListener('click', () => this.rollDice());
        this.window.querySelector('.close').addEventListener('click', () => this.close());
    }
    addDice() {
        if (this.dice.length >= 40) return;
        var newDie = new Dice();
        this.dice.push(newDie);
        console.log(newDie);
        this.playClickSound();
        this.updateContent();
    }
    removeDice() {
        this.dice.pop();
        this.playClickSound();
        this.updateContent();
    }
    rollDice() {
        this.dice.forEach(die => {
            die.roll();
        });
        this.playClickSound();
        this.updateContent();
    }

    updateContent() {
        var contentWrapper = this.window.querySelector('.dice-content-wrapper');
        contentWrapper.innerHTML = "";
        var ul = document.createElement('ul');
        this.dice.forEach(die => {
            var li = die.displayAsHTML();
            ul.appendChild(li);
        })
        contentWrapper.appendChild(ul);
        this.updateTotal();
    }
    updateTotal() {
        var totalElem = this.window.querySelector(".dice-toolbar-counter-wrapper");
        totalElem.innerHTML = "";
        this.total = this.dice.reduce((sum, dice) => sum + dice.value, 0);
        var totalString = this.total.toString().padStart(5, '0');
        for (var digit of totalString) {
            var li = document.createElement('li');
            li.className = this.getDigitClass(digit);
            totalElem.appendChild(li);
        }
    }
    getDigitClass(digit) {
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
        return digitMap[digit] || 'zero'; // Default to 'zero' if digit is invalid
    }
    close() {
        this.window.remove();
    }

    addDragFunctionality(menuBar) {
        menuBar.addEventListener('mousedown', (event) => {
            this.isDragging = true;
            this.window.style.opacity = "0.75";
            this.offsetX = event.clientX - this.window.getBoundingClientRect().left;
            this.offsetY = event.clientY - this.window.getBoundingClientRect().top;
            menuBar.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (event) => {
            if (this.isDragging) {
                // Beräkna den nya positionen för fönstret baserat på musens rörelse.
                var x = event.clientX - this.offsetX;
                var y = event.clientY - this.offsetY;
                
                if (y < 22) {
                    y = 22; // Keep the top position at or below 22px
                }
                // Flytta fönstret.
                this.window.style.left = x + "px";
                this.window.style.top = y + "px";
            }
        });

        document.addEventListener('mouseup', () => {
            if (this.isDragging) {
                // Stoppa dragningen.
                this.isDragging = false;
                this.window.style.opacity = "1";
                menuBar.style.cursor = 'grab';
            }
        });
    }

    playClickSound() {
        this.audio = new Audio('src/wav/add.wav');
        this.audio.play();
    }
}