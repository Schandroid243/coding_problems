class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class Stack {
  constructor() {
    this.top = null;
    this.length = 0;
  }
  peek() {
    return this.top ? this.top.val : null;
  }

  push(val) {
    this.top = new Node(val, this.top);
    this.length++;
    return this.length;
  }

  pop() {
    if (!this.top) return null;

    const removedNode = this.top;
    this.top = this.top.next;
    this.length--;

    return removedNode.val;
  }

  isEmpty() {
    return this.length === 0;
  }
}

const myStack = new Stack();
myStack.push("google");
myStack.push("udemy");
myStack.push("discord");
console.log(myStack);
