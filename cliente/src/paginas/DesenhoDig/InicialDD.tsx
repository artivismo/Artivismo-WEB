import estilos from '../Inicial.module.css'
import { IoIosArrowBack } from "react-icons/io";
import { Caminho } from '../../componentes/estruturaAulas/Caminho'
import botao from '../../assets/imagens/botaoUm.png'
import botaoDois from '../../assets/imagens/botaoDois.png'
import { ModuloDesbloqueado } from '../../componentes/estruturaAulas/ModuloDesbloqueado'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modulo } from '../../componentes/estruturaAulas/Modulo';
import { useAutenticacao } from '../../hooks/useAutenticacao';

//Aulas Módulo 1
import HistoriaDD from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 1 - aula 1.pdf'
import Dispositivos from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 1 - aula 2.pdf'
import Softwares from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 1 - aula 3.pdf'

//Aulas Módulo 2
import Adaptar from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 2 - aula 1.pdf'
import Layer from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 2 - aula 2.pdf'
import ferramentas from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 2 - aula 3.pdf'
import atalhos from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 2 - aula 4.pdf'
import pincel from '../../assets/Documentos//aulasdesenhodigital(1-3)_/Digital - modulo 2 - aula 5.pdf'
import atividade1 from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 2 - EXERCICIO final.pdf'

//Aulas Módulo 3
import mesclagem from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 3 - aula 1.pdf'
import agrupamento from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 3 - aula 2.pdf'
import mascara from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 3 - aula 3.pdf'
import atividade2 from '../../assets/Documentos/aulasdesenhodigital(1-3)_/Digital - modulo 3 - EXERCICIO final.pdf'

//Aulas módulo 4
import africano from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 4 - aula 1.pdf'
import indigena from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 4 - aula 2.pdf'
import brasileiro from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 4 - aula 3.pdf'

//Aulas Módulo 5
import concept from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 5 - aula 1.pdf'
import designer from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 5 - aula 2.pdf'
import ilustrador from '../../assets/Documentos/Aulas Desenho digital (4-6)/Digital - modulo 5 - aula 3.pdf'


export function InicialDD(){

  const { usuario } = useAutenticacao();

  const progresso = Number(usuario?.progresso ?? 0);

    const [caminhoUmVisivel, setCaminhoUmVisivel] = useState(false)
    const [caminhoDoisVisivel, setCaminhoDoisVisivel] = useState(false)
    const [caminhoTresVisivel, setCaminhoTresVisivel] = useState(false)
    const [caminhoQuatroVisivel, setCaminhoQuatroVisivel] = useState(false)
    const [caminhoCincoVisivel, setCaminhoCincoVisivel] = useState(false)
    const [modulosVisiveis, setModulosVisiveis] = useState(true)    

   const navegacao = useNavigate()

   const abrirCertificado = () => {
       navegacao('/principal/certificadoDD')
   }

    const voltar = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(true)
    }

    const caminhoUm = () => {
        setCaminhoUmVisivel(true)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoDois = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(true)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoTres= () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(true)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoQuatro = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(true)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(false)
    }
        const caminhoCinco= () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(true)
        setModulosVisiveis(false)
    }

    
    return(
    <div className={estilos.conteiner}>
      

        <div className={estilos.cabecalho}>
            <h1 className={estilos.titulo} >Módulos de Desenho Digital</h1>
            <IoIosArrowBack className={estilos.icone} size={32}/>
        </div>

       
   <ModuloDesbloqueado
    nome="Módulo 1"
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
                    'Aula 1',
                    'História do Desenho Digital',
                    '0',
                    HistoriaDD
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2 ',
                    'Dispositivos que podem ser usados no Desenho Digital',
                     '0',
                    Dispositivos
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Descubra os Softwares que podem ser Utilizados para aprender sobre Desenho Digital',
                    '1',
                    Softwares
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
                    'Aula 1 ',
                    'Como Adaptar Seu Traço Ao Ambiente Digital?',
                       '0',
                    Adaptar
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2 ',
                    'Descubra como Utilizar Layers(Camadas)',
                       '0',
                    Layer
                    ) }/>

              <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Principais Ferramentas ',
                      '0',
                    ferramentas
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 4',
                    'Atalhos que podem ser usados para tarefas Repetitivas',
                       '0',
                    atalhos
              )}/>


              <img src={botao}
                     className={estilos.botaoum}
                     onClick={() => exibirMaterial(
                     'Aula 5',
                     'Descubra sobre os Diversos tipos de Textura de Pinceis',
                       '0',
                     pincel
              )}/>

               <img src={botaoDois}
                     className={estilos.botaodois}
                     onClick={() => exibirMaterial(
                     'Atividade Recomendada',
                     'Atividade Sugerida para melhorar a técnica',
                     '2',
                     atividade1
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
                    'Descubra como Mesclar Camadas Nos Softwares de Desenho',
                    '0',
                    mesclagem
                    ) }/>

             <img src={botao} 
                            className={estilos.botaodois} 
                            onClick={() => exibirMaterial(
                            'Aula 2',
                            'Descubra como e por que Agrupas Camadas',
                              '0',
                            agrupamento
                    ) }/>
                     <img src={botao} 
                            className={estilos.botaoum} 
                            onClick={() => exibirMaterial(
                            'Aula 3',
                            'Descubra o que são as Máscaras de Camada',
                               '0',
                            mascara
                    ) }/>

                    <img src={botaoDois}
                           className={estilos.botaodois} 
                            onClick={() => exibirMaterial(
                            'Atividade 2',
                            'Pratique os conhecimentos aprendidos',
                               '3',
                            atividade2)}
                    />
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
                    'Desenhistas Africanos',
                    'Conheça artistas Africanos',
                       '0',
                    africano
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Desenhistas Indígenas',
                    'Conheça artistas pertencentes aos povos originários',
                      '0',
                    indigena
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Desenhistas Afro-brasileiros',
                    'Conheça artistas Afro-brasileiros',
                       '4',
                    brasileiro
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
                    'Concept Artist',
                    'Conheça a carreira como Concept Artist',
                     '0',
                    concept
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Sesigner de interface UX/UI',
                    'Conheça a carreira como designer de interface UX/UI',
                       '0',
                    designer
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Ilustrador Digital',
                    'Conheça a carreira como Ilustrador Digital',
                      '5',
                    ilustrador
                    ) }/>


              </div>
                
                )
                
          }
        />
</div>
    )

}