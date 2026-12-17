/*
    Given the head of singly linked list, return the middle node of the linked list.
    If there are two middle nodes, return the second middle node.

    Example 1:

    Input: head = [1, 2, 3, 4, 5]
    Output: [3, 4, 5]

    Explanation: 
    The middle node of the list is node 3.

    Example 2:

    Input: head = [1, 2, 3, 4, 5, 6]
    Output: [4, 5, 6]

    Explanation:
    Since the list has two middle nodes with values 3 and 4, we return the second one.

    Constraints:
    The number of nodes in the list is in range [1, 100]
    1 <= Node.val <= 100
*/

/*
    My interview thoughts process

    Is time complexity more important than space complexity ?
    Is there more than one solution ?
    Can i assume that if there is only the head in the linkedList i should return it ?

    Main goal
    The main goal is to traverse the entire linkedList and return the middle node.

    Naive or Brute force solution
    1. Count the number of nodes
    2. Find middle = length // 2
    3. Re-traversal to reach that node


    Optimal solution
    I use two pointer tortoise and hare which means slow and fast pointer to find the middle node
    and return the value of it.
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

let head = buildLinkedList([1, 2, 3, 4, 5, 6]);

//Brute force solution

function findMiddleBrute(head) {//Big O => time complexity O(n), space complexity O(1)

    let length = 0;
    let current = head;

    // Step 1: count nodes
    while (current) {
        length++;
        current = current.next;
    }

    let middle = Math.floor(length / 2);

    current = head;

    // Step 2: reach middle
    for (let i = 0; i < middle; i++) {
        current = current.next;
    }

    return current.val;
}

/**
 * Optimal solution Big O => time complexity O(n), space complexity O(1)
 * @param {Node} input 
 * @param {number}
 */

const findMiddle = (input) => {
    let slow = input;
    let fast = input;

    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

console.log(findMiddle(head));