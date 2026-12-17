/*
    Given a string "Hi My name is Andrei" create a function that reverse this string into "ierdnA si eman yM iH"
*/

function reverse(str) {
    if(str.length < 2 || typeof str !== 'string' || !str ) {
        return '';
    }
    let reverseString = '';

    for(let i = str.length - 1; i >= 0 ; i--) {
        reverseString += str[i];
    }
    return reverseString;
}
const testString = "Hi My name is Andrei";
//console.log(reverse(testString));


//Given two arrays merge it into a unique sorted array

const array1 = [0, 3, 4, 31];
const array2 = [4, 6, 30];

function mergeSortedArrays(arr1, arr2) {
    if(arr1.length == 0) {
        return arr2;
    }

    if(arr2.length == 0) {
        return arr1;
    }

    if(arr1.length == 0 && arr2.length == 0) {
        return [];
    }

    const myset = new Set();

    for(let i = 0; i < arr1.length; i++) {
        myset.add(arr1[i]);
    }

    for(let j = 0; j < arr2.length; j++) {
        myset.add(arr2[j]);
    }

    const mergedArray = [...myset].sort((a, b) => a - b);
    
    return mergedArray;
} //O(n + m) for traversing the two arrays separately & O(n log n) for sorting elements in the new array after the merge


console.log(mergeSortedArrays(array1, array2));