class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const obj = {};
        for(let num of nums){
            if(obj[num]==true){
                return true;
            }
            obj[num] = true;
        }
        return false;
    }
}

const solutionObj = new Solution();
console.log(solutionObj.hasDuplicate([1,2,3,3]));