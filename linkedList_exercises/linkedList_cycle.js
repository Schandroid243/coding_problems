/*
    Linked List Cycle

    Problem: Determine if a linked list has a cycle in it.
*/

const tab = [3, 2, 0, -4];

class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function createLinkedList(arr) {
    let dummy = new Node(-1);
    let current = dummy;

    for(let val of arr) {
        current.next = new Node(val);
        current = current.next;
    }
    return dummy.next;
}

let head = createLinkedList(tab);
//Cycle at pos 2
let tail = head;
let cycleNode = head.next.next;
while(tail.next !== null) {
    tail = tail.next;
}
tail.next = cycleNode;
/**
 * 
 * @param {Node} head 
 * @param {boolean}
 */

const hasCycle = function(head) {
    let slow = head;
    let fast = head;

    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if(slow === fast){
            return true
        }
    }
    return false;
}

console.log(hasCycle(head));