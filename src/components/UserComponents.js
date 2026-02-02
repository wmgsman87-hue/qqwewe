import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeUser } from './userSlice'; 

export default function UserComponents() {

  const userNum = useSelector((state) => state.user.userNum);
  const dispatch = useDispatch();
  

  const handleUserChange = (e) => {
    const value = Number(e.target.value);

    dispatch(changeUser(value));
  };

  return (
    <div>
      <h1>userComponent Component</h1>
      <h3>User 선택(값에 숫자 매핑)</h3>


      <select value={userNum} onChange={handleUserChange}>
        <option value="0">관리자</option>
        <option value="1">사용자</option>
        <option value="2">고객</option>
        <option value="3">경쟁사고객</option>
      </select>

      <p>선택 사용자 번호(옵션번호): {userNum}</p>
      <p>선택한 내용 : {userNum === '0' ? '관리자' : (userNum === '1' ? '사용자' : '관계자외')}</p>
    </div>
  );
}
