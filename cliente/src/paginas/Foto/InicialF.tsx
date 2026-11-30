import estilos from '../Inicial.module.css'
import { IoIosArrowBack } from "react-icons/io";
import { Modulo } from '../../componentes/estruturaAulas/Modulo';
import { Caminho } from '../../componentes/estruturaAulas/Caminho';
import botao from '../../assets/imagens/botaoUm.png'
import botaoDois from '../../assets/imagens/botaoDois.png'
import docTeste from '../../assets/Documentos/Artivismo - aulas.pdf'
import { ModuloDesbloqueado } from '../../componentes/estruturaAulas/ModuloDesbloqueado';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AbrirCertificado } from '../../componentes/AbrirCertificado';
import {useAutenticacao} from '../../hooks/useAutenticacao'



//Modulo 1

import hist from '../../assets/Documentos/Fotografia/Modulo-1/Fotografia-aulahistoriadafotografia.pdf'
import dispo from '../../assets/Documentos/Fotografia/Modulo-1/Fotografia-auladispositivos.pdf'
import traimg from '../../assets/Documentos/Fotografia/Modulo-1/Fotografia-aulatratamentodeimagens.pdf'

//Modulo 2 
import enqcom from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulaenquadramentoecomposicao.pdf'
import fococamp from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulafocoeprofundidadedecampo.pdf'
import ilumi from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulailuminacao.pdf'
import Conbascca from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulaconfiguracoesbasicasdacamera.pdf'
import Angulo from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulaanguloseperspectivas.pdf'
import fotocel from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulafotografiacomcelular.pdf'
import sugestini from '../../assets/Documentos/Fotografia/Modulo-2/Fotografia-aulasugestaoiniciante.pdf'

//import 3
import fotomanual from '../../assets/Documentos/Fotografia/Modulo-3/Fotografia-aulafotografiaemmodomanual.pdf'
import tecavan from '../../assets/Documentos/Fotografia/Modulo-3/Fotografia-aulatecnicasavancadasdeiluminacao.pdf'
import traavan from '../../assets/Documentos/Fotografia/Modulo-3/Fotografia-aulatratamentoeedicaoavancadadefotografias.pdf'
import sugestinter from '../../assets/Documentos/Fotografia/Modulo-3/Fotografia-aulasugestaointermediario.pdf'

//Modulo 4 

import artistaI from '../../assets/Documentos/Fotografia/Modulo-4/Fotografia-aulafotografosIndigenas.pdf'
import artistaA from '../../assets/Documentos/Fotografia/Modulo-4/Fotografia-aulafotografosAfricanos.pdf'
import ArtistaB from '../../assets/Documentos/Fotografia/Modulo-4/Fotografia-aulafotografosAfro-brasileiros.pdf'

//Modulo 5 
import moda from '../../assets/Documentos/Fotografia/Modulo-5/Fotografia-carreirasFotografodemoda.pdf'
import jornal from '../../assets/Documentos/Fotografia/Modulo-5/Fotografia-carreirasFotojornalista.pdf'
import eventos from '../../assets/Documentos/Fotografia/Modulo-5/Fotografia-carreirasFotografodeeventos.pdf'
import publi from '../../assets/Documentos/Fotografia/Modulo-5/Fotografia-carreirasFotografopublicitario.pdf'
import artistico from '../../assets/Documentos/Fotografia/Modulo-5/Fotografia-carreirasFotografoartístico.pdf'






export function InicialF(){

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
       navegacao('/principal/certificadoF')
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
            <h1 className={estilos.titulo} >Módulos de Fotografia</h1>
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
                    'Aula',
                    'História da Fotografia',
                    '0',
                     hist
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Dispositivos utilizados na Fotografia',
                     '0',
                    dispo
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Como realizar Tratamento de Imagem',
                     '1',
                    traimg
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
                    'Enquadramento e Composição',
                     '0',
                    enqcom
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Foco e Profundidade de Campo',
                    '0',
                    fococamp
                    ) }/>

                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Iluminação',
                    '0',
                     ilumi
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 4',
                    'Configurações Básicas de Câmera',
                     '0',
                    Conbascca
                    ) }/>

             <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 5 ',
                    'Ângulos e perspectivas',
                     '0',
                    Angulo
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 6',
                    'Fotografia com Celular',
                     '0',
                    fotocel
                    ) }/>

             <img src={botaoDois} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Atividade Sugestiva',
                    'Atividade para por em prática os conhecimentos obtidos',
                     '2',
                    sugestini
                    ) }/>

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
                    'Fotografia em Modo Manual',
                    '0',
                    fotomanual
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Tecnicas avançadas em Iluminação',
                    '0',
                    tecavan
                    ) }/>

                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Tratamento e edição avançada em fotografias',
                     '0',
                    traavan
                    ) }/>

             <img src={botaoDois} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Atividade Sugestiva',
                    'Atividade Prática Sugestiva',
                    '3',
                    sugestinter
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
                    'Artista Indígena',
                    'Apresentação de Artistas Indígenas',
                     '0',
                    artistaI
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Artistas Africanos',
                    'Apresentação de Artistas Africanos',
                    '0',
                    artistaA
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Artistas Afro-Brasileiros',
                    'Apresentação de Artistas Afro-brasileiros',
                     '4',
                    ArtistaB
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
                    'Fotografo de Moda',
                    'Descubra sobra a Carreira de Fotografo de Moda',
                    '0',                    
                    moda
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Fotografo Jornalistíco',
                    'Descubra sobra a Carreira de Fotografo Jornalístico ',
                    '0',                    
                    jornal
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Fotografo de Eventos',
                    'Descubra sobra a Carreira de Fotografo de Eventos',
                    '0',                    
                    eventos
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Fotografo de Publicidade',
                    'Descubra sobra a Carreira de Fotografo de Publicidade',
                    '0',                    
                    publi
                    ) }/>

             <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Fotografo Artístico',
                    'Descubra sobra a Carreira de Fotografo Artístico',
                    '5',                    
                    artistico
                    ) }/>
              </div>
                
                )
                
          }
        />
     
                
                

</div>
    )

}