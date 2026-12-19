class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        let numSet = new Set();

        for (let i = 0; i < nums.length; i++) {
            if (!numSet.has(nums[i])) {
                numSet.add(nums[i])
            } else {
                let j = i - 1;
                let count = 1;

                while (count <= k) {
                    if (nums[j] === nums[i]) {
                        return true
                    }

                    j--
                    count++
                } 
            }
        }

        return false; 
    }
}
