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
                sum += stack[stack.length - 1]
            } else if (o === "D") {
                stack.push(Number(stack[stack.length - 1] * 2))
                sum += stack[stack.length - 1]
            } else if (o === "C"){
                sum -= stack.pop()
            } else {
                stack.push(Number(o))
                sum += stack[stack.length - 1]
            }
        }

        return sum;
    }
}
