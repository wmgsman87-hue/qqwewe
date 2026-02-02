import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, amount } from './counterSlice'; 
export default function Counter() {

  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1 style={{color:'blue'}}>Counter component</h1>
      <h3>카운터 값 : {count}</h3>
      <button onClick={() => dispatch(increment())}>1증가</button>
      <button onClick={() => dispatch(decrement())}>1감소</button>
      <button onClick={() => dispatch(amount(3))}>3씩 증가</button>
    </div>
  )
}