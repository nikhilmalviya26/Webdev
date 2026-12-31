import React from "react";

const CourseSelector = ({selectedCourse,setSelectedCourse}) => {
  return (
    <div>
      <h2>Select Course</h2>
      <select
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
      >
        <option value="">Select Course</option>
        <option value="React Fundamental">React Fundamental</option>
        <option value="JavaScript Programming">JavaScript Programming</option>
        <option value="Web dev basics">Web dev basics</option>
      </select>
    </div>
  );
};

export default CourseSelector;
