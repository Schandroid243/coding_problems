/*
    * Stack implementation using an array in JavaScript
    * Time Complexity:
        - push: O(1)
        - pop: O(1)
        - peek: O(1)
        - isEmpty: O(1)
    * Space Complexity: O(n) where n is the number of elements in the stack 
*/

class Stack {
  constructor() {
    this.stack = [];
  }

  peek() {
    if (this.stack.length === 0) return null;
    return this.stack[this.stack.length - 1];
  }

  push(val) {
    this.stack.push(val);
    return this.stack.length;
  }

  pop() {
    return this.stack.pop();
  }

  isEmpty() {
    return this.stack.length === 0;
  }
}

const myStack = new Stack();
myStack.push("google");
myStack.push("udemy");
myStack.push("discord");
console.log(myStack);
myStack.pop();
console.log(myStack);
