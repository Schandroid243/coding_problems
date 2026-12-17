/*
    Search Insert Position

    Given a sorted array of distinct integers and a target value, 
    return the index if the target is found. If not, return the index where it 
    would be if it were inserted in order.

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
    My interview thoughts:
    Can i assume that the array will always be sorted in ascending order ?
    Can i assume that the array will always contain distinct and positive integers ?

    Main goal
    Find the index of the array where the target is found or where it would be if it were
    inserted in order.
    
    Brute force solution
    Loop through the array and check if the target is found or if it is greater
    than the current number. If it is found return the index if it is greater return
    the index where it would be inserted.
    Time complexity: O(n)
    Space complexity: O(1)

    Optimal solution
    Use binary search to find the target in the array. 
    If it is found return the index if it is not found return 
    the index where it would be inserted.
    Time complexity: O(log n)
    Space complexity: O(1)
*/

//Brute force solution
function searchInsert(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= target) {
      return i;
    }
  }
  return nums.length;
}

//console.log(searchInsert([1, 3, 5, 6], 5)); // Output: 2
//console.log(searchInsert([1, 3, 5, 6], 7)); // Output: 1

//Optimal solution
function searchInsert2(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return left;
}

console.log(searchInsert2([1, 3, 5, 6], 5)); // Output: 2
