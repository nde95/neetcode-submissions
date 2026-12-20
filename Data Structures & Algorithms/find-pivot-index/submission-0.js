class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    pivotIndex(nums) {
        let prefix = Array(nums.length).fill(0)
        let sum = 0;

        for (let i = 0; i < nums.length; i++) {
            sum += nums[i]
            prefix[i] = sum
        }

        let suffix = Array(nums.length).fill(0)
        sum = 0;

        for (let i = nums.length - 1; i >= 0; i--) {
            sum += nums[i]
            suffix[i] = sum
        }

        for (let i = 0; i < nums.length; i++) {
            let left = 0;
            let right = 0; 

            if (i > 0) {
                left = prefix[i - 1]
            }

            if (i < nums.length - 1) {
                right = suffix[i + 1]
            }

            if (left === right) {
                return i
            }
        }

        return -1; 
    }
}
