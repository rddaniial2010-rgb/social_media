
import './App.css';
import Header from './components/header/Header'
import NavBar from './components/nav-bar/NavBar';
import Profile from './components/profile/Profile';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Dialogs from './components/dialogs/Dialogs';
import NotFoundPage from './components/NotFoundPage';
import PersonaPage from './components/dialogs/dialogsPersona/personaPage/PersonaPage';

let dialogsNames = [
    {
        name: "Islam Mackhachev",
        id: 1
      },
      {
        name: "Adulmanap Nurmagomedov",
        id: 2
      },
      {
        name: "Conor Mcgregor",
        id: 3
      },
      {
        name: "Daniial Radzhabov",
        id: 4
      },
      {
        name: "Umar Nurmagomedov",
        id: 5
      }
]


function App() {
  return (
    <div className="App">
      <BrowserRouter>
          <Header/>
          <NavBar/>
          <Routes>
              <Route exact path="/" element={<Profile/>} />   
            <Route exact path="/profile" element={<Profile/>} />   
            <Route path="/dialogs" element={<Dialogs/>} />
            {/* <Route path="/dialogs/1" element={<PersonaPage element={"makhachev"}/>}/>
             <Route path="/dialogs/2" element={<PersonaPage element={"Adulmanap Nurmagomedov"}/>}/>
              // <Route path="/dialogs/3" element={<PersonaPage element={"Conor Mcgregor"}/>}/> */}

              {dialogsNames.map((el)=>  <Route path={`/dialogs/${el.id}`} element={<PersonaPage element={el.name}/>}/>)}
            <Route path="*" element={<NotFoundPage/>} />
            
          </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
