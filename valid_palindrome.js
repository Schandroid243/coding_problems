/*
Given a string s, return true if it is a palindrome, or false otherwise.

Example 1:

Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.
Example 2:

Input: s = "race a car"
Output: false
Explanation: "raceacar" is not a palindrome.
Example 3:

Input: s = " "
Output: true
Explanation: s is an empty string "" after removing non-alphanumeric characters.
Since an empty string reads the same forward and backward, it is a palindrome.
 

Constraints:

1 <= s.length <= 2 * 105
s consists only of printable ASCII characters.
*/

/*
    My interview thought process

    We should remove non-alphanumeric characters inside the string, if we have an empty string we return true it is a
    palindrome
    
    Main goal
    The goal is to find a valid palindrome by comparing every charcters to check if it's equal and then return true 
    otherwise we return false

    Naive or Brute force solution
    While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2). 
    The nested loops will allow me to compare every characters and return true if it's valid else return false.

    Optimal solution
    I use two pointer one at the begining of the array and one at the end of the array to visit all the numbers and check 
    if every characters is equal. Which is time efficient O(n) and a space complexity of O(1).
*/
const s = "";

function validPalindrome(s) {
    const cleaned = s.replace(/[^a-z0-9]/gi, '').toLowerCase();
    if(cleaned == "") {
        return true;
    }

    let start = 0;
    let end = cleaned.length - 1;

    while(start <= end) {
        if(cleaned[start] !== cleaned[end]) {
            return false;
        }
        start++;
        end--;
    }

    return true;
}
console.log(validPalindrome(s));