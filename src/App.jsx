import { useRecoilState, useRecoilValue, RecoilRoot } from 'recoil';
import React from 'react';
import countAtom  from "./Store/atoms/count";
import './App.css';

function App() {
  return (
    <RecoilRoot>
      <Count/>
    </RecoilRoot>
  );
}

function Count() {   

  console.log("count redering")
  return (
    <div>

      <CountRenders/>
      <Buttons />
    </div>
  )
}

function CountRenders(){
  const count = useRecoilValue(countAtom); // Just read the value
  return (
    <div>
      {count}
    </div>
  )
}

function Buttons(){
  const [count, setCount] = useRecoilState(countAtom);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  )
}

export default App;
