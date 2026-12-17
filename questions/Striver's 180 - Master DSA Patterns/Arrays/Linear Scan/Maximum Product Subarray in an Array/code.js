/**
 * QUESTION: Given an integer array nums. Find the subarray with the largest product, and return the product of the elements present in that subarray.
 *
 * A subarray is a contiguous non-empty sequence of elements within an array.
 */

const fs = require("fs");

const data = fs.readFileSync(0, "utf8").trim();
const input = data ? data.split(/\s+/).map(Number) : [];

const arr = input;

class Solution {
  maxProduct(nums) {
    let maxProd = -1000;

    let prod = 1;
    for (let num of nums) {
      if (prod === 0) prod = 1;

      prod *= num;

      if (maxProd < prod) maxProd = prod;
    }

    prod = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
      if (prod === 0) prod = 1;

      prod *= nums[i];

      if (maxProd < prod) maxProd = prod;
    }

    return maxProd;
  }
}

const obj = new Solution();
const result = obj.maxProduct(arr);
console.log(result);
