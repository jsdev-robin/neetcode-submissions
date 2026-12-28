class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }
        const count = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            count.set(s[i], (count.get(s[i]) || 0) + 1);
        }

        for (let i = 0; i < t.length; i++) {
            if (!count.has(t[i])) {
                return false;
            }

            if (count.get(t[i]) === 1) {
                count.delete(t[i]);
            } else {
                count.set(t[i], count.get(t[i]) - 1);
            }
        }

        return count.size === 0;
    }
}
