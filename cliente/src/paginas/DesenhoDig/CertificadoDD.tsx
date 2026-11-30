import estilos from '../Certificado.module.css'
import certificado from '../../assets/Documentos/Desenho Digital.pdf'
import { PiButterflyDuotone } from 'react-icons/pi'

export function CertificadoDD(){
    return(
    <div className={estilos.conteiner}>
        <div className={estilos.conteudo}>
              <div className={estilos.tituloConteudo}>
                    <p className={estilos.titulo2}>Certificado</p>
                     <PiButterflyDuotone size={40} 
                    style={{
                    color: 'var(--cor-textos)'
                    }}/>
        
                </div>
                <div className={estilos.aula}>
                    <iframe src={certificado} className={estilos.slide}/>
                </div>

            </div>
    </div>
    )
} 

