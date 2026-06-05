class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const obj={}
        for(let i=0;i<nums.length;i++){
            const secondNum =  target-nums[i];
            if(obj[secondNum]!==undefined){
               return [obj[secondNum],i]
            }else{
                obj[nums[i]]= i
            }
        }
    }
}
const obj= new Solution()
console.log(obj.twoSum([4, 5, 6], 10));
