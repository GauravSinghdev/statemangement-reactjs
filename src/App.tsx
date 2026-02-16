import { useState } from "react";
import Counter from "./components/Counter";
import Name from "./components/Name";
import ToggleBtn from "./components/ToggleBtn";

const App = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="h-screen max-w-5xl mx-auto pt-40">
      <ToggleBtn />
      <ToggleStateManag show={show} setShow={setShow} />

      {!show ? (
        <>
          <h2 className="text-green-500 dark:text-red-500 text-3xl mb-10">
            Redux Complete Tutorial
          </h2>
          <Counter />
        </>
      ) : (
        <>
          <h2 className="text-green-500 dark:text-red-500 text-3xl mb-10">
            ContextApi Complete Tutorial
          </h2>
          <Name />
        </>
      )}
    </div>
  );
};

interface propsTypes {
  show: boolean;
  setShow: (value: boolean) => void;
}

function ToggleStateManag({ show, setShow }: propsTypes) {
  return (
    <div className="fixed top-5 left-5">
      <button
        onClick={() => setShow(!show)}
        className="border p-2 cursor-pointer"
      >
        {show ? "Show redux" : "Show Context Api"}
      </button>
    </div>
  );
}

export default App;
