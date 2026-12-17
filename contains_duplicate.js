/*
    Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element
    is distinct.

    Example 1:
    input: nums =  [1, 2, 3, 1]
    output: true

    Explanation:
    The element 1 occurs at the indices 0 and 3.

    Example 2:
    input: nums = [1, 2, 3, 4]
    output: false

    Explanation:
    All element are distinct.

    Example 3:
    input: nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
    output: true

    constraints:
    1 <= nums.length <= 10^5
    -10^9 <= num[i] <= 10^9
*/

/*
    My interview thought process

    Is the array sorted ?
    Can there be multiple solutions ?
    Is time complexity more important than space complexity ?

    Main goal
    The main goal is to traverse the entire array and check if any value appears at least once then return true otherwise 
    we return false.

    Naive or Brute force solution
    Well, i will probably use two nested loops and check if there's at least one value which is duplicate and return true if so
    and if i don't find a match i keep going with the check until i traverse the entire array and if there's still no duplicate
    i return false. This solution works but it's not time efficient because the asymptotic Big O is O(n^2) quadractic time
    which getting worse depending on the length of the array.

    Optimal solution
    i have a function inside i check if the input is not empty, i initialize a new set
    i declare a for loop, i check if the current item is already inside the set
    if yes then i return true if not then i add the current item inside the set and keep traversing the array
    and if there's no duplicate till the end, i return false.

    tradesoff
    Why set ? Because it used when we need to eliminate duplicate or check if there might be a duplicate item
    and access & inserting has a Big O of O(1) constant time which is fast and because we need to traverse an array 
    we should always think about the worst case for example the duplicate is located at the end of the array which leads
    to a time complexity of O(n) and with the same idea because we need to store value inside the set the length of the set
    will be n times larger which leads to a space complexity of O(n)

    The overall asymptotic Big O for this solution is O(n).
*/

const nums =  [1, 1, 1, 3, 3, 4, 3, 2, 4, 2];

function find_duplicate(input) {
    if(input.length < 2) {
        return false;
    }
    const check_items = new Set();
    for(let i = 0; i < input.length; i++) {
        if(check_items.has(input[i])) {
            return true;
        }
        check_items.add(input[i]);
    }
    return false;
}

console.log(find_duplicate(nums));