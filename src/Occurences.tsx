/**
 * counts occurences of numbers in strings containing decimal numeric values (integer or floating point numbers) in a 2 dimensional string Array
 * @returns an array, in which: keys(0-9) correspond to the numbers AND values correspond to the number of their occurences
 */
export function CalculateFirstNumberOccurences(checkedArray: Array<Array<string>>): number[] {
  let occurences: number[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  /**
   * Only integers and floating point numbers (, or . sepparated) pass
   * 0, negative and positive numbers
   */
  const ONLY_NUMBERS_REGEX = /^-?\d+(?:[.,]\d+)?$/;

  const getFirstDigit = (inputString: string) => {
    if (inputString[0] == '-') {
      console.log(inputString[0]);
      return Number(inputString[1]);
    }

    else {
      return Number(inputString[0]);
    }
  };

  checkedArray.forEach((rowArray: Array<string>) => {
    rowArray.forEach((element: string) => {
      const TRIMMED_ELEMENT: string = element.replaceAll(' ', '');
      
      if (ONLY_NUMBERS_REGEX.test(TRIMMED_ELEMENT)) {
        occurences[getFirstDigit(TRIMMED_ELEMENT)] += 1;
      }
    });
  });

  return occurences;
}
