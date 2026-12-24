class Solution {
    /**
     * @param {number[]} pushed
     * @param {number[]} popped
     * @return {boolean}
     */
    validateStackSequences(pushed, popped) {
        if (pushed.length !== popped.length) return false;

        const stack = [];
        let j = 0;

        
        for (let i = 0; i < pushed.length; i++) {
            stack.push(pushed[i])

            while (stack.length && stack[stack.length - 1] === popped[j]) {
                stack.pop()
                j++
            }
        }

        return stack.length === 0
    }
}
