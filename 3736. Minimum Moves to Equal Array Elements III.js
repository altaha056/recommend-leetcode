var minMoves = function (nums) {
  const max = Math.max(...nums);
  let ans = 0;

  for (let i = 0; i < nums.length; i++) {
    ans += max - nums[i];
  }
  return ans;
};
const nums = [4, 4, 5];
console.log(minMoves(nums));
