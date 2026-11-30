import estilos from './AbrirCertificado.module.css'
import { PiButterflyLight } from 'react-icons/pi'

interface AbrirCertificadoProps {
    nome: string
    abrir: () => void
    exibir: boolean
}

export function AbrirCertificado({nome, abrir, exibir}: AbrirCertificadoProps){

    if(exibir){
        return(
          <div className={estilos.conteiner} onClick={abrir}>
          
            <div className={estilos.caixa}>
                    <PiButterflyLight className={estilos.icone} size={32}/>
                </div>
            <div className={estilos.texto}>
                <p className={estilos.nome}>Certificado de {nome}: Disponivel</p>
                <p className={estilos.nome2}>Clique acessar e imprimir</p>
            </div>
     
        </div>
        )
    }
}