class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {

        let i = s.length - 1;
        let res = 0;

        while (i >= 0) {
            if (s[i] === " ") {
                if (res > 0) {
                    return res;
                }
                i--
            } else {
                res++
                i--
            }
        }
        return res;
    }
}
