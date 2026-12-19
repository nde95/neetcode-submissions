class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const close = {
            '}': '{',
            ')': '(',
            ']': '['
        }

        for (let i = 0; i < s.length; i++) {
            if (close[s[i]]) {
                if (stack[stack.length - 1] !== close[s[i]]) {
                    return false
                } else {
                    stack.pop()
                }
            } else {
                stack.push(s[i])
            }
        }

        return stack.length === 0
    }
}
