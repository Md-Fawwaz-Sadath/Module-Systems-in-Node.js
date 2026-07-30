export function linearSearch(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i; // Return the index of the found value
        }
    }
    return -1; // Return -1 if the value is not found
}


export function binarySearch(arr, value) {
 let left = 0;
 let right = arr.length - 1;
 let middle = Math.floor((left + right) / 2);
 while (arr[middle] !== value && left <= right) {
   if (value < arr[middle]) {
     right = middle - 1;
   } else {
     left = middle + 1;
   }
   middle = Math.floor((left + right) / 2);
 }
 if (arr[middle] === value) {
   return middle;
 } else {
   return -1;
 }  
}


// module.exports = { linearSearch, binarySearch };