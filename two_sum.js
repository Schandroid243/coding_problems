// Given an array of integers nums and an integer target, return indices of
// the two numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you
// may not use the same element twice.
// You can return the answer in any order.

// Example 1:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
// Example 2:

// Input: nums = [3,2,4], target = 6
// Output: [1,2]
// Example 3:

// Input: nums = [3,3], target = 6
// Output: [0,1]

// Constraints:

// 2 <= nums.length <= 104
// -109 <= nums[i] <= 109
// -109 <= target <= 109
// Only one valid answer exists.

/*
    My interview thought process

    Can i assume that there's no negative numbers ?
    Do time efficiency matters more than space efficiency ?
    Can i assume that the target will never be undefined ?
    We need to return the indices of the two numbers that add up to the target which means the numbers which addition 
    equals the target
    We cannot use the same element twice to add up to the target

    Main goal
    The main goal is to return the indices that add up to the target whatever the input is with non repeating elements in the 
    process

    Naive or Brute Force Solution
    I use two nested loops to compare the addition of the first and second elements to the target and if it matches then 
    i return the indices of the two elements that added up to the target otherwise i keep comparing.
    This solution works but it's not time efficient because we have an Asymptotic Big O of O(n^2) Quadratic time. 

    Optimal solution
    I add check to check if the inputs is empty or less than to elements to return the input, i use a set to store the indices which 
    allow me to avoid repeating the same elements and i can check if the first element and the next equal to the target and so on
    and so forth
    if there's a match yes then i add up the indice of the element inside the set and return the indices of the elements
    that add up to the target. This solution is time efficient because we have an Asymptotic Big O of O(n) linear time.
*/

const nums = [3, 2, 4],
  target = 6;

function twoSum(input, target) {
  if (input.length < 2) {
    return input;
  }

  const map = new Map();

  for (let i = 0; i < input.length; i++) {
    const complement = target - input[i];
    console.log("complement", complement);
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(input[i], i);
    console.log(input[i], i);
  }
}

//Revision

function twoSum2(input, target) {
  if (input.length < 2) {
    return input;
  }

  let num_to_index = new Map();

  for (let i = 0; i < input.length; i++) {
    const complement = target - input[i];
    if (num_to_index.has(complement)) {
      return [num_to_index.get(complement), i];
    }
    num_to_index.set(input[i], i);
  }
}
console.log(twoSum2(nums, target));
