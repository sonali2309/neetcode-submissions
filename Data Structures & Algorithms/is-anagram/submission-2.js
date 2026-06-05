class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length == t.length){
        const sobj = {};
        const tobj = {};
        for(let schar of s){
            if(sobj[schar]){
                sobj[schar] += 1
            }else{
                sobj[schar] = 1
            }
        }  
        for(let tchar of t){
            if(tobj[tchar]){
                tobj[tchar] += 1
            }else{
                tobj[tchar] = 1
            }
        }  
        for(let tchar of t){
            if(tobj[tchar] !== sobj[tchar]){
                return false;
            }
        }
        return true;
        }else{
            return false;
        }
    }
}
const obj = new Solution()
console.log(obj.isAnagram('racecar','carrace'))

