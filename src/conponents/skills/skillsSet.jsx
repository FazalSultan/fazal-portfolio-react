import React from 'react'

const SkillsSet = ({skillName, level}) => {
  return (
    <>
      <div className="flex justify-between font-medium ">
        <div>{skillName}</div>
        <div>{level}</div>
      </div>
      <div className="bg-gray-300 rounded h-2 ">
        <div
          className="bg-yellow-400 rounded h-2"
          style={{ width: level }}
        ></div>
      </div>
    </>
  );
}

export default SkillsSet
