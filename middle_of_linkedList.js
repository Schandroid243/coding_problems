/*
    Find the middle of linked list.

    Input: tab = [0, 1, 2, 3, 4]
    Output: 2

    If the number of nodes is even, then return the second middle node

    Input: tab = [0, 1, 2, 3, 4, 5]
    Output: 3
*/

/*
    Two pointers pattern exercise no need for interview thought process here
*/

const tab = [0, 1, 2, 3, 4, 5];

class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

let head = new Node(tab[0]);
let current = head;

for(let i = 0; i < tab.length; i++) {
    current.next = new Node(tab[i]);
    current = current.next;
}

/**
 * 
 * @param {Node} head 
 * @param {number}
 */

function middle_of_linkedList(head) {
    let slow = head;
    let fast = head;

    while(fast && fast.next) {
        fast = fast.next.next;
        slow = slow.next;
    }
    return slow.val;
}

console.log(middle_of_linkedList(head));