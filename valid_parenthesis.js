/*
    Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

    An input string is valid if:

    Open brackets must be closed by the same type of brackets.
    Open brackets must be closed in the correct order.
    Every close bracket has a corresponding open bracket of the same type.
    

    Example 1:

    Input: s = "()"

    Output: true

    Example 2:

    Input: s = "()[]{}"

    Output: true

    Example 3:

    Input: s = "(]"

    Output: false

    Example 4:

    Input: s = "([])"

    Output: true

    Example 5:

    Input: s = "([)]"

    Output: false

    

    Constraints:

    1 <= s.length <= 104
    s consists of parentheses only '()[]{}'.
*/

/*
    My interview thought process

    Is the time complexity more important than the space complexity ?
    Can i assume that the input string will always be valid ?
    Can i assume that the input string will always be non empty ?
    Can i assume that the input string will always contain only parentheses characters ?

    Main goal
    The main goal is to check if the parentheses in the input string are valid or not.


    Optimal Approach
    We can use a stack to keep track of the opening parentheses. 
    We can iterate through the input string and for each character, 
    we can check if it is an opening or closing parenthesis.
    If it is an opening parenthesis, we can push the corresponding 
    closing parenthesis onto the stack. 
    If it is a closing parenthesis, we can check if the top of 
    the stack is the same as the current character.

    Time Complexity: O(n) where n is the length of the input string
    Space Complexity: O(n) where n is the length of the input string
*/

//Naive or Brute Force Approach

function isValid(s) {
  const stack = [];
  const map = {
    "(": ")",
    "{": "}",
    "[": "]",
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

// console.log(isValid("()"));
// console.log(isValid("()[]{}"));
console.log(isValid("(]"));
// console.log(isValid("([])"));
// console.log(isValid("([)]"));
