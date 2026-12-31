import CourseDisplay from "./assignments/LiftingStateUp/CourseDisplay";
import CourseSelector from "./assignments/LiftingStateUp/CourseSelector";
 
import React, { useState } from 'react'

const App = () => {
  const[selectedCourse,setSelectedCourse] = useState("");
  return (
    <div>
      <h1>Couse Selection panel </h1>

      <CourseSelector
      selectedCourse={selectedCourse}
      setSelectedCourse={setSelectedCourse}/>

      <CourseDisplay selectedCourse ={selectedCourse}/>
    </div>
  )
}

export default App