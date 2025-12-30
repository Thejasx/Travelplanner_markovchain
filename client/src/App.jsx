//client side routing
//It includes paths for authentication (login, register, logout), dashboard, adding and viewing places, restaurants, hotels, and updating items dynamically with parameters.

import { useState } from "react";
import "./App.css";
import "./assets/user.css";
import "./assets/app.css";
import "./assets/Pack.css";
import {BrowserRouter , Routes, Route} from 'react-router-dom';
import Home from "./Home";
import LoginUser from "./LoginUser";
import Register from "./RegisterUser";
import HomeDash from "./homedash";
import AddPlace from "./Addplace";
import AddResto from "./AddResto";
import AddHotel from "./AddHotel";
import ViewPlace from "./ViewPlace";
import ViewRes from "./ViewRes";
import ViewHotel from "./ViewHotel";
import PlaceUpdate from "./PlaceUpdate";
import RestoUpdate from "./RestoUpdate";
import HotelUpdate from "./HotelUpdate"
import UserDash from "./UserDash";
import UserFeedback from "./UserFeedback";
import ViewFeedback from "./ViewFeedback";
import ViewPackage from "./ViewPackage";
import SavedPackage from "./SavedPackage";

//These imports bring in various React components, each representing different pages or functionalities.






function App() {
  const [count, setCount] = useState(0);

  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/login" element={<LoginUser />} />
      <Route path="/register" element={<Register />} />
      <Route path="/homedash" element={<HomeDash/>} />
      <Route path="/Addplace" element={<AddPlace/>}/>
      <Route path="/addresto" element={<AddResto/>}/>
      <Route path="/AddHotel" element={<AddHotel/>}/>
      <Route path="/ViewPlace" element={<ViewPlace/>}/>
      <Route path="/ViewRes" element={<ViewRes/>}/>
      <Route path="/ViewHotel" element={<ViewHotel/>}/>
      <Route path="/placeupdate/:locationId" element={<PlaceUpdate/>}/>
      <Route path="/Restoupdate/:RestoId" element={<RestoUpdate/>}/>
      <Route path="/Hotelupdate/:HotelId" element={<HotelUpdate/>}/>
      <Route path="/userdash"element={<UserDash/>}/>
      <Route path="/logout"  element={<Home />}/>
      <Route path="/userfeedback" element={<UserFeedback />}/>
      <Route path="/viewfeedback" element={<ViewFeedback />}/>
      <Route path="/viewpackage/:locationId" element={<ViewPackage />} />
      <Route path="/saved" element={<SavedPackage/>}/>

    
    </Routes>
    </BrowserRouter>
  )
}

export default App;
