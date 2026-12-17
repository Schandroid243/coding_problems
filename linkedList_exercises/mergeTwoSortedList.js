/*
    You are given heads of two sorted linked lists list1 and list2.

    Merge the two lists into one sorted list. The list should be made by splicing together
    the nodes of the first two lists.

    Return the head of the merged linked list.

    Example 1:

    Input: list1 = [1,2,4], list2 = [1,3,4]
    Output: [1,1,2,3,4,4]

    Example 2:

    Input: list1 = [], list2 = []
    Output: []

    Example 3:

    Input: list1 = [], list2 = [0]
    Output: [0]

    Constraints
    The number of nodes in both lists is in the range [0, 50]
    -100 <= Node.val <= 100
    Both list1 and list2 are sorted in non-decreasing order.
*/

/*
    My interview thought process

    Is the time complexity more important than the space complexity ?
    Can i assume that there is no negative number in both lists ?

    Main goal
    The main goal is to merge the first sorted list and the second sorted list into one sorted list.


    Optimal solution
    I use the dummy node pattern and takes list1 and list2 as parameters and traverse both lists while not null
    check if lis1.val is smaller than list2.val then that list1 value becomes the next current value otherwise 
    list2 value becomes the next current value and then at the end we return the head.
    Big O => time complexity O(n) and space complexity O(1)

    Tips
    javaScript doesn't have a built-in linkedList data structure so we need to build one.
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


const mergeTwoLists = (l1, l2) => {
    let dummy = new Node(-1);
    let current = dummy;

    while(l1 && l2) {
        if(l1.val < l2.val) {
            current.next = l1
            l1 = l1.next;
        } else {
            current.next = l2;
            l2 = l2.next;
        }
        current = current.next;
    }
    current.next = l1 || l2; //Attach the remaining nodes
    return dummy.next;
}

const l1 = buildLinkedList([]);
const l2 = buildLinkedList([0]);

console.log(mergeTwoLists(l1, l2));