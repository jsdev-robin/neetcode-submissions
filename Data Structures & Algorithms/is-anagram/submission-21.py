class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False

        count = {}

        for i in range(len(s)):
            count[s[i]] = count.get(s[i], 0) + 1

        for i in range(len(t)):
            if t[i] not in count:
                return False
            if count[t[i]] == 1:
                del count[t[i]]
            else:
                count[t[i]] -= 1

        return len(count) == 0
