/*
    Given the head of a linked list and an integer val, remove all the nodes of the linked list 
    that has Node.val == val, and return the new head.


Example 1:


Input: head = [1,2,6,3,4,5,6], val = 6
Output: [1,2,3,4,5]
Example 2:

Input: head = [], val = 1
Output: []
Example 3:

Input: head = [7,7,7,7], val = 7
Output: []
 

Constraints:

The number of nodes in the list is in the range [0, 104].
1 <= Node.val <= 50
0 <= val <= 50
*/

class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function buildLinkedList(arr) {
    let dummy = new Node(-1);
    let current = dummy;

    for(let val of arr) {
        current.next = new Node(val);
        current = current.next;
    }
    return dummy.next;
}

const removeElements = (head, val) => {
    let dummy = new Node(-1, head);
    let current = dummy;

    while(current.next) {
        if(current.next.val === val) {
            current.next = current.next.next; //Skip the node
        } else {
            current = current.next;
        }
    }
    return dummy.next;
}

const head = [1,2,6,3,4,5,6], val = 6;

let newHead = buildLinkedList(head);
console.log(removeElements(newHead, 6));