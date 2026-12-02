import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import '../../styles/NavBar.scss'

const NavBarComponent = () => {
  const { logado, setLogado } = useAuth()
  const navigate = useNavigate()

  function sair() {
    setLogado(false)
    navigate('/', { replace: true })
  }

  return (
    <nav>
        <section className='container'>
            {!logado && <Link to="/">Login</Link>}
            {logado && <Link to="/homeLogado">Home</Link>}
            {logado && <Link to="/pessoas">Pessoas</Link>}
            <Link to="/sobre">Sobre</Link>
            {logado && <button className="btn-sair" type="button" onClick={sair}>Sair</button>}
        </section>
    </nav>
  )
}

export default NavBarComponent
