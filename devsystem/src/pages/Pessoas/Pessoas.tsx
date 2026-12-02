import { useEffect, useState } from 'react'
import "../../styles/Pessoas.scss"
import axios from 'axios'

interface Pessoa {
    id: string
    nome: string
    email: string
    telefone: string
}

export default function Pessoas() {
    const [pessoas, setPessoas] = useState<Pessoa[]>([])
    const [pagina, setPagina] = useState(1)

    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(()=> {
        const controller = new AbortController()
        axios.get<Pessoa[]>("http://localhost:3000/pessoas", { signal: controller.signal }).then((res) => {
            setPessoas(res.data)
        }).catch((error: unknown) => {
            if (!axios.isCancel(error)) {
                setErro('Não foi possível carregar as pessoas. Verifique se a API está em execução.')
            }
        }).finally(() => {
            if (!controller.signal.aborted) setCarregando(false)
        })
        return () => controller.abort()
    }, [])

    //configuração da pagina
    const itensPorPagina = 4;

    //calcula o indice inicial dos registros da pagina atual
    const inicio = (pagina - 1) * itensPorPagina;

    //calcula o indice finl dos registros da pagina atual
    const fim =inicio+itensPorPagina
    // separa os registros que serão exibidos na pagina atual
    const pessoasPagina = pessoas.slice(inicio,fim)    

    //calcula Quantidade Total de paginas
    const totalPagina = Math.max(1, Math.ceil(pessoas.length / itensPorPagina))

  return (
    <main className='container pessoas'>
      <h1>Lista de pessoas</h1>

      {carregando && <p role="status">Carregando pessoas...</p>}
      {erro && <p role="alert">{erro}</p>}
      {!carregando && !erro && pessoas.length === 0 && <p>Nenhuma pessoa cadastrada.</p>}

      <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
            </tr>
        </thead>
        <tbody>
            {pessoasPagina.map(({id, nome, email, telefone})=> (
            <tr key={id}>
                <td>{id}</td>
                <td>{nome}</td>
                <td>{email}</td>
                <td>{telefone}</td>
            </tr>
            ))}
        </tbody>
      </table>

      <section>
        <button 
        onClick={()=> setPagina(pagina -1)}
        disabled={carregando || pagina === 1}>Anterior</button>
        <span>{" "} {pagina} de {totalPagina} {" "}</span>
        <button 
        onClick={()=> setPagina(pagina +1)}
        disabled={carregando || pagina === totalPagina}
        >Próximo</button>
      </section>
    </main>

  )
}
