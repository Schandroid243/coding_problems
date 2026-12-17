/*
    Reverse an array in-place
    Input: [1, 2, 3, 4, 5]
    Output: [5, 4, 3, 2, 1]

    Constraints
    * Must be O(n)
    * No extra array allowed
*/

const tab = [1, 2, 3, 4, 5];

/*
    Can i assume that the inputs are only an array of integer ?
    Can i assume that there's no negative numbers inside the array ?
    Can i assume that the array can be larger than the input ?

    Main Goal
    I can assume that with no extra array allowed, the main goal is to find a perfect balance between efficient time complexity
    and space complexity and the asymptotic BigO should be O(n) or linear time

    Naive or Brute force approach
    Well i will probably add a new array and traverse the input from the last element to first and push every elements inside
    the new array and then return it. But this solution violate the constraints of no extra array and even if 
    the time complexity is O(n) it's not space efficient because if we have a larger array it will require more space and 
    longer oprations.
    
    optimal approach
    I use two pointers, one at the beginning and one at the end. While start < end, i swap 
    the elements and move both pointers towards the center.
*/

//Corrections

/*
    Edge cases: You should Mention verbally

    It Works: 
    for empty array, for single element, for even length, for odd length

    That's signals completeness.
*/

/*
    Question 1: If the array has 1 million elements, does performance change meaningfully ?

    Stronger answer:
    The time complexity is O(n), so if the array has 1 million elements, the algorithm still scales linearly. That means performance
    increases proportionally with input size. Since we only iterate n/2 times, it remains efficient. Memory stays O(1), so no
    additional pressure is introduced.

    Question 2: Can you implement this recursively now(no loops) ?

*/

function reverseArrayInPlace(input) {
    /*
        Not necessary because if length = 0, start = 0 end = -1 while (start < end) is false immediately
        function already returns input.
    */
    // if(input.length == 0){. 
    //     return [];
    // }
    let start = 0;
    let end = input.length - 1;
    while(start < end){
       let temp = input[start];
       input[start] = input[end];
       input[end] = temp;

       start++;
       end--;
    }
    return input;
}

console.log(reverseArrayInPlace(tab));