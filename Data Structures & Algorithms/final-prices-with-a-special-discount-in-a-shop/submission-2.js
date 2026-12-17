class Solution {
    /**
     * @param {number[]} prices
     * @return {number[]}
     */
    finalPrices(prices) {
        const stack = [[prices[0], 0]];
        
        for (let i = 1; i < prices.length; i++) {
            let top = stack[stack.length - 1]
            
            if (prices[i] <= top[0]) {
                while (stack.length && prices[i] <= stack[stack.length - 1][0]) {
                    let [sp, si] = stack.pop();

                    prices[si] = sp -= prices[i]
                }
            }


            stack.push([prices[i], i])
        }

        return prices
    }
}
