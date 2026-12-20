class Solution {
    /**
     * @param {number[][]} grid
     * @return {number[]}
     */
    findMissingAndRepeatedValues(grid) {
        const res = [0,0];
        const seen = new Set();


        for (let nums of grid) {
            for (let num of nums) {
                if (seen.has(num)) {
                    res[0] = num
                } else {
                    seen.add(num)
                }
            }
        }

        let count = 0
        let i = 1

        while (seen.has(i + count)) {
            count++
        }

        res[1] = i + count


        return res
    }
}
