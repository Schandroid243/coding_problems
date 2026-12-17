/*
    Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers
    such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2]
    where 1 <= index1 < index2 <= numbers.length.
    Return the indices of the two numbers index1 and index2, each incremented by one, as an integer array [index1, index2]
    of length 2.

    The test are generated such that there is exactly one solution. You may not use the same element twice.

    Your solution must use only constant extra space.

    Example 1: 

    Input: numbers  = [2, 7, 11, 15], target = 9
    Output: [1, 2]
    Expalanation: 
    The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].

    Example 2:

    Input: numbers = [2, 3, 4], target = 6
    Output: [1, 3]
    Explanation:
    The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].

    Example 3:

    Input: numbers = [-1, 0], target = -1
    Output: [1, 2]
    Explanation:
    The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2].

    Constraints
    2 <= numbers.length <= 3 * 10^4
    -1000 <= numbers[i] <= 1000
    numbers is sorted in non-decreasing order.
    -1000 <= target <= 1000
    
    The test are generated such that there is exactly one solution.
*/

/*
    My interview thought process

    The array is already sorted in non-decreasing order, space complexity should be constant time O(1)
    A 1-indexed array means the first element start with the index of 1
    

    Main goal
    We must return the indices of two numbers index1 and index2, each incremented by one, as an integer array [index1, index2]
    of length 2. without using the same element twice.

    Naive or Brute force solution
    While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2). The first
    for loop start at i = 0 and the second one start at j = 1 to avoid using the same element twice, check if they add up 
    to the target if that's the case then we return an array of [i + 1 and j + 2] incrementing each index by one otherwise 
    we continue to check.

    Optimal solution
    I use two pointer one at the begining of the array and one at the end of the array to visit all the numbers and find the two
    that add up to the target and return a 1-indexed array. Which time efficiency is O(n) and a space complexity of O(1).
*/

const numbers = [-1, 0],
  target = -1;

function twoSum2(input, target) {
  if (input.length < 2) {
    return input;
  }

  let left = 0;
  let right = input.length - 1;

  while (left < right) {
    const sum = input[left] + input[right];
    if (sum == target) {
      return [left + 1, right + 1];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return [];
}

console.log(twoSum2(numbers, target));
