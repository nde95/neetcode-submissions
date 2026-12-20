class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number[]}
     */
    nextGreaterElement(nums1, nums2) {
        const stack = [];
        const res = Array(nums1.length).fill(-1)
        const idx = new Map();

        for (let i = 0; i < nums1.length; i++) {
            idx.set(nums1[i], i)
        }

        for (let i = 0; i < nums2.length; i++) {
            if (nums2[i] > stack[stack.length - 1]) {
                while (stack.length && nums2[i] > stack[stack.length - 1]) {
                    let n = stack.pop();
                    if (idx.has(n)) {
                        res[idx.get(n)] = nums2[i]
                    }
                }
            }

            stack.push(nums2[i])
        }

        return res; 
        
    }
}
