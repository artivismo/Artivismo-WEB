import estilos from './Modulo.module.css'
import { TbLockFilled } from "react-icons/tb";

interface ModuloProps {
    nome: string
    complete: string
    exibir: boolean
}

export function Modulo({nome, complete, exibir}: ModuloProps){

    if(exibir){
    return(
        <div className={estilos.conteiner}>
            <div className={estilos.modulo}>
                <div className={estilos.caixa}>
                    <TbLockFilled size={32} className={estilos.icone}/>
                </div>
            <div className={estilos.texto}>
                <p className={estilos.nome}>{nome}: Bloqueado</p>
                <p className={estilos.nome2}>Complete o {complete} para liberar</p>
            </div>
            </div>
        </div>
    )
}
}