import { useState } from "react";
import "./App.css";

function App() {
  const [curval, setCurval] = useState("");
  const [preval, setPreval] = useState("");
  const [ops, setOps] = useState("");

  // current value zero dhoira ektarpor ekta value add korte thake
  const handleNumber = (num) => {
    setCurval(curval + num);
  };

  // type korte dey, je ki likhte chai
  const handleOp = (operator) => {
      if(curval === "") return;
      setPreval(curval);
      setOps(operator);
      setCurval("");
  };

// equal e click korle ki hobe?
  const handleEqual = () => {
      if(!preval || !ops || !curval) return;
      const a = Number(preval);
      const b = Number(curval);

      let result = 0;

      if (ops ==="+") result = a+b;
      else if(ops ==="-") result = a-b;
      else if(ops ==="*") result = a*b;
      else if(ops ==="/") result = a/b;

      setCurval(result.toString());
      setPreval("");
      setOps("");
  };

  const handleclear = () => {
    setCurval("");
    setPreval("");
    setOps("");
  };


  return (
    <>
    <div className="flex flex-col gap-3">
      <div>
        <input type="text" value={curval} className="border border-amber-600" readOnly />
      </div>

      <div className="flex gap-2">
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("1")}>1</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("2")}>2</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("3")}>3</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("4")}>4</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("5")}>5</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("6")}>6</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("7")}>7</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("8")}>8</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("9")}>9</button>
        <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleNumber("0")}>0</button>
      </div>
      <div>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleOp("+")}>+</button>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleOp("-")}>-</button>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleOp("*")}>×</button>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={() => handleOp("/")}>÷</button>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={handleEqual}>=</button>
         <button className="w-[70px] border hover:font-bold hover:bg-amber-200 transition-[0.3s] border-amber-300" onClick={handleclear}>C</button>
      </div>
    </div>

    </>
  );
}

export default App;
