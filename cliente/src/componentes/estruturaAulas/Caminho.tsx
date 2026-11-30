import estilos from './Caminho.module.css'
import { Link } from 'react-router-dom'
import { IoIosArrowBack } from "react-icons/io";
import { Conteudo } from './Conteudo';
import { useState } from 'react';
import { PiButterflyDuotone } from "react-icons/pi";
import { Material } from './Material';
import type { ReactNode } from 'react';
import { useAutenticacao } from '../../hooks/useAutenticacao';
import { useUsuario } from '../../hooks/useUsuario';
import { type TipoUsuario } from '../../tipos/Usuario';



export type ExibirMaterial = (nome: string, desc: string, ind: string, doc: string) => void;

interface CaminhoProps{
    titulo: string
    nomeModulo: string
    exibir: boolean
    voltar: () => void
    aulas: (exibirMaterial: ExibirMaterial) => ReactNode

}


export function Caminho({titulo,  nomeModulo, exibir, voltar, aulas}: CaminhoProps){
    const [conteudoVisivel, setConteudoVisivel] = useState(false);
    const [materialVisivel, setMaterialVisivel] = useState(false)
    const [tituloAtual, setTituloAtual] = useState('')
    const [descricaoAtual, setDescricaoAtual] = useState('')
    const [indiceAtual, setIndiceAtual] = useState('')
    const [docAtual, setDocAtual] = useState('')

   const {
        usuario, 
    } = useAutenticacao()

    const { alterarUsuario } = useUsuario()

    const atualizarProgresso = async (indice: string) => { 

        if (indice === '0' || Number(indice) <= Number(usuario?.progresso)) return;
        
            const dadosAtualizados: TipoUsuario = {
                codigo: String(usuario?.codigo),
                autenticacao: String(usuario?.autenticacao),
                nome: String(usuario?.nome),
                nome_de_usuario: String(usuario?.nome_de_usuario),
                email: String(usuario?.email),
                celular: String(usuario?.celular),
                senha: String(usuario?.senha),
                area_artistica: String(usuario?.area_artistica),
                progresso: indice
            }
         
            let retornoFirestore = await alterarUsuario(dadosAtualizados)
       
            if (retornoFirestore === 'sucesso') {
              
            console.log(`Dados atualizados ${dadosAtualizados.progresso}`)
                
       
            }else {
    console.error('Falha ao salvar progresso:', retornoFirestore)
}}

    const exibirMaterial: ExibirMaterial = (nome: string, desc: string, ind: string, doc: string) => {
        setTituloAtual(nome)
        setDescricaoAtual(desc)
        setIndiceAtual(ind)
        setDocAtual(doc)
        setConteudoVisivel(true)
        atualizarProgresso(ind)
    }

    const AbrirMaterial = () => {
        setMaterialVisivel(true)
        setConteudoVisivel(false)
    }

    const OcultarMaterial = () => {
        setMaterialVisivel(false)
    }
   
    if(exibir){
    
    return(
        <div className={estilos.conteiner}>
            <div className={estilos.cabecalho}>
                    <IoIosArrowBack className={estilos.icone} size={32} onClick={() => {voltar() , OcultarMaterial()}}/>
                <h1 className={estilos.titulo}>{titulo}</h1>
            </div>
             <Material
                titulo={tituloAtual}
                descricao={descricaoAtual}
                exibir={materialVisivel}
                indice={indiceAtual}
                doc={docAtual}
            />
        
         <div className={estilos.aulas} style={{
                visibility: materialVisivel === true ? 'hidden' : 'visible'
            }}>
                <div className={estilos.titulo2}>
                    <p className={estilos.texto}>{nomeModulo}</p>
                    <PiButterflyDuotone 
                        size={40}
                        style={{ color: 'var(--cor-textos)' }}
                    />
                </div>

                <div className={estilos.caminho}>

                 {aulas(exibirMaterial)}
              
                </div>
            </div>

           
            <Conteudo
                titulo={tituloAtual}
                descricao={descricaoAtual}
                exibir={conteudoVisivel}
                abrir={AbrirMaterial}
            />
        </div>
    )
}
}