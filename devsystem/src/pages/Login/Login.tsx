import axios from 'axios'
import { useState, type SubmitEventHandler } from 'react'
import '../../styles/Login.scss'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'

interface Usuario {
    email: string,
    senha: string
}

const Login = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const { setLogado } = useAuth();
  const navigate = useNavigate();

  const loginForm: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    setEnviando(true);
    try {
        const resposta = await axios.get<Usuario[]>("http://localhost:3000/users");

        const usuario = resposta.data.find((user) => {
            return user.email === email && user.senha === senha;
        })

        if (usuario) {
            setLogado(true);
            toast.success("Login realizado com sucesso");
            navigate('/homeLogado', { replace: true });
        } else {
            toast.error("Usuário ou senha incorretos");
        }
    } catch {
        toast.error("Não foi possível conectar à API. Tente novamente.");
    } finally {
        setEnviando(false);
    }
  }

  return (
    <main className='container login'>
        <section className='login-card'>
            <h1>Login</h1>

            <form onSubmit={loginForm}>
                <article className='form-control'>
                    <label htmlFor="email">E-mail</label>
                    <input onChange={(e) => setEmail(e.target.value)} type="text" id='email' value={email} placeholder='Digite seu E-mail'/>

                </article>

                <article className='form-control'>
                    <label htmlFor="senha">Senha</label>
                    <input onChange={(e) => setSenha(e.target.value)} type="password" id='senha' value={senha} placeholder='Digite sua senha'/>
                </article>

                <button className='button-primary' type='submit' disabled={enviando}>{enviando ? 'Entrando...' : 'Entrar'}</button>
            </form>
        </section>
    </main>
  )
}

export default Login
