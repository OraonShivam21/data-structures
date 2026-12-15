/**
 * QUESTION: Given an integer array nums of size n, return the majority element of the array.
 *
 * The majority element of an array is an element that appears more than n/2 times in the array. The array is guaranteed to have a majority element.
 */

const fs = require("fs");

const data = fs.readFileSync(0, "utf8").trim();
const input = data ? data.split(/\s+/).map(Number) : [];

const arr = input;

// solution with counting all distinct values
// class Solution {
//   majorityElement(nums) {
//     const obj = {};

//     for (let n of nums) {
//       if (n in obj === false) obj[n] = 0;

//       obj[n] = obj[n] + 1;
//     }

//     let major = nums[0];
//     for (let n in obj) {
//       if (obj[n] > obj[major]) major = n;
//     }
//     return major;
//   }
// }

// Boyer - Moore majority vote algorithm
class Solution {
  majorityElement(nums) {
    let major = nums[0],
      count = 1;

    for (let i = 1; i < nums.length; i++) {
      if (nums[i] === major) count += 1;
      else {
        count -= 1;

        if (count === 0) {
          major = nums[i];
          count = 1;
        }
      }
    }

    return major;
  }
}

const obj = new Solution();
console.log(obj.majorityElement(arr));
