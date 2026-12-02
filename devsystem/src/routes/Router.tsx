import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from '../pages/Login/Login'
import Sobre from '../pages/Sobre/Sobre'
import NotFound from '../pages/NotFound/NotFound'
import NavBarComponent from '../components/NavBar/NavBarComponent'
import Home from '../pages/Home/Home'
import Pessoas from '../pages/Pessoas/Pessoas'
import { useAuth } from '../context/AuthContext'
import RouterLogic from '../components/RouterLogic'

const Router = () => {

  const { logado } = useAuth();

  return (
    <BrowserRouter>
        <NavBarComponent />
        <Routes>
            <Route path='/' element={logado ? <Navigate to="/homeLogado" replace /> : <Login />}/>
            <Route path='/sobre' element={<Sobre />}/>
            <Route path='/home' element={
              <RouterLogic><Home /></RouterLogic>
            }/>
            <Route path='/homeLogado' element={<RouterLogic><Home /></RouterLogic>}/>
            <Route path='/pessoas' element={<RouterLogic><Pessoas /></RouterLogic>}/>
            <Route path='*' element={<NotFound />}/>
        </Routes>
    </BrowserRouter>
  )
}

export default Router
