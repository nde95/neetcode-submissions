class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestMonotonicSubarray(nums) {
        let res = 1;
        let inc = 1;
        let dec = 1;

        for (let i = 0; i < nums.length; i++) {
            let prev = nums[i - 1]

            if (nums[i] > prev) {
                inc++;
                dec = 1;
            } else if (nums[i] < prev) {
                dec++;
                inc = 1;
            } else {
                dec = 1;
                inc = 1;
            }

            res = Math.max(inc, dec, res)
        }

        return res;
    }
}
