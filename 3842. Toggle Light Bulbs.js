var toggleLightBulbs = function (bulbs) {
  let b = new Map();
  for (const bulb of bulbs) b.set(bulb, (b.get(bulb) || 0) + 1);
  let ans = [];
  b.forEach((v, k) => {
    if (v % 2 == 1) ans.push(k);
  });
  return ans.sort((a, b) => a - b);
};
const bulbs = [98, 54, 6, 34, 66, 63, 52, 39, 62, 46, 75, 28, 65, 18, 37];
console.log(toggleLightBulbs(bulbs));
