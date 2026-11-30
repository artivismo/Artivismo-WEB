import estilos from './Inicio.module.css'
import logo from '../assets/imagens/logo artivismo.png'
import { Link } from 'react-router-dom'

export function Inicio(){
    return(
        <div className={estilos.conteiner}>

            <div className={estilos.mensagem}>
             <img className={estilos.imagem} src={logo}/>
             <p className={estilos.titulo1}>Boas vindas ao</p>
             <p className={estilos.titulo2}>Artivismo</p>
            </div>

            <div className={estilos.botoes}>
            <Link
                className={estilos.link}
                to={'/cadastro'}
            >
             <button className={estilos.botao} >Começar agora</button>
            </Link>
            
             <div className={estilos.texto2}>
             <p className={estilos.texto}>Já possui cadastro?</p>
            <Link
                className={estilos.link}
                to={'login'}
            >
            <p className={estilos.link}>Entrar</p>
            </Link>
            </div>

            </div>
        </div>

    )
}