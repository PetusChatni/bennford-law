import { useState } from 'react'
import Papa from 'papaparse';
import './App.css'

export function ProcessCSV(csv: string, startLineIndex: number): void
{
  const smth = Papa.parse(csv);

  if(Array.isArray(smth.data) && smth.data.length >= startLineIndex-1)
  {
    // console.log(smth.data.splice(startLineIndex));
    const occurences: number[] = CalculateFirstNumberOccurences(smth.data.splice(startLineIndex));
  }
}

/**
 * counts occurences of numbers in strings containing decimal numeric values (integer or floating point numbers) in a 2 dimensional string Array
 * @returns an array, in which: keys(0-9) correspond to the numbers AND values correspond to the number of their occurences
 */
export function CalculateFirstNumberOccurences(checkedArray: Array<Array<string>>): number[]
{
  let occurences: number[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  const onlyNumbersRegex = /^\d+$/;

  checkedArray.forEach((rowArray: Array<string>) => {
    rowArray.forEach((element: string) => {
      if(onlyNumbersRegex.test(element) && Number.parseInt(element[0]) < 10 && Number.parseInt(element[0]) > -1)
      {
        // console.log(element[0]);
        occurences[Number.parseInt(element[0])] += 1; 
      }
    });
  });

  console.log(occurences);
  return occurences;
}

function App() {
  // const [count, setCount] = useState(0)
  const [headerLine, setHeaderLine] = useState(0);
  const [csv, setCsv] = useState("");

  return (
    <>
      <h1>Bennfordův zákon</h1>
      
      <div>
        <p>Line on which headers are:</p>
        <input 
          type="number" 
          min="1" 
          value={headerLine} 
          onChange={(e)=>{
            try{
              setHeaderLine(e.target.valueAsNumber);
            } finally {}
          }}
          className='bigMBottom'
        />

        <p className='mediumMBottom'>CSV:</p>
        <textarea placeholder="CSV File Contents" value={csv} onChange={(e)=>setCsv(e.target.value)}/>
        <button onClick={()=>ProcessCSV(csv, headerLine)}>
          Vypočítat
        </button>
      </div>
    </>
  )
}

export default App
