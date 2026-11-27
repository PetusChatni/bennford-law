import { useState } from 'react'
import { Legend, Bar, BarChart, XAxis, YAxis, LabelList } from 'recharts';

import type { DataUnit } from './DataUnit';

import { ProcessCSV } from './DataToXML';

import './App.css';


function App() {
  const [headerLine, setHeaderLine] = useState(1);
  const [csv, setCsv] = useState("");
  const [chartData, setChartData] = useState<DataUnit[]>([]);

  return (
    <>
      <h1>Bennford's law</h1>
     
      <div>
        <p>Starting from line:</p>
        <input
          type="number"
          min="1"
          value={headerLine}
          onChange={(e)=>{
            try{
              if(e.target.valueAsNumber > 0)
              {
                setHeaderLine(e.target.valueAsNumber);
              }
            } finally {}
          }}
          className='bigMBottom'
        />

        <p className='mediumMBottom'>CSV:</p>
        <textarea placeholder="CSV File Contents" value={csv} onChange={(e)=>setCsv(e.target.value)}/>
        <button className='counter' onClick={()=>setChartData(ProcessCSV(csv, headerLine-1))}>
          Calculate
        </button>
        
        <h2 className='AlignTextLeft noMBottom'>Graph</h2>
        <p className="AlignTextLeft desc">The first value of bennford law's values is the first value in your data</p>

        <BarChart
          style={{ width: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
          data={chartData}
          margin={{ top: 25, right: 30, left: 20, bottom: 25 }}
          barGap={0}
          barCategoryGap={3}

        >
          <XAxis
            dataKey="name"
            label={{ position: 'insideBottomRight', value: 'Digit', offset: -10, dx: -20 }}
          />
          <YAxis
            label={{ position: 'insideTopLeft', value: 'Occurences', offset: -10, dy: 100, angle: -90}}
          />
          
          <Bar dataKey="bennford" fill="#2b6efb" barSize={40} name="Benford's law">
            <LabelList dataKey="bennford" position="top" formatter={label => `${Number(label) < 1000 ? Math.round(Number(label)) : (Number(label) / 1000).toFixed(3) + 'k'}`} fontSize={11} fill='var(--text-h)'/>
          </Bar>
          
          <Bar dataKey="your_data" fill="#fb542b" barSize={40} name="Your data">
            <LabelList dataKey="your_data" position="top" formatter={label => `${Number(label) < 1000 ? Math.round(Number(label)) : (Number(label) / 1000).toFixed(3) + "k"}`} fontSize={11} fill='var(--text-h)' />
          </Bar>

          <Legend position="insideTopRight" offset={20} />
        </BarChart>
      </div>
    </>
  )
}


export default App
