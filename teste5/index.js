// 5. Dado o array abaixo:
// const arr = [3, 9, 2, 7];

// Reordene os números em ordem decrescente, sem usar .sort().


  const arr = [3, 9, 2, 7];

  const newArray = arr
  const n = newArray.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (newArray[j] < newArray[j + 1]) {
        let temp = newArray[j];
        newArray[j] = newArray[j + 1];
        newArray[j + 1] = temp;
      }
    }
  }

  console.log(newArray);



