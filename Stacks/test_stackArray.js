class Stack {
  constructor() {
    this.stack = [];
  }

  peek() {
    return this.stack.at(-1) ?? null;
  }

  push(val) {
    this.stack.push(val);
    return this.stack.length;
  }

  pop() {
    return this.stack.pop() ?? null;
  }

  isEmpty() {
    return this.stack.length === 0;
  }
}

function isValid(s) {
  const stack = [];
  const map = {
    "(": ")",
    "[": "]",
    "{": "}",
  };

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (map[char]) {
      stack.push(char);
    } else {
      const last = stack.pop();
      if (map[last] !== char) {
        return false;
      }
    }
  }
  return stack.length === 0;
}
//cyhmyc-racfak-Kirwe0
