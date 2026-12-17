//reference type
var object1 = { value: 10 };
var object2 = object1;
var object3 = { value: 10 };


//context vs scope 
console.log(this);


//instantiation
class Player {
    constructor(name, type) {
        console.log('player', this);
        this.name = name;
        this.type = type;
    }

    introduce() {
        console.log(`Hi i am ${this.name}, I'm a ${this.type}`);
    }
}

class Wizards extends Player {
    constructor(name, type) {
        super(name, type)
        console.log('wizard', this);
    }

    player() {
        console.log(`WEEEEEEEEEEEEE, i'm a ${this.type}`);
    }
}

const wizard1 = new Wizards('Shelly', 'Healer');
const wizard2 = new Wizards('Shawn', 'Dark Magic');

wizard1.player();

wizard2.introduce();