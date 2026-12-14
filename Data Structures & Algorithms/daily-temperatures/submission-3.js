class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack = [];
        let res = Array(temperatures.length).fill(0);

        for (let i = 0; i < temperatures.length; i++) {
            let temp = temperatures[i];

            while (stack.length && temp > stack[stack.length - 1][0]) {
                let [stackT, stackI] = stack.pop();

                res[stackI] = i - stackI
            }

            stack.push([temp, i])
        }

        
        return res;
    }
}
