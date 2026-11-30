import estilos from './ModuloDesbloqueado.module.css'
import { PiButterflyLight } from "react-icons/pi";
import { Link } from 'react-router-dom';

interface ModuloDesbloqueadoProps {
    nome: string
    aula: () => void
    exibir: boolean
}

export function ModuloDesbloqueado({nome, aula, exibir}: ModuloDesbloqueadoProps){

    if(exibir){
        return(
          <div className={estilos.conteiner} onClick={aula}>
          
            <div className={estilos.caixa}>
                    <PiButterflyLight className={estilos.icone} size={32}/>
                </div>
            <div className={estilos.texto}>
                <p className={estilos.nome}>{nome}: Disponivel</p>
                <p className={estilos.nome2}>Clique para acessar seu caminho artistico</p>
            </div>
     
        </div>
        )
    }
}