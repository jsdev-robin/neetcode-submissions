class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();

        for (let i: number = 0; i < nums.length; i++) {
            map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        }

        let bucket: number[][] = [];

        for (let i: number = 0; i <= nums.length; i++) {
            bucket.push([]);
        }

        for (const [num, freq] of map) {
            bucket[freq].push(num);
        }

        let result: number[] = [];

        for (let i: number = bucket.length - 1; i >= 0 && result.length < k; i--) {
            for (let j: number = 0; j < bucket[i].length; j++) {
                result.push(bucket[i][j]);
                if (result.length === k) {
                    break;
                }
            }
        }

        return result;
    }
}
