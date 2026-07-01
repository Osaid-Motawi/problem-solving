function twoSum(nums, target) {
    const numMap = new Map(); 

    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        const complement = target - num; 

        if (numMap.has(complement)) { 
            return [i, numMap.get(complement)].sort((a, b) => a - b); 
        }

        numMap.set(num, i); 
    }

    return null; 
}

console.log(twoSum([2, 7, 11, 15], 9)); 
console.log(twoSum([3, 2, 4], 6));      
console.log(twoSum([3, 3], 6));         