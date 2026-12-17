class MinStack {
  constructor() {
    this.stack = [];
    this.min = [];
  }

  push(val) {
    this.stack.push(val);
    if (this.min.length === 0 || val <= this.min[this.min.length - 1]) {
      this.min.push(val);
    }
  }

  pop() {
    const poppedValue = this.stack.pop();
    if (poppedValue === this.min[this.min.length - 1]) {
      this.min.pop();
    }
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.min[this.min.length - 1];
  }
}

const minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
console.log(minStack.getMin()); // return -3
minStack.pop();
console.log(minStack.top()); // return 0
console.log(minStack.getMin()); // return -2
