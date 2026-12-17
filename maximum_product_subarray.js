/*
    Given an integer array nums, find a subarray that has the largest product, and return the product.

    The test cases are generated so that the answer will fit in 32-bit integer.
    Note that the product of an array with a single element is the value of that element.

    Example 1: 

    Input: nums = [2, 3, -2, 4]
    Output: 6
    Explanation: [2, 3] has the largest product 6.

    Example 2:

    Input: nums = [-2, 0, -1]
    Output: 0
    Explanation: The result cannot be 2, because [-2, -1] is not a subarray.
    
    constraints
    1 <= nums.length <= 2 * 10^4
    -10 <= nums[i] <= 10
*/

/*
    My thought interview process

    Is the array sorted ?
    Is the time complexity more important than the space complexity ?

    Main goal
    Is to find a subarray that has the largest product, and return the product.

    Naive or Brute force solution
    I use nested for loops and check if the maxProduct variable is smaller than than the product nums[i] and nums[j]
    and then return the largest product at the end. 
    While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2).

    Naive or Brute force solution(description correction)

    We iterate through every possible subarray using two nested loops.
    For each starting index i, we compute the product of all subarrays
    that start at i and update maxProduct whenever we find a larger value.

    This approach works but it is inefficient because it explores
    every possible subarray.

    Time Complexity : O(n²)
    Space Complexity : O(1)

    Optimal solution
    I use two variable the maxProduct and the product which is the first element of the array
    initialize a for loop with i start at second element, multiply product with the second element
    check if the result is greater than zéro and if maxProduct is smaller than product then i update
    the value of maxProduct and if the value of product is smaller than 0 i return the maxProduct value.
    Big O is O(n) time complexity and O(1) space complexity is some kind of a Kadane's algorithm.
*/

const nums = [2, 3, -2, 4];

//Naive or Brute force solution
function maxProductSubArray(input) {
    let maxProduct = input[0];
    for (let i = 0; i < input.length; i++) {
        let currentProduct = 1;
        for (let j = i; j < input.length; j++) {
            currentProduct *= input[j];
            if (currentProduct > maxProduct) {
                maxProduct = currentProduct;
            }
        }
    }
    return maxProduct;
}

//Optimal solution
function maxProductSubArray2(nums) {
    let maxProduct = nums[0];
    let currentMax = nums[0];
    let currentMin = nums[0];
    for (let i = 1; i < nums.length; i++) {
        const num = nums[i];
        if (num < 0) {
            let temp = currentMax;
            currentMax = currentMin;
            currentMin = temp;
        }
        currentMax = Math.max(num, currentMax * num);
        currentMin = Math.min(num, currentMin * num);
        maxProduct = Math.max(maxProduct, currentMax);
    }

    return maxProduct;
}

console.log(maxProductSubArray2([-2, 0, -1]));