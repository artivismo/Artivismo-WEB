import estilos from './BalaoMsg.module.css'

interface Balao{
    texto: string
    nome_de_usuario: string
}


export function Balaomsg({texto, nome_de_usuario} : Balao) {
    console.log('Nome dentro do Balaomsg:', nome_de_usuario)

    return(
        <div className={estilos.conteiner}>
                    <p className={estilos.nome}>{`${nome_de_usuario}`}</p>
            <div className={estilos.balao}>
                    <p className={estilos.msg}>{texto}
                </p>
            </div>
        </div>
    )
}