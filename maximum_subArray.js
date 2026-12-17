/*
    Given an integer array nums, find the subarray with the largest sum, and 
    return its sum.

    Example 1:

    Input: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
    Output: 6
    Explanation:
    The subarray [4, -1, 2, 1] has the largest sum 6.

    Example 2:

    Input: nums = [1]
    Output: 1
    Explanation:
    The subarray [1] has the largest sum 1.

    Example 3:

    Input: nums = [5, 4, -1, 7, 8]
    Output: 23
    Explanation: 
    The subarray [5, 4, -1, 7, 8] has the largest sum 23.

    constraints
    1 <= nums.length <= 10^5
    -10^4 <= nums[i] <= 10^4
*/

/*
    My interview though process (Not learning Kadane Algorithm)

    Is the array sorted ?
    Is time complexity more important than space complexity ? 

    Main goal
    The main goal is traverse the entire array and find the subarray with the largest sum and then return it.
*/
const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

//Naive or Brute force solution (Based on Kadane algorithm)
function maxSubArray(nums) {
  let maxSum = nums[0]; //Consider this is the largest sum right now

  for (let i = 0; i < nums.length; i++) {
    let currentSum = 0;
    for (let j = i; j < nums.length; j++) {
      //We will calculate the sum of every subarray starting from i
      currentSum = currentSum + nums[j];
      if (currentSum > maxSum) {
        maxSum = currentSum;
      }
    }
  }
  return maxSum;
} //While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2).

//Interviewer now i want you to return the subarray and the sum
function maxSubArray2(nums) {
  let maxSum = 0;
  let startIdx = 0;
  let endIdx = 0;

  for (let i = 0; i < nums.length; i++) {
    let currentSum = 0;
    for (let j = i; j < nums.length; j++) {
      currentSum = currentSum + nums[j];
      if (currentSum > maxSum) {
        maxSum = currentSum;
        startIdx = i;
        endIdx = j;
      }
    }
  }
  return {
    sum: maxSum,
    subArray: nums.slice(startIdx, endIdx + 1),
  };
}

//Optimal solution
function maxSubArray3(nums) {
  let maxSum = nums[0];
  let sum = 0;
  let startIdx = 0;
  let endIdx = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    if (sum > maxSum) {
      maxSum = sum;
      endIdx = i + 1;
    } else if (sum < 0) {
      //We reset the sum to 0 and move on to the next number
      sum = 0;
      startIdx = i + 1;
    }
  }
  return {
    sum: maxSum,
    subArray: nums.slice(startIdx, endIdx),
  };
} //Big O is O(n) Linear time
console.log(maxSubArray3(nums));
