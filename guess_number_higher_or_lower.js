/*
    Guess Number Higher or Lower

    We are playing the Guess Game. The game is as follows:

    I pick a number from 1 to n. You have to guess which number I picked 
    (the number I picked stays the same throughout the game).

    Every time you guess wrong, I will tell you whether the number 
    I picked is higher or lower than your guess.

    You call a pre-defined API int guess(int num), which returns 
    three possible results:

    -1: Your guess is higher than the number I picked (i.e. num > pick).
    1: Your guess is lower than the number I picked (i.e. num < pick).
    0: your guess is equal to the number I picked (i.e. num == pick).
    Return the number that I picked.

    

    Example 1:

    Input: n = 10, pick = 6
    Output: 6
    Example 2:

    Input: n = 1, pick = 1
    Output: 1
    Example 3:

    Input: n = 2, pick = 1
    Output: 1
    

    Constraints:

    1 <= n <= 231 - 1
    1 <= pick <= n
*/

/*
   My interview thoughts:
   Can i assume that should always be a positive number ?
   Is time complexity more important than space complexity ?

   Main goal
    - Find the number that was picked by the user

    Brute force
    - Loop from 1 to n and call the guess API for each number until we find the right one
    - Time complexity: O(n)
    - Space complexity: O(1)

    Optimal solution
    - Use binary search to find the number
    - Time complexity: O(log n)
    - Space complexity: O(1)
*/

function guess(num) {
  // This is a mock implementation of the guess API for testing purposes.
  // In a real scenario, this function would be provided and would not be implemented by us.
  const pick = 6;
  if (num > pick) {
    return -1;
  } else if (num < pick) {
    return 1;
  } else {
    return 0;
  }
}

//Brute force
function guessNumber(n) {
  for (let i = 1; i <= n; i++) {
    if (guess(i) === 0) {
      return i;
    }
  }
}

//console.log(guessNumber(2));

//Optimal solution
function guessNumber2(n) {
  let left = 1;
  let right = n;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    const res = guess(mid);
    if (res === 0) {
      return mid;
    } else if (res === -1) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
}
console.log(guessNumber2(10));
