import Papa from 'papaparse';
import type { DataUnit } from './DataUnit';
import { CalculateFirstNumberOccurences } from './Occurences';


/**
 * Turns string CSV into DataUnit array
 */
export function ProcessCSV(csv: string, startLineIndex: number): DataUnit[] {
  const PARSED_CSV = Papa.parse(csv);

  const parseToStringArrayTwoDimensions = (data: unknown): string[][] => {
    return data as unknown as string[][];
  };

  let parsedStringifiedCSV: string[][] = [];

  try {
    parsedStringifiedCSV = parseToStringArrayTwoDimensions(PARSED_CSV.data);
  }
  catch
  {
    return [];
  }

  if (parsedStringifiedCSV.length >= startLineIndex - 1) {
    const OCCURENCES: number[] = CalculateFirstNumberOccurences(parsedStringifiedCSV.splice(startLineIndex));
    return TranslateOccurencesIntoChartDataArray(OCCURENCES);
  }

  return [];
}

export function TranslateOccurencesIntoChartDataArray(occurences: number[]): DataUnit[] {
  let chartData: DataUnit[] = [];

  const MAX_OCCURENCES_PER_DIGIT = Math.max.apply(null, occurences);
  const PERCENT_MULTIPLIER = 1 / Math.log10(2);

  for (let i = 1; i < occurences.length; i++) {
    chartData.push({
      "name": i.toString(),
      "bennford": Number((Math.log10(1 + 1 / i) * PERCENT_MULTIPLIER * MAX_OCCURENCES_PER_DIGIT).toFixed(3)),
      "your_data": occurences[i]
    });
  }

  console.log(chartData);
  return chartData;
}
