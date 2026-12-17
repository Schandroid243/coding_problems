const dailyTemperature = (temp) => {
  const result = new Array(temp.length).fill(0);
  const stack = [];

  for (let i = 0; i < temp.length; i++) {
    const currentTemp = temp[i];

    while (stack.length > 0 && currentTemp > temp[stack[stack.length - 1]]) {
      const poppedIndex = stack.pop();
      result[poppedIndex] = i - poppedIndex;
    }
    stack.push(i);
  }
  return result;
};

const temp = [73, 74, 75, 71, 69, 72, 76, 73];
console.log(dailyTemperature(temp)); // Output: [1, 1, 4, 2, 1, 1, 0, 0]
