import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../state/store";
import {
  decrement,
  increment,
  incrementAsync,
  incrementByAmount,
  reset,
} from "../state/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);

  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h2 className="text-2xl">{count}</h2>
      <div className="flex gap-5">
        <button
          onClick={() => dispatch(reset())}
          className="border p-2 shadow-md rounded-xl cursor-pointer"
        >
          reset
        </button>
        <button
          onClick={() => dispatch(increment())}
          className="border p-2 shadow-md rounded-xl cursor-pointer"
        >
          Increment
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="border p-2 shadow-md rounded-xl cursor-pointer"
        >
          Increment by 5
        </button>
        <button
          onClick={() => dispatch(incrementAsync(15))}
          className="border p-2 shadow-md rounded-xl cursor-pointer"
        >
          Increment async 15
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="border p-2 shadow-md rounded-xl cursor-pointer"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
