/**
 * QUESTION: Given an integer array nums of size n. Return all elements which appear more than n/3 times in the array. The output can be returned in any order.
 */

const fs = require("fs");

const data = fs.readFileSync(0, "utf8").trim();
const input = data ? data.split(/\s+/).map(Number) : [];

const arr = input;

class Solution {
  majorityElementTwo(nums) {
    let candidate1 = 0,
      candidate2 = 0,
      vote1 = 0,
      vote2 = 0;

    for (let num of nums) {
      if (candidate1 === num) vote1++;
      else if (candidate2 === num) vote2++;
      else if (vote1 === 0) {
        candidate1 = num;
        vote1 = 1;
      } else if (vote2 === 0) {
        candidate2 = num;
        vote2 = 1;
      } else {
        vote1--;
        vote2--;
      }
    }

    let result = [];
    let threshold = Math.floor(nums.length / 3);

    let freq1 = 0,
      freq2 = 0;
    for (let num of nums) {
      if (candidate1 === num) freq1++;
      else if (candidate2 === num) freq2++;
    }

    if (freq1 > threshold) result.push(candidate1);
    if (freq2 > threshold) result.push(candidate2);

    return result;
  }
}

const obj = new Solution();
const result = obj.majorityElementTwo(arr);
console.log(result);
