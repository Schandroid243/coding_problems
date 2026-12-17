/*
    Binary Search Implementation 

    Given an array of integers nums which is sorted in 
    ascending order, and an integer target, write a function to search target in nums. 
    If target exists, then return its index. Otherwise, return -1.

    You must write an algorithm with O(log n) runtime complexity.

    

    Example 1:

    Input: nums = [-1,0,3,5,9,12], target = 9
    Output: 4
    Explanation: 9 exists in nums and its index is 4
    Example 2:

    Input: nums = [-1,0,3,5,9,12], target = 2
    Output: -1
    Explanation: 2 does not exist in nums so return -1
    

    Constraints:

    1 <= nums.length <= 104
    -104 < nums[i], target < 104
    All the integers in nums are unique.
    nums is sorted in ascending order.
*/

/*
    My thoughts

    Main goal
    Is to find the index of the target in the given array. If it does not exist, return -1.

    Brute force approach
    We can iterate through the array and check if the target exists.
    If it does we return the index and if it doesn't not we return -1.
    It will take O(n) time complexity and O(1) space complexity.

    Optimal approach
    We can use binary search to find the target in the given array.
    We will start with two pointers low and high, where low is the first index and 
    high the last index of the array. We will calculate the mid index and check if it
    is equal to the target. If it is, we return the mid index. If it is less than the target,
    we will move the low pointer to mid + 1. If it is greater than the target, we will move
    the high pointer to mid - 1. We will repeat this process until we find the target or 
    low becomes greater than high. If we do not find the target, we return -1.

    It will take O(log n) time complexity and O(1) space complexity.
*/

function binarySearch(nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}

console.log(binarySearch([-1, 0, 3, 5, 9, 12], 9)); // Output: 4
console.log(binarySearch([-1, 0, 3, 5, 9, 12], 2)); // Output: -1
