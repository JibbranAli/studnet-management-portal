import {
  BrowserRouter,
  Routes,
  Route
}


from "react-router-dom";
import StudentPortal 
from "./components/StudentPortal";


import TeacherPortal
from "./components/TeacherPortal";


function App(){
  return (
    <BrowserRouter>
    <Routes>
          <Route path="/" element= {<StudentPortal />} />
          
          <Route path="/teacher" element= {<TeacherPortal />} />

    </Routes>    
    
    </BrowserRouter>


 );
}

export default App;