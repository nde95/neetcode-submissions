class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        const res = 0;

        for (let i = 0; i < tokens.length; i++) {

            if (tokens[i] === '+') {
                let a = stack.pop();
                let b = stack.pop();
                stack.push(b + a)
            } else if (tokens[i] === '-') {
                let a = stack.pop();
                let b = stack.pop();
                stack.push(b - a)
            } else if (tokens[i] === '*') {
                let a = stack.pop();
                let b = stack.pop();
                stack.push(b * a)
            } else if (tokens [i] === '/') {
                let a = stack.pop();
                let b = stack.pop();
                stack.push(Math.trunc(b / a))
            } else {
                stack.push(parseInt(tokens[i]))
            }

        }

        return stack.pop();
    }
}
