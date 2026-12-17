/*
    Evaluate Reverse Polish Notation

    You are given an array of strings tokens that represents an arithmetic 
    expression in a Reverse Polish Notation.

    Evaluate the expression. Return an integer that represents the value of 
    the expression.

    Note that:

    The valid operators are '+', '-', '*', and '/'.
    Each operand may be an integer or another expression.
    The division between two integers always truncates toward zero.
    There will not be any division by zero.
    The input represents a valid arithmetic expression in a reverse polish notation.
    The answer and all the intermediate calculations can be represented 
    in a 32-bit integer.

    Example 1:

    Input: tokens = ["2","1","+","3","*"]
    Output: 9
    Explanation: ((2 + 1) * 3) = 9
    Example 2:

    Input: tokens = ["4","13","5","/","+"]
    Output: 6
    Explanation: (4 + (13 / 5)) = 6
    Example 3:

    Input: tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
    Output: 22
    Explanation: ((10 * (6 / ((9 + 3) * -11))) + 17) + 5
    = ((10 * (6 / (12 * -11))) + 17) + 5
    = ((10 * (6 / -132)) + 17) + 5
    = ((10 * 0) + 17) + 5
    = (0 + 17) + 5
    = 17 + 5
    = 22
*/

/*
    My interview thought process:

    Can i assume that the input always contains numbers as tokens ?
    Is time complexity more important than space complexity ?

    Main gaol
    The main goal is to evaluate the expression in Reverse Polish Notation.

    Approach
    We can use a stack to evaluate the expression. We iterate through the 
    tokens and for each token, we check if it is an operator or an operand.
    If it is an operand (number), we push it onto the stack. If it is an
    operator, we pop the two last operands form the stack and apply the operator
    to them and push the result back onto the stack.
    At the end of the iteration, the stack will contain only one element which
    is the result of the expression.
    
    This approach has a time complexity of O(n) because we iterate through the 
    tokens once and each token is processed in constant time. The space 
    complexity is O(n) in the worst case when all tokens are operands.
*/

function evalRPN(tokens) {
  const stack = [];
  const operators = new Set(["+", "-", "*", "/"]);

  for (let token of tokens) {
    if (!operators.has(token)) {
      stack.push(parseInt(token));
    } else {
      const b = stack.pop();
      const a = stack.pop();
      let result;
      switch (token) {
        case "+":
          result = a + b;
          break;
        case "-":
          result = a - b;
          break;
        case "*":
          result = a * b;
          break;
        case "/":
          result = (a / b) | 0; // Truncate towards zero or Math.trunc(a / b)
          break;
        default:
          throw new Error("Invalid operator");
      }
      stack.push(result);
    }
  }
  return stack.pop();
}

const tokens = [
  "10",
  "6",
  "9",
  "3",
  "+",
  "-11",
  "*",
  "/",
  "*",
  "17",
  "+",
  "5",
  "+",
];

console.log(evalRPN(tokens));
