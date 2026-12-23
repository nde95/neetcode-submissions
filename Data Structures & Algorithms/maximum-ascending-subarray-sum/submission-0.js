class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxAscendingSum(nums) {
        let res = 0;
        let sum = 0;

        for (let i = 0; i < nums.length; i++) {
            let prev = nums[i - 1]

            if (i === 0 || nums[i] > prev) {
                sum += nums[i]
            } else {
                res = Math.max(res, sum)
                sum = nums[i]
            }

            res = Math.max(res, sum)
        }

        return res;
    }
}
