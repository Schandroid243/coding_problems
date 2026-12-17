/*
    Given two strings s and t, return true if t is an anagram of s, and false otherwise.

    Example 1:

    input: s = "anagram", t = "nagaram"
    Output: true

    Example 2:

    input: s = "rat", t = "car"
    Output: false

    Constraints:
    1 <= s.length, t.length <= 5 * 10^4
    s and t consist of lowercase English letters
*/

/*
    My interview thought process

    I can assume as if s and t consist of lowercase English letters there's no space or special characters
    I think it's pretty clear

    Main goal
    The main goal is to compare two strings and check if both of them contains the same letters and same frequncy 
    and return true if i's the case
    and false otherwise.

    Naive or Brute force solution
    While this solution approach works for small sets, the nested loop creates a quadratic growth curve 0(n^2). We are essentially
    asking the function to do double work which is not time efficient.

    Optimal solution
    Well, i have a function and inside check if one of the input is empty and return false,
    initialize a new map to store items
    declare the first for loop, traverse the first input and add every items inside the map
    declare the second for loop, and check if we find all the second input items inside the map
    if not we keep traversing the entire strings and return false, if yes then we return true.

    tradeoff
    Why hash map ? Because to optimize the brute force algorithm we need to store values and check if we find the same letters
    this solution trade a little bit of memory using hash map to buy back a massive amount of time, moving from O(n^2) to O(n).
*/

const s = "aab", t = "abb";

function valid_anagram(s, t) {
    if(s == "" || t == "") {
        return false;
    }
    const seen = new Map();
    for(let i = 0; i < s.length; i++) {
        seen.set(s[i], i);
    }

    for(let j = 0; j < t.length; j++) {
        if(!seen.has(t[j])) {
            return false;
        }
    }

    return true;
}




//Correction you store the index not the frequency and you didn't check the length of both input because if the length is not
//the same it's not an anagram

function validAnagram(s, t) {
    if(s == "" || t == "") {
        return false;
    }

    if(s.length !== t.length) {
        return false;
    }

    const map = new Map();

    for(char of s) {
        map.set(char, (map.get(char) || 0) + 1);
    }

    for(char of t) {
        if(map.has(char) || map.get(char) === 0) {
            return false;
        }
        map.set(char, map.get(char) - 1);
    }
    return true;
}

console.log(validAnagram(s, t));