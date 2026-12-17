//Avec une map
const isValid1 = (s) => {
  const stack = [];
  const map = new Map();
  map.set("(", ")");
  map.set("[", "]");
  map.set("{", "}");

  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (map.has(char)) {
      stack.push(char);
    } else {
      const last = stack.pop();
      if (map.get(last) !== char) {
        return false;
      }
    }
  }
  return true;
};

//Avec un object
const isValid2 = (s) => {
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
  return true;
};

const s = "([])";
console.log(isValid2(s));
