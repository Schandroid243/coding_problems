class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class Queue {
  constructor() {
    this.first = null;
    this.tail = null;
    this.length = 0;
  }

  peek() {
    return this.first ? this.first.val : null;
  }

  enqueue(val) {
    const newNode = new Node(val);
    if (this.length === 0) {
      this.first = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    return ++this.length;
  }

  dequeue() {
    if (!this.first) return null;

    const removeNode = this.first;
    this.first = this.first.next;
    this.length--;

    if (this.length === 0) {
      this.tail = null;
    }
    return removeNode.val;
  }

  isEmpty() {
    return this.length === 0;
  }
}

class Stack {
  constructor() {
    this.q1 = new Queue();
    this.q2 = new Queue();
  }

  _moveItems() {
    while (this.q1.length > 1) {
      this.q2.enqueue(this.q1.dequeue());
    }
  }

  push(val) {
    this.q1.enqueue(val);
  }

  pop() {
    if (this.q1.isEmpty()) return null;

    this._moveItems();
    const popValue = this.q1.dequeue();

    [this.q1, this.q2] = [this.q2, this.q1];

    return popValue;
  }

  top() {
    if (this.q1.isEmpty()) return null;

    this._moveItems();
    const topValue = this.q1.dequeue();
    this.q2.enqueue(topValue);

    [this.q1, this.q2] = [this.q2, this.q1];

    return topValue;
  }

  isEmpty() {
    return this.q1.isEmpty();
  }
}
