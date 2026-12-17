/*
    Linked List Cycle

    Given head, the head of a linked list, determine if the linked list has a cycle in it.

    There is a cycle in a linked list if there is some node in the list that can be reached again 
    by continuously following the next pointer. Internally, pos is used to denote the index of the 
    node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

    Return true if there is a cycle in the linked list.
    Otherwise return false.

    Example 1:

    Input: head = [3, 2, 0, -4], pos = 1
    Output: true

    Example 2:

    Input: head = [1, 2], pos = 0
    Output: true

    Example 3:

    Input: head = [1], pos = -1
    Output: false
*/

//First we need to create a class Node because in javaScript there's no buit-in linkedList

class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

//Second we need to build a linkedList based on the provided array

function buidLinkedList(arr) {
    let dummy = new Node(-1);
    let current = dummy;

    for (const val of arr) {
        current.next = new Node(val);
        current = current.next;
    }

    return dummy.next;
}
const tab = [1, 2]; //pos = 0

let head = buidLinkedList(tab);

//Thirst we need to create a cycle at the position that the interviewer gave us 

function createCyle(input, pos) {
    if(pos === -1) return input;

    let tail = head;
    let cycleNode = null;
    let index = 0;
    let current = head;

    while(current) {
        if(index === pos) {
            cycleNode = current;
        }

        tail = current;
        current = current.next;
        index++;
    }

    tail.next = cycleNode;
    return head;
}

createCyle(head, 0);

//The last step is now to create a function which determine if there's a cycle in our 
//LinkedList if that's the case we return true otherwise we return false.

/**
 * 
 * @param {Node} input 
 * @param {boolean}
 */
const hasCycle = function(input) {
    let slow = input;
    let fast = input;

    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if(slow == fast) {
            return true;
        }
    }
    return false;
}

console.log(hasCycle(head));