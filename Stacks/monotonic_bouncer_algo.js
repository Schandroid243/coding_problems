/*
    Think of a Monotonic Stack like a highly exclusive club for heights. 
    If a taller person shows up, they kick out all the "short" 
    people currently at the front of the line. 
    The moment a person gets kicked out, they've found their "Next Greater Person."

    To turn our "Bouncer" story into code, we use a small trick: instead 
    of putting the actual numbers in the stack, we put their indices 
    (their "seat numbers" in the array).

    Why? Because the index tells the code exactly where to write the answer 
    once a bigger number finally shows up to kick someone out.
*/

//Here is the code for the [2, 1, 5, 3] example we just traced.

function nextGreaterElement(arr) {
  // 1. Prepare our results "map" filled with -1 (our default "no one taller" value)
  const result = new Array(arr.length).fill(-1);

  // 2. Our Monotonic Stack (storing indices/seat numbers)
  const stack = [];

  for (let i = 0; i < arr.length; i++) {
    const currentNumber = arr[i];

    // 3. The "Kick-out" Rule (The While Loop)

    while (stack.length > 0 && currentNumber > arr[stack[stack.length - 1]]) {
      // Someone just got kicked out!
      const kickedOutIndex = stack.pop();
      // 4. Record the "Next Greater Person" for the kicked-out index
      result[kickedOutIndex] = currentNumber;
    }
    // 5. The current person (index) joins the line (stack)
    stack.push(i);
  }
  return result;
}

// Testing our trace: [2, 1, 5, 3]
console.log(nextGreaterElement([2, 1, 5, 3])); // Output: [5, 5, -1, -1]
