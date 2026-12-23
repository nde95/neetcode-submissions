class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    findDisappearedNumbers(nums) {
        const res = new Set();

        for (let i = 1; i < nums.length + 1; i++) {
            res.add(i)
        }

        for (let i = 0; i < nums.length; i++) {
            if (res.has(nums[i])) {
                res.delete(nums[i])
            }
        }

        return (Array.from(res))

    }
}
