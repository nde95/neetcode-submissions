class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        let res = Array(arr.length).fill(-1)

        for (let i = 0; i < arr.length - 1; i++) {
            let max = 0
            for (let j = i + 1; j < arr.length; j++) {
                max = Math.max(max, arr[j])
            }

            res[i] = max;

        }

        return res;
    }
}
