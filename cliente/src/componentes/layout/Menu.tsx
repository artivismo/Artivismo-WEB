import estilos from './Menu.module.css'
import { Link, useLocation } from 'react-router-dom'
import borrao from '../../assets/imagens/borrao verder.png'
import logo from '../../assets/imagens/logo artivismo.png'
import { FaHome } from "react-icons/fa";
import { RiAccountCircleFill } from "react-icons/ri";
import { MdForum } from "react-icons/md";
import { useAutenticacao } from '../../hooks/useAutenticacao';

export function Menu() {

    const location = useLocation()
    const {usuario} = useAutenticacao()

    let RotaAtual = ''

    switch (usuario?.area_artistica){
        case "Desenho": RotaAtual = '/principal/inicialD'
        break;
        case "Desenho Digital": RotaAtual = '/principal/inicialDD'
        break;
        case "Pintura": RotaAtual = '/principal/inicialP'
        break;
        case "Fotografia": RotaAtual = '/principal/inicialF'
        break;
        case "Colagem": RotaAtual = '/principal/inicialC'
        break;
        case "Escultura": RotaAtual = '/principal/inicialE'
        break;
        default:
        RotaAtual = '/principal/inicialDD'; 
        break;
    }

    return(
        <div className={estilos.menu}>
        <aside
            className={estilos.conteiner}
        >
        <div className={estilos.bloco_um}>
            <p className={estilos.titulo1}>Artivismo</p>
            <p className={estilos.titulo2}>Arte visual, poder cultural</p>
        </div>
            <p className={estilos.texto}>A arte transforma,<br/> a educação liberta</p>

        <div className={estilos.linha}></div>
        <nav
            className={estilos.itemConteiner}
        >

            <Link
               style={{
                    color: location.pathname === RotaAtual
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}
                className={estilos.item}
                to={RotaAtual}
            >
                <FaHome className={estilos.icone} size={24}/>
                <p className={estilos.rotulo}
                 style={{
                    color: location.pathname === RotaAtual
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}>Inicio</p>
            </Link>

            <Link
                className={estilos.item}
                style={{
                    color: location.pathname === '/principal/perfil'
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}
                to='perfil'
            >
                <RiAccountCircleFill className={estilos.icone} size={24}/>
                <p className={estilos.rotulo}  style={{
                    color: location.pathname === '/principal/perfil'
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}>Perfil</p>
            </Link>

            <Link
                className={estilos.item}
                style={{
                    color: location.pathname === '/principal/forum'
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}
                to='forum'
            >
                <MdForum className={estilos.icone} size={24}/>
                <p className={estilos.rotulo} style={{
                    color: location.pathname === '/principal/forum'
                    ? 'var(--cor-primaria-base)'
                    : 'var(--cor-textos)'
                }}>Fórum</p>
            </Link>
            <div className={estilos.linha}></div>
                    <Link
                className={estilos.item}
                to='sobre'
            >
                <button className={estilos.botao}>
                    <div className={estilos.textinho_botao}>
                    <p className={estilos.titulo2} style={{
                    color: location.pathname === '/principal/sobre'
                    ? 'var(--cor-secundaria-base)'
                    : 'var(--cor-textos)'
                }}>Sobre o </p>
                    <p className={estilos.texto2}
                    style={{
                    color: location.pathname === '/principal/sobre'
                    ? 'var(--cor-secundaria-base)'
                    : 'var(--cor-textos)'
                }}>Artivismo</p></div>
                    <img className={estilos.logo} src={logo}/>
                    </button>
            </Link>
        </nav>
        <img src={borrao} className={estilos.imagem}/>
        </aside>
        </div>
    )
}