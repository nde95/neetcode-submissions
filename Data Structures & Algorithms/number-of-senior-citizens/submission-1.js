class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details) {
        let res = 0

        for (let p of details) {
            if (p[11] + p[12] > 60) {
                res++
            }
        }

        return res
    }
}
