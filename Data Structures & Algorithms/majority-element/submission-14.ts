class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        let count: number = 0;
        let candidate: null | number = null;

        for (let i = 0; i < nums.length; i++) {
            if (count === 0) {
                candidate = nums[i];
            }

            if (candidate === nums[i]) {
                count++;
            } else {
                count--;
            }
        }

        return candidate;
    }
}
