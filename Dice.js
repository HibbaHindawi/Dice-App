class Dice {
    constructor() {
        this.value = this.roll(); //sätter ett värde
    }

    roll() {
        this.value = Math.floor(Math.random() * 6) + 1;
        return this.value;
    }

    displayAsHTML() {
        var numberToWord = { //omvandlar nummer till ord
            1: 'one',
            2: 'two',
            3: 'three',
            4: 'four',
            5: 'five',
            6: 'six'
        };
        var wordValue = numberToWord[this.value];
        var li = document.createElement('li');
        li.className = "dice dice-side-" + wordValue;
        return li;
    }
}