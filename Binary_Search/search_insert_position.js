/*
    Given a sorted array of distinct integers and a target value, return the index 
    if the target is found. If not, return the index where it would be if it were 
    inserted in order.

    You must write an algorithm with O(log n) runtime complexity.

    

    Example 1:

    Input: nums = [1,3,5,6], target = 5
    Output: 2
    Example 2:

    Input: nums = [1,3,5,6], target = 2
    Output: 1
    Example 3:

    Input: nums = [1,3,5,6], target = 7
    Output: 4
    

    Constraints:

    1 <= nums.length <= 104
    -104 <= nums[i] <= 104
    nums contains distinct values sorted in ascending order.
    -104 <= target <= 104
*/

/*
    My thoughts

    Main goal
    Is to find the index of the target in the given array. If it does not exist, 
    return the index where it would be if it were inserted in order.

    Brute force approach
    We can iterate through the array and check if the target exists. If it does we return 
    the index and if it doesn't we return the index where it would be if it were inserted
    in order. First i check if the target is equal or greater than the current element,
    we return the index. If is not, we return the length of the array.

    It will take O(n) time complexity and O(1) space complexity.

    Optimal approach
    We can use binary search to find the target in the given array. We will start with two 
    pointers low and high, where low is the first index and high the last index of the
    array. We will calculate the mid index and check if it is equal to the target. If it is,
    we return the mid index. If it is less than the target, we will move the low pointer to
    mid + 1. Otherwise, we will move the high pointer to mid - 1.
    Until we find the target or low becomes greater than high.
    If we do not find the target, we return the low pointer as it will be the index where
    the target would be if it were inserted in order.

    It will take O(log n) time complexity and O(1) space complexity.
*/

function searchInsertBruteForce(nums, target) {
  if (nums.length === 0) {
    return 0;
  }
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= target) {
      return i;
    }
  }
  return nums.length;
}

console.log(searchInsertBruteForce([1, 3, 5, 6], 5)); // Output: 2
console.log(searchInsertBruteForce([1, 3, 5, 6], 2)); // Output: 1
console.log(searchInsertBruteForce([1, 3, 5, 6], 7)); // Output: 4

function searchInsertOptimal(nums, target) {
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
  return low;
}

console.log("Optimal 1", searchInsertOptimal([1, 3, 5, 6], 5)); // Output: 2
console.log("Optimal 2", searchInsertOptimal([1, 3, 5, 6], 2)); // Output: 1
console.log("Optimal 3", searchInsertOptimal([1, 3, 5, 6], 7)); // Output: 4
