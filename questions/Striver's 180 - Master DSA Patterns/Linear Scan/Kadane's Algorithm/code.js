/**
 * QUESTION: Given an integer array nums, find the subarray with the largest sum and return the sum of the elements present in that subarray.
 *
 * A subarray is a contiguous non-empty sequence of elements within an array.
 */

const fs = require("fs");

const data = fs.readFileSync(0, "utf8").trim();
const input = data ? data.split(/\s+/).map(Number) : [];

const arr = input;

class Solution {
  maxSubArray(nums) {
    let max = nums[0];

    let sum = 0;
    for (let i of nums) {
      if (sum < 0) sum = 0;

      sum += i;

      if (max < sum) max = sum;
    }

    return max;
  }
}

const obj = new Solution();
const result = obj.maxSubArray(arr);
console.log(result);
