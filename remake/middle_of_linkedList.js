class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function buildLinkedList(arr) {
  let dummy = new Node(-1);
  let current = dummy;
  for (val of arr) {
    current.next = new Node(val);
    current = current.next;
  }
  return dummy.next;
}

function middleLinkedList(head) {
  let fast = head;
  let slow = head;

  while (fast && fast.next) {
    fast = fast.next.next;
    slow = slow.next;
  }
  return slow.val;
}

const arr = [1, 2, 3, 4, 5, 6];
const head = buildLinkedList(arr);
console.log(middleLinkedList(head));
