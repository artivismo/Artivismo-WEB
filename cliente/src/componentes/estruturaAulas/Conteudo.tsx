import estilos from './Conteudo.module.css'
import {Link} from 'react-router-dom'
import conteudo from '../../assets/imagens/ImagemConteudoDois.png'

interface ConteudoProps{
    titulo: string
    exibir: boolean
    descricao: string
    abrir: () => void
}
export function Conteudo({titulo, exibir, descricao, abrir}: ConteudoProps){
   if(exibir){
   
    return(
         <div className={estilos.conteiner}>
            <img className={estilos.imagem} src={conteudo}/>
            <div className={estilos.texto}>
                <p className={estilos.texto2}>{titulo}</p>
                <p  className={estilos.texto2}>{descricao}</p>
                <button className={estilos.botao} onClick={abrir}>
                Acessar material
                </button>
            </div>
        </div>
    )
    }
}