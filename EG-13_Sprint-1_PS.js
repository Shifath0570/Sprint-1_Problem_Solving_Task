
function isLeapYear(year) {
  return year % 400 == 0 || (year % 4 == 0 && year % 100 !== 0)
}

// console.log(isLeapYear(2024));




function generateFibonacci(n) {
  let result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }

  return result;
}

// console.log(generateFibonacci(7));



function findGCD(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}

// console.log(findGCD(48, 18));


function findLCM(a, b) {
  let x = a;
  let y = b;

  while (y !== 0) {
    let temp = y;
    y = x % y;
    x = temp;
  }

  let gcd = x;

  return (a * b) / gcd;
}

// console.log(findLCM(12, 18));





function isPrime(num) {
  if (num < 2) {
    return false;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

// console.log(isPrime(29));







function mergeSortedArrays(arr1, arr2) {
  let result = [];
  let a = 0;
  let b = 0;

  while (a < arr1.length && b < arr2.length) {
    if (arr1[a] < arr2[b]) {
      result.push(arr1[a]);
      a++;
    } else {
      result.push(arr2[b]);
      b++;
    }
  }

  while (a < arr1.length) {
    result.push(arr1[a]);
    a++;
  }

  while (b < arr2.length) {
    result.push(arr2[b]);
    b++;
  }

  return result;
}

// console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));









function findMedian(nums) {
  nums.sort((a, b) => a - b);

  let middle = Math.floor(nums.length / 2);

  if (nums.length % 2 !== 0) {
    return nums[middle];
  }

  return (nums[middle - 1] + nums[middle]) / 2;
}

// console.log(findMedian([7, 1, 3, 4, 9]));






function findSecondLargest(nums) {
  let largest = 0;
  let secondLargest = 0;

  for (let num of nums) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num < largest) {
      secondLargest = num;
    }
  }

  return secondLargest === 0 ? null : secondLargest;
}

// console.log(findSecondLargest([10, 20, 4, 45, 99, 99]));








function findMode(arr) {
  let mode = arr[0];
  let maxCount = 0;

  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count > maxCount) {
      maxCount = count;
      mode = arr[i];
    }
  }

  return mode;
}

// console.log(findMode([1, 3, 3, 2, 1, 3, 4]));









function naturalSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      let num1 = parseInt(arr[i].match(/\d+/)[0]);
      let num2 = parseInt(arr[j].match(/\d+/)[0]);

      if (num1 > num2) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }

  return arr;
}

console.log(naturalSort(["file10.txt", "file2.txt", "file1.txt"]));


