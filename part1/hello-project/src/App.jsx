import { useState } from "react";

const Display = ({ counter }) => {
  return <div>{counter}</div>;
};

const Button = ({ clickHandler, text }) => {
  return <button onClick={clickHandler}>{text}</button>;
};

const App = () => {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter((prev) => prev + 1);
  };

  const decrement = () => {
    setCounter((prev) => prev - 1);
  };

  const reset = () => {
    setCounter(0);
  };

  return (
    <>
      <Display counter={counter} />
      <Button clickHandler={increment} text={"Increment"} />
      <Button clickHandler={decrement} text={"Decrement"} />
      <Button clickHandler={reset} text={"Reset"} />
    </>
  );
};

export default App;
