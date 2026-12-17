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

/*
    My interview though process

    Is time complexity more important than space complexity ?
    Is there more than one solution ?

    Main goal
    The goal is to determine whether the linked list contains a cycle.

    Naive or Brute force solution
    Store visited nodes in a Set
    If we see the same node again → cycle

    Optimal solution
    The fast pointer moves twice as fast as the slow pointer.
    If there is a cycle, they will eventually meet inside the cycle.
    If there is no cycle, the fast pointer will reach the end (null).
*/

/*
    Since javaScript doesn't have a built-in linkedList we need to build one and create a cycle by manipulating pointers
    I mean that's my job as a software engineer to build solution when there's no built-in solution.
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

const input = [3, 2, 0, -4], pos = 1;

let head = buildLinkedList(input);

//Now that we have our linkedList, we need to manipulate the pointers to create a cycle at position 1

const createCycle = (head, pos) => {
    if(pos === -1) return head;

    let tail = head;
    let cycleNode = null;
    let current = head;
    let index = 0;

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

createCycle(head, 1);

//Brute Force solution
const hasCycleBrute = (head) => {//Big O => time complexity O(n), space compexity O(n)

    const seen = new Set();
    let current = head;

    while (current) {

        if (seen.has(current)) {
            return true;
        }

        seen.add(current);
        current = current.next;
    }

    return false;
}

/** 
 * Optimal solution Big O => time complexity O(n), space compexity O(1)
 * @param {Node} input
 * @param {boolean}
 */  

const hasCycle = (input) => {
    let slow = input;
    let fast = input;

    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }
    return false;
}

console.log(hasCycle(head));