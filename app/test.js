const arr = [10, 11, 200, 12, 3, 2, 9];

const findLongestConsecutiveSequence = (nums) => {
  const numSet = new Set(nums);
  let count = 1;
  let max = 1;

  for (let num of numSet) {
    if (numSet.has(num + 1)) {
      console.log(`num=${num}, numSet.has(num + 1)=${numSet.has(num + 1)}`);
      count++;
    }
  }

  return count;
};

console.log(findLongestConsecutiveSequence(arr));
