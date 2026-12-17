class Solution {
    /**
     * @param {number[]} pushed
     * @param {number[]} popped
     * @return {boolean}
     */
    validateStackSequences(pushed, popped) {
        if (popped.length !== pushed.length) {
            return false;
        }

        const stack = [];
        let curr = 0; 

        for (let i = 0; i < pushed.length; i++) {

            stack.push(pushed[i])

            while (popped[curr] === stack[stack.length - 1] && curr < popped.length) {
                stack.pop();
                curr++;
            }
        }

        return stack.length === 0;
    }
}
