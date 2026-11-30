import estilos from './Material.module.css'
import { PiButterflyDuotone } from 'react-icons/pi';

interface MaterialProps{
    titulo: string
    doc: string
    descricao: string
    indice: string
    exibir: boolean
}
export function Material({titulo, doc, descricao, indice, exibir}: MaterialProps){

    if(exibir){
    return(
        <div className={estilos.conteiner}>

            <div className={estilos.conteudo}>
              <div className={estilos.tituloConteudo}>
                    <p className={estilos.titulo2}>{titulo}</p>
                     <PiButterflyDuotone size={40} 
                    style={{
                    color: 'var(--cor-textos)'
                    }}/>
        
                </div>
                <div className={estilos.aula}>
                 <iframe src={doc} className={estilos.slide}/>
                </div>
                
                <p className={estilos.descricao}>{descricao}</p>
                <p style={{visibility: 'hidden' }}>{indice}</p>
            </div>
        </div>
    )
    }
}