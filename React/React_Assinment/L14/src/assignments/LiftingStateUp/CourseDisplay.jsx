import React from "react";

const CourseDisplay = ({ selectedCourse }) => {
  return (
    <div>
      <h2>Selected Course Details</h2>

      {selectedCourse ?
       <h3>{selectedCourse}</h3> :
        <p>No course selected</p>}
    </div>
  );
};

export default CourseDisplay;
