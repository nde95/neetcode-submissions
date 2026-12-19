class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x) {
        let l = 0;
        let r = x;
        let res = 0;

        while (l <= r) {
            let m = Math.floor(l + (r - l) / 2);
            let sqr = Math.floor(m * m)

            if (sqr === x) {
                return m
            }

            if (sqr > x) {
                r = m - 1
            } else {
                l = m + 1
                res = m;
            }

            console.log(m)

        }
        return res;
    }
}
