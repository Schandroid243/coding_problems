/*
    Daily Temperatures Problem:
    Given an array of daily temperatures, return an array where each element is 
    the number of days you have to wait until a warmer temperature. 
    If there is no future day for which this is possible, put 0 instead.

    Example:
    Input: [73, 74, 75, 71, 69, 72, 76, 73]
    Output: [1, 1, 4, 2, 1, 1, 0, 0]

    Explanation:
    - For the first day (73), you have to wait 1 day until you get a warmer temperature (74).
    - For the second day (74), you have to wait 1 day until you get a warmer temperature (75).
    - For the third day (75), you have to wait 4 days until you get a warmer temperature (76).
    - For the fourth day (71), you have to wait 2 days until you get a warmer temperature (72).
    - For the fifth day (69), you have to wait 1 day until you get a warmer temperature (72).
    - For the sixth day (72), you have to wait 1 day until you get a warmer temperature (76).
    - For the seventh day (76), there are no future days with a warmer temperature, so we put 0.
    - For the eighth day (73), there are no future days with a warmer temperature, so we put 0.
*/

/*
    My interview thought process:

    Can i assume that the input is always valid ?
    Can i assume that there's no negative numbers in the input array ?
    Is time  complexity more important than space complexity ?

    Main goal
    The main goal is to find the number of days until a warmer temperature

    Brute force approach
    For each day, we can look ahead to find the next warmer temperature. 
    This would involve a nested loop, resulting in O(n^2) time complexity.

    Optimized approach using a Monotonic Stack
    We can use a stack to keep track of the indices of the temperatures. 
    As we iterate through the list of temperatures, we can compare the current 
    temperature with the temperature at the index on top of the stack.
    If the current temperature is warmer, we pop the index from the stack 
    and calculate the number of days until a warmer temperature for that index. 
    We repeat this process until the stack is empty or the current temperature 
    is not warmer than the temperature at the index on top of the stack. 
    Finally, we push the current index onto the stack.

    This approach has a time complexity of O(n) because each index is pushed 
    and popped at most once.
*/

function dailyTemperatures(temp) {
  const result = new Array(temp.length).fill(0);
  const stack = [];

  for (let i = 0; i < temp.length; i++) {
    const currenTemp = temp[i];
    while (stack.length > 0 && currenTemp > temp[stack[stack.length - 1]]) {
      const poppedIndex = stack.pop();
      result[poppedIndex] = i - poppedIndex;
    }
    stack.push(i);
  }
  return result;
}

// Testing our code with the provided example
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));
// Output: [1, 1, 4, 2, 1, 1, 0, 0]

const map = new Map();
