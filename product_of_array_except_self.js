/*
    Given an integer array nums, return an array answer such that answer[i] is equal to the product of all
    the element of nums except nums[i].

    The product of any prefix or suffix of nums is guaranteed  to fit in a 32-bit integer.
    You must write an algorithm that runs in O(n) time and without using the division operation.

    Example 1:

    Input: nums = [1, 2, 3, 4]
    Output: [24, 12, 8, 6]

    Example 2:

    Input: nums = [-1, 1, 0, -3, 3]
    Output: [0, 0, 9, 0, 0]

    Constraints
    2 <= nums.length <= 10^5
    -30 <= nums[i] <= 30
    The input is generated such that answer[i] is guaranteed to fit in 32-bit integer.

    Can you solve the problem in O(1) extra space complexity ? (The output array does not count as extra space for space
    complexity analysis.)
*/

/*
    My interview though process
    Time complexity is more important than space complexity
    Is the array sorted ?
    The product of any prefix and any suffix result will not be so large that it breaks the standard integer variable 
    which has an approximative range of -2.1 billions to +2.1 billions i think.
    
    Main goal
    For every position in the output array we need to calculate the total product of the input array but we must
    skip the number currently at prosition.

    Naive or Brute force solution
    I inintialize the answer array as an empty one and use nested for loop and inside th first loop i add current variable
    and a count initialize to 1. Inside the second loop i check if current is different from nums[j] then
    count is equal to count multiply by nums[j] otherwise we skip and then push count to the answer array 
    after every complete iteration of the second loop and return the answer array at the end.

    Optimal solution(correction)
    We can do this in O(n) times by passing through the array twice.
    Left Pass: We build an array where each position i contains the product of all
    numbers before it.

    Right Pass: We move backward through the array, keeping track of a running product
    from the right, and multiply it into our existing results.
*/

//Naive or Brute force solution
function calculateProduct(nums) {
    const answer = [];
    for(let i = 0; i < nums.length; i++) {
        let current = nums[i];
        let count = 1;
        for(let j = 0; j < nums.length; j++) {
            if(current !== nums[j]) {
                count = count * nums[j];
            }
        }
        answer.push(count);
    }
    return answer;
}

//Optimal solution
function calculateProduct2(nums) {
    const answer = [];
    
    let left = 1;
    let right = 1;

    for(let i = 0; i < nums.length; i++) { 
        answer[i] = left;
        left *= nums[i];
    }

    for(let j = nums.length - 1; j >= 0; j--) {
        answer[j] *= right;
        right *= nums[j];
    }
    return answer;
}


console.log(calculateProduct2([1, 2, 3, 4]));