/*
    Given the head of a singly linked list, reverse the list, and return the reversed
    list.

    Example 1:

    Input: head = [1, 2, 3, 4, 5]
    Output: [5, 4, 3, 2, 1]

    Example 2:

    Input: head = [1, 2]
    Output: [2, 1]

    Example 3:

    Input: head = []
    Output: []

    Constraints

    The number of nodes in the list is the range [0, 5000].
    -5000 <= Node.val <= 5000
*/

/*
    Is time complexity more important than space complexity ?
    Can i assume that the list is sorted or not ?
    Can i assume that there is no negative number in the list ? 

    Main goal
    The main goal is to reverse the list and return the reversed list.

    Optimal Solution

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

  for (let val of arr) {
    current.next = new Node(val);
    current = current.next;
  }
  return dummy.next;
}

const reversList = (head) => {
  let prev = null;
  let current = head;

  while (current) {
    let nextTemp = current.next;
    current.next = prev;
    prev = current;
    current = nextTemp;
  }
  return prev;
};

let head = buildLinkedList([]);

console.log(reversList(head));
