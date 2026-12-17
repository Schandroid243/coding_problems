/*
Stack Implementation using Linked List

A stack is a linear data structure that follows the Last In First Out (LIFO) principle. 
In a stack, the last element added is the first one to be removed. 
Stacks can be implemented using arrays or linked lists. 
In this implementation, we will use a linked list to create a stack.

The main operations of a stack are:
1. push(val): Adds an element to the top of the stack.
2. pop(): Removes and returns the top element of the stack.
3. peek(): Returns the top element of the stack without removing it.
4. isEmpty(): Returns true if the stack is empty, false otherwise.
5. size(): Returns the number of elements in the stack.

The Node class represents each node in the linked list, which contains 
a value and a reference to the next node.    
*/

class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

//Implementation using Andrei Neagoie approach

class Stack {
  constructor() {
    this.top = null;
    this.bottom = null;
    this.length = 0;
  }

  peek() {
    if (this.length === 0) {
      return null;
    } else {
      return this.top.val;
    }
  }
  push(val) {
    const newNode = new Node(val);
    if (this.length === 0) {
      this.top = newNode;
      this.bottom = newNode;
      this.length++;
    } else {
      newNode.next = this.top;
      this.top = newNode;
      this.length++;
    }
  }
  pop() {
    if (this.length === 0) {
      return null;
    } else if (this.lenght === 1) {
      this.top = null;
      this.bottom = null;
      this.length--;
    } else {
      this.top = this.top.next;
      this.length--;
    }
  }

  isEmpty() {
    if (this.length === 0) {
      return true;
    }
    return false;
  }
}

const myStack = new Stack();
myStack.push("google");
myStack.push("udemy");
myStack.push("discord");
myStack.pop();
console.log(myStack);

//Interview Optimized implementation version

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
    // New node points to the current top, then becomes the new top
    this.top = new Node(val, this.top);
    this.length++;
    return this.length;
  }

  pop() {
    if (!this.top) return null;

    const removedNode = this.top;
    this.top = this.top.next;
    this.length--;

    return removedNode.val; // Always return the value
  }

  isEmpty() {
    return this.length === 0;
  }
}
