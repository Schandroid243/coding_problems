// const nemo = ['dori', 'bruce', 'marlin', 'nemo', 'gill', 'bloat', 'nigel', 'squirt', 'darla', 'hank'];

// const large = new Array(100).fill('nemo');

// function findNemo(array) {
//     for(let i = 0; i < array.length; i++) {
//         if(array[i] === 'nemo') {
//             console.log('Found NEMO !');
//         }
//     }
// }

// console.log(findNemo(large));

const array1 = ['a', 'b', 'c', 'x'];
const array2 = ['z', 'y', 'i'];

function containsCommonItems(tab1, tab2) {
    if(tab1.length == 0 || tab2.length == 0) {
        return false;
    }

    let commonSet = new Set();

    for(let i = 0; i < tab1.length; i++) {
        if(!commonSet.has(tab1[i])) {
            commonSet.add(tab1[i]);
        }
    }
    console.log(commonSet);

    for(let j = 0; j < tab2.length; j++) {
        if(commonSet.has(tab2[j])){
            return true;
        }
    }
    return false;
} // O(a + b)

console.log(containsCommonItems(array1, array2));