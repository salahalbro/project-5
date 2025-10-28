import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Component/Header';
import Home from './Component/Home';
import Skils from './Component/Skils';
import Project from './Component/Project';
import Firstsection from './Component/Firstsection';
import Secondsection from './Component/Secondsection';
import Submit from './Component/submit';
import Footer from './Component/Footer';


function App() {
  return (
    <BrowserRouter>
    <div id='top'></div>
     <Header/>
      <div className='contianer'>
      <section id='home'>
        <Home/>
      </section>
      <section id='skils'>
        <Skils/>
      </section>
      <section id='project'>
      <Project/>
        <section className='sub-project'>
        <Routes>
          <Route path="/first" element={<Firstsection/>} />
          <Route path="/second" element={<Secondsection/>} />
          <Route path="/therd" element={<Secondsection/>} />
        </Routes>
        </section>
      </section>
      <section>
        <Submit/>
      </section>
      <section>
        <Footer/>
      </section>
     
      </div>
    </BrowserRouter>
   
  );
}

export default App;
