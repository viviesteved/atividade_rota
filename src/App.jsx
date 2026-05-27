import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css'
import Gatinhos from './paginas/Gatinhos/Gatinhos';
import Home from './paginas/Home/Home';
import Menu from './Components/Menu/Menu';
import Cafe from './paginas/Cafe/Cafe'


  const App = () => {
    return(
     
      <BrowserRouter>
       <Menu/>
      <Routes>
        <Route path='Home' element={<Home />}/>
        <Route path='Gatinhos' element={<Gatinhos />}/>
         <Route path='/Cafe' element={<Cafe />}/>
        <Route path='*' element={<div>Erro</div>}/>
         <Route path='/Rodape' element={<Rodape/>}/>
      </Routes>
      </BrowserRouter>
    )
  }
  
export default App