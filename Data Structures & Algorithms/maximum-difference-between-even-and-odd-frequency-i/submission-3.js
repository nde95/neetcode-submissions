class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxDifference(s) {
        let maxOdd = 0;
        let minEven = Infinity;

        const count = {};

        for (let c of s) {
            count[c] = (count[c] || 0) + 1;
        }

        const values = Object.values(count)

        for (let i = 0; i < values.length; i++) {
            if (values[i] % 2 === 0) {
                minEven = Math.min(minEven, values[i])
            } else {
                maxOdd = Math.max(maxOdd, values[i])
            }
        }
        console.log(maxOdd, minEven)
        return maxOdd - minEven
    }
}
