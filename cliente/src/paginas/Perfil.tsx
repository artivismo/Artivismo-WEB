import estilos from './Perfil.module.css'
import desenho_tradicional from '../assets/imagens/Desenho.jpg'
import desenho_digital from '../assets/imagens/Desenho digital.jpg'
import pintura from '../assets/imagens/Pintura.jpg'
import fotografia from '../assets/imagens/Fotografia.jpg'
import colagem from '../assets/imagens/Colagem.jpg'
import escultura from '../assets/imagens/Escultura.jpg'
import { FaPen } from "react-icons/fa";
import perfil from '../assets/imagens/logo artivismo.png'
import borboleta from '../assets/imagens/BorboletaAzul.jpg'
import {Link} from 'react-router-dom'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { MdLogout } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

export function Perfil(){

    const navegacao = useNavigate()

    const {deslogar} = useAutenticacao()

    const sair = async () => {
        await deslogar()
        navegacao('/')
    }


    let imagemAtual = ''
    const { usuario } = useAutenticacao()

    switch ( usuario?.area_artistica ) {
       case "Desenho": imagemAtual = desenho_tradicional; break;
       case "Desenho Digital": imagemAtual = desenho_digital; break;
       case "Pintura": imagemAtual = pintura ; break;
       case "Fotografia": imagemAtual = fotografia ; break;
       case "Colagem": imagemAtual = colagem ; break;
       case "Escultura": imagemAtual = escultura ; break;
       default: imagemAtual = desenho_tradicional; break;
                    }

    return(

        <div className={estilos.conteiner}>
            <div className={estilos.cabecalho}>
                <h1 className={estilos.titulo2}>Meu Perfil</h1>
            </div>

            <div className={estilos.cabecalhoPerfil}>

            <Link style={{
                textDecoration: 'none'
            }} to={'/principal/editar'}>
            <div className={estilos.editarPerfil}>
             <FaPen className={estilos.icone} size={15}/>
             <p className={estilos.texto}>Editar Perfil</p>
            </div>
            </Link>    
            <img className={estilos.imagem} src={borboleta}/>
            </div>

            <div className={estilos.dadosPerfil}>
            
            <div className={estilos.informacoes}>
            
            <img src={perfil} className={estilos.imagemPerfil}/>
            <p className={estilos.informacaoGrande}>{`${usuario?.nome_de_usuario}`}</p>
            <p className={estilos.informacaoPequena1}>{`${usuario?.nome}`}</p>
            <p className={estilos.informacaoPequena1}>{`${usuario?.email}`}</p>
            <p className={estilos.informacaoPequena1}>{`${usuario?.celular}`}</p>
            <MdLogout size={28} className={estilos.informacaoPequena1} onClick={sair}/>

            </div>

            <div className={estilos.areaEscolhida}>
                <p className={estilos.informacaoPequena2}>Área Escolhida:</p>
                <p className={estilos.informacaoGrande2}>{`${usuario?.area_artistica}`}</p>
                <img src={imagemAtual} className={estilos.imagemArte}/>
            </div>

            </div>

        </div>

    )
        
}