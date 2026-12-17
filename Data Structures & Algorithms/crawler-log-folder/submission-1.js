class Solution {
    /**
     * @param {string[]} logs
     * @return {number}
     */
    minOperations(logs) {
        const stack = [];

        for (let i = 0; i < logs.length; i++) {

            if (logs[i] === '../') {
                if (stack.length) {
                    stack.pop()
                }
            } else if (logs[i] === './') {
                continue;
            } else {
                stack.push(logs[i])
            }

        }

        return stack.length;

    }
}
