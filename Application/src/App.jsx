import { Route, Router, Routes } from 'react-router-dom'
import bg from './assets/back-web2.jpeg'
// import {Locator} from './Component/Locator'
import {PoliceForm} from './Component/PoliceForm'
import {UserForm} from './Component/UserForm'
import { Box } from '@chakra-ui/react'
// import { StationComponent } from './Component/Card/StationComponent'
import {RegisterComplaint} from './Component/RegisterComplaint'
import {ComplaintForm} from './Component/ComplaintForm'
import {CopDashBoard} from './Component/CopDashBoard'
// import { useState } from 'react'
import {UserDashboard} from './Component/UserDashboard'
import { ViewComplaint } from './Component/Card/ViewCard'
import { Complaints } from './Component/Complaints'
import { Home } from './Component/Home'
import { Stations} from './Component/Stations'
import { MyComplaints } from './Component/MyComplaints'
import { OwnComplaint } from './Component/OwnComplaint'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <Box bgAttachment="fixed" bg="#7B68EE" bgSize="cover" bgPosition="center" minHeight="100vh">
      <Routes>
        <Route path="/policelogin" element={<PoliceForm/>}/>
        <Route path="/" element={<UserForm/>}/>
        <Route path='/register' element={<RegisterComplaint/>}/>
        <Route path='/complaint' element={<ComplaintForm/>}/>
        <Route path='/copdashboard' element={<Home/>}/>
        <Route path='/viewcomplaint' element={<ViewComplaint/>}/>
        <Route path='/userdashboard' element={<UserDashboard/>}/>
        <Route path="/my-complaints" element={<Complaints />} />
        <Route path="/stations" element={<Stations />} />
        <Route path="/mycomplaints" element={<MyComplaints />} />
        <Route path="/owncomplaint" element={<OwnComplaint />} />
      </Routes>
  {/* <UserForm/> */}
  </Box>
  )
}

export default App
