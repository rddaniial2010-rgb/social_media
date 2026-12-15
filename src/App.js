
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
        id: 1,
        avatar: '/img/islam_makhachev.png',
        information: 'Islam Ramazanovich Makhachev (Russian: Ислам Рамазанович Махачев; born 27 October 1991) is a Russian professional mixed martial artist and former sambo competitor. He currently competes in the Welterweight division of the Ultimate Fighting Championship (UFC), where he is the current UFC Welterweight Champion and former UFC Lightweight Champion. Makhachev has competed in mixed martial arts professionally since 2010 and signed to the UFC in October 2014, making his debut in May of 2015'
      },
      {
        name: "Adulmanap Nurmagomedov",
        id: 2,
        avatar:'/img/abdulmanap.png',
        information: 'Abdulmanap Magomedovich Nurmagomedov (10 December 1962 – 3 July 2020) was a Russian military veteran, former judoka, Master of Sports of the USSR in freestyle wrestling, and combat sports coach best known as the father and coach of former UFC Lightweight Champion Khabib Nurmagomedov'
      },
      {
        name: "Conor Mcgregor",
        id: 3,
        avatar:'/img/conor.png',
        information:'Conor Anthony McGregor (born 14 July 1988) is an Irish professional mixed martial artist. He is a former Ultimate Fighting Championship (UFC) Featherweight and Lightweight Champion, becoming the first fighter to hold UFC championships in two weight classes simultaneously. He is one of only two male fighters in UFC history to have been ranked in three different weight classes: Featherweight, Lightweight, and Welterweight. He is also a former simultaneous Cage Warriors Fighting Championship (CWFC) Featherweight and Lightweight Champion.'
      },
      {
        name: "Daniial Radzhabov",
        id: 4,
        avatar:'/img/daniial.png',
        information:'Upcoming football player playing in the Geroskipou u17, in the 25/26 he was named the best player of the season with his good performances that year , as a centre-forward he scored 9 in 6 games'

      },
      {
        name: "Umar Nurmagomedov",
        id: 5,
        avatar:'/img/umar.png',
        information:'Umar Magomednabiyevich Nurmagomedov (Russian: Умар Магомеднабиевич Нурмагомедов; born January 3, 1996) is a Russian professional mixed martial artist. He currently competes in the Bantamweight division of the Ultimate Fighting Championship (UFC). Nurmagomedov has previously competed in the Eagle Fighting Championship (EFC) and Professional Fighters League (PFL). He is the first cousin of former UFC Lightweight Champion Khabib Nurmagomedov and the older brother of former Bellator and current PFL champion Usman Nurmagomedov. As of August 29, 2026, Nurmagomedov is #5 in the Meta UFC bantamweight rankings.'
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

              {dialogsNames.map((el)=>  <Route path={`/dialogs/${el.id}`} element={<PersonaPage element={el.name} img={el.avatar} text={el.information} />}/>)}
            <Route path="*" element={<NotFoundPage/>} />
            
          </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
