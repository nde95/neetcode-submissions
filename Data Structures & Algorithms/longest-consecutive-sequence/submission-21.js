class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);
        let max = 0;

        for (let num of set) {
            let streak = 0;

            if (!set.has(num - 1)) {
                while (set.has(num + streak)) {
                    streak++
                }
            }
            
            max = Math.max(max, streak)
        }

        return max
    }
}
