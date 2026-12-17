class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        const stack = [];
        let sum = 0;

        for (let i = 0; i < operations.length; i++) {
            let o = operations[i];

            if (o === "+") {
                stack.push(Number(stack[stack.length - 1] + stack[stack.length - 2]))
            } else if (o === "D") {
                stack.push(Number(stack[stack.length - 1] * 2))
            } else if (o === "C"){
                stack.pop()
            } else {
                stack.push(Number(o))
            }
        }

        for (let i = 0; i < stack.length; i++) {
            sum += stack[i]
        }

        return sum;
    }
}
