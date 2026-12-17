/**
 * QUESTION: Given an array nums consisting of only 0, 1, or 2. Sort the array in non-decreasing order.
 *
 * The sorting must be done in-place, without making a copy of the original array.
 */

const fs = require("fs");

const data = fs.readFileSync(0, "utf8").trim();
const input = data ? data.split(/\s+/).map(Number) : [];

const arr = input;

// Solution: count zero, one, and two and update the array accordingly.
// class Solution {
//   sortZeroOneTwo(nums) {
//     let zero = 0,
//       one = 0,
//       two = 0;

//     for (let num of nums) {
//       switch (num) {
//         case 0:
//           zero++;
//           break;
//         case 1:
//           one++;
//           break;
//         case 2:
//           two++;
//           break;
//       }
//     }

//     let index = 0;
//     while (zero-- > 0) {
//       nums[index++] = 0;
//     }
//     while (one-- > 0) {
//       nums[index++] = 1;
//     }
//     while (two-- > 0) {
//       nums[index++] = 2;
//     }
//   }
// }

// Solution: take three points - low, mid, and high, and act accordingly, i.e. low, mid, and high will reference to 0, 1, and 2, respectively.
class Solution {
  sortZeroOneTwo(nums) {
    let low = 0, mid = 0, high = nums.length - 1;

    while (mid <= high) {
      switch(nums[mid]) {
        case 0: {
          let temp = nums[low];
          nums[low] = nums[mid];
          nums[mid] = temp;
          low++;
          mid++;
          break;
        }
        case 1: {
          mid++;
          break;
        }
        case 2: {
          let temp = nums[mid];
          nums[mid] = nums[high];
          nums[high] = temp;
          high--;
          break;
        }
      }
    }
  }
}

const obj = new Solution();
obj.sortZeroOneTwo(arr);
console.log(arr);
