import estilos from '../Inicial.module.css'
import { IoIosArrowBack } from "react-icons/io";
import { Modulo } from '../../componentes/estruturaAulas/Modulo';
import { Caminho } from '../../componentes/estruturaAulas/Caminho';
import botao from '../../assets/imagens/botaoUm.png'
import { ModuloDesbloqueado } from '../../componentes/estruturaAulas/ModuloDesbloqueado';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AbrirCertificado } from '../../componentes/AbrirCertificado';
import { useAutenticacao } from '../../hooks/useAutenticacao';

//modulo 1
import HistoriaPint from "../../assets/Documentos/Pintura/modulo1/Pintura - aula história da pintura.pdf";

//modulo 2

import tela from "../../assets/Documentos/Pintura/modulo2/Pintura - aula tela.pdf";
import Materiais from "../../assets/Documentos/Pintura/modulo2/Pintura -aula materiais.pdf"
import Acri from "../../assets/Documentos/Pintura/modulo2/Pintura - aula tinta acrílica.pdf";
import oleo from "../../assets/Documentos/Pintura/modulo2/Pintura - aula tinta óleo.pdf";
import guache from "../../assets/Documentos/Pintura/modulo2/Pintura - aula tinta guache.pdf";
import aquarela from "../../assets/Documentos/Pintura/modulo2/Pintura - aula tinta aquarela.pdf";
import sugesinici from "../../assets/Documentos/Pintura/modulo2/Pintura - aula sugestao iniciante.pdf";

//modulo 3
import matinter from "../../assets/Documentos/Pintura/modulo3/Pintura - aula materiais intermediário.pdf";
import tecni from "../../assets/Documentos/Pintura/modulo3/Pintura - aula técnicas intermediário.pdf";
import sugesinter from "../../assets/Documentos/Pintura/modulo3/Pintura - aula sugestão intermediário.pdf";

//modulo4

import africa from "../../assets/Documentos/Pintura/modulo4/Pintura - aula artistas Africanos.pdf";
import indi from "../../assets/Documentos/Pintura/modulo4/Pintura - aula artistas Indígenas.pdf";
import afro from "../../assets/Documentos/Pintura/modulo4/Pintura - aula artistas Afro-brasileiros.pdf";

//modulo5

import art from "../../assets/Documentos/Pintura/modulo5/Pintura-carreiras-Artista.pdf";
import Res from "../../assets/Documentos/Pintura/modulo5/Pintura -  carreiras Restaurador.pdf";


export function InicialP(){

  const { usuario } = useAutenticacao();

  const progresso = Number(usuario?.progresso ?? 0);

    const [caminhoUmVisivel, setCaminhoUmVisivel] = useState(false)
    const [caminhoDoisVisivel, setCaminhoDoisVisivel] = useState(false)
    const [caminhoTresVisivel, setCaminhoTresVisivel] = useState(false)
    const [caminhoQuatroVisivel, setCaminhoQuatroVisivel] = useState(false)
    const [caminhoCincoVisivel, setCaminhoCincoVisivel] = useState(false)
    const [caminhoSeisVisivel, setCaminhoSeisVisivel] = useState(false)
    const [modulosVisiveis, setModulosVisiveis] = useState(true)    


   const navegacao = useNavigate()

   const abrirCertificado = () => {
       navegacao('/principal/certificadoP')
   }
   
    const voltar = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(true)
    }

    const caminhoUm = () => {
        setCaminhoUmVisivel(true)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoDois = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(true)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoTres= () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(true)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoQuatro = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(true)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoCinco= () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(true)
        setCaminhoSeisVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoSeis = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setCaminhoSeisVisivel(true)
        setModulosVisiveis(false)
    }
    
    return(
       <div className={estilos.conteiner}>
      

        <div className={estilos.cabecalho}>
            <h1 className={estilos.titulo}>Módulos de Pintura</h1>
            <IoIosArrowBack className={estilos.icone} size={32}/>
        </div>

         <ModuloDesbloqueado
         nome={"Módulo 1"}
         aula={caminhoUm}
         exibir={modulosVisiveis}
        />

           {progresso >= 1 ? (
    <ModuloDesbloqueado
        nome="Módulo 2"
        aula={caminhoDois}
        exibir={modulosVisiveis}
    />
    ) : (
    <Modulo nome="Módulo 2" exibir={modulosVisiveis} complete="Módulo 1" />
    )}

    {progresso >= 2 ? (
    <ModuloDesbloqueado
        nome="Módulo 3"
        aula={caminhoTres}
        exibir={modulosVisiveis}
    />
    ) : (
    <Modulo nome="Módulo 3" exibir={modulosVisiveis} complete="Módulo 2" />
    )}


    {progresso >= 3 ? (
    <ModuloDesbloqueado
        nome="Módulo 4"
        aula={caminhoQuatro}
        exibir={modulosVisiveis}
    />
    ) : (
    <Modulo nome="Módulo 4" exibir={modulosVisiveis} complete="Módulo 3" />
    )}


    {progresso >= 4 ? (
    <ModuloDesbloqueado
        nome="Módulo 5"
        aula={caminhoCinco}
        exibir={modulosVisiveis}
    />
    ) : (
    <Modulo nome="Módulo 5" exibir={modulosVisiveis} complete="Módulo 4" />
    )}

      {progresso >= 5 ? ( <ModuloDesbloqueado
        nome="Certificado"
        aula={abrirCertificado}
        exibir={modulosVisiveis}
    />
    ) : (
    <Modulo nome="Certificado" exibir={modulosVisiveis} complete="Módulo 5" />
    )}

         

          <AbrirCertificado
         exibir={modulosVisiveis}
         nome={"Pintura"}
         abrir={abrirCertificado}
        />

        <Caminho
          titulo='Módulo 1'
          nomeModulo='Introdução'
          exibir={caminhoUmVisivel}
          voltar={voltar}
          aulas={(exibirMaterial) => (
            <div>
            <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 1 ',
                    'História da Pintura',
                    '1',
                    HistoriaPint
                    ) }/>


                   
              </div>
                
                )
                
          }
        />

        <Caminho
          titulo='Módulo 2'
          nomeModulo='2'
          voltar={voltar}
          exibir={caminhoDoisVisivel}
          aulas={(exibirMaterial) => (
            <div>
            <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 1',
                    'Como utilizar Tela',
                    '0',
                    tela
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2 ',
                    'Materiais Utilizados',
                    '0',
                    Materiais
                    ) }/>



              <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Tinta Acrílica',
                    '0',
                    Acri
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 4',
                    'Tinta a Óleo',
                    '0',
                    oleo
                    )}/>

              <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 5',
                    'Tinta Guache',
                    '0',
                     guache
                    )}/>
             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 6',
                    'Tinta Aquarela',
                    '0',
                    aquarela
                    )}/>            

              <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 7',
                    'Atividade Sugestiva',
                    '2',
                    sugesinici
                    )}/>   
              </div>
                
                )
                
          }
        />
      <Caminho
          titulo='Módulo 3'
          nomeModulo='3'
          voltar={voltar}
          exibir={caminhoTresVisivel}
          aulas={(exibirMaterial) => (
            <div>
            <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 1',
                    'Materiais Intermediários',
                    '0',
                    matinter
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Técninas Intermediárias',
                    '0',
                     tecni

                    ) }/>

              <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Sugestão de Atividade',
                    '3',
                    sugesinter
                    ) }/>

              </div>
                
                )
                
          }
        />
     <Caminho
          titulo='Módulo 4'
          nomeModulo='4'
          voltar={voltar}
          exibir={caminhoQuatroVisivel}
          aulas={(exibirMaterial) => (
            <div>
            <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 1',
                    'Africanos',
                    '0',
                    africa
                    
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Indigenas',
                    '0',
                    indi
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Afro-brasileiros',
                    '4',
                    afro
                    ) }/>
              </div>
                
                )
                
          }
        />
     <Caminho
          titulo='Módulo 5'
          nomeModulo='5'
          voltar={voltar}
          exibir={caminhoCincoVisivel}
          aulas={(exibirMaterial) => (
            <div>
            <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 1',
                    'Artista',
                    '0',
                    art
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Restaurador',
                    '5',
                    Res
                    ) }/>
              </div>
                
                )
                
          }
        />
    

</div>
    )

}