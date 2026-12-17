/*
    Implementing our first linked list 
*/

// 10 --> 5 --> 16

let myLinkedList = {
    head: {
        value: 10,
        next: {
            value: 5,
            next: {
                value: 16,
                next: null
            }
        }
    }
}

//Let's do it like a class

class LinkedList {
    constructor(value) {
        this.head = {
            value: value,
            next: null
        };
        this.tail = this.head;
        this.length = 1;
    }
}

const my_linkedList = new LinkedList(10);
console.log(my_linkedList);