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
import { useAutenticacao } from '../../hooks/useAutenticacao';

//Aulas Módulo 1
import escIndigenas from '../../assets/Documentos/Escultura/Modulo1/Escultura - aula escultura Indígena.pdf'
import escAfricana from '../../assets/Documentos/Escultura/Modulo1/Escultura - aula história da escultura Africana.pdf'
import mascAfricana from '../../assets/Documentos/Escultura/Modulo1/Escultura - aula máscaras Africanas.pdf'

//Aulas Módulo 2
import tecIndigenas from '../../assets/Documentos/Escultura/Modulo2/Escultura - aula técnicas Indígenas.pdf'
import tecAfricanas from '../../assets/Documentos/Escultura/Modulo2/Escultura - aula técnicas Africanas.pdf'
import materiaisI from '../../assets/Documentos/Escultura/Modulo2/Escultura - aula técnicas Indígenas.pdf'
import materiaisA from '../../assets/Documentos/Escultura/Modulo2/Escultura - aula técnicas Africanas.pdf'
import atv1 from '../../assets/Documentos/Escultura/Modulo2/Escultura - aula atividade sugestiva.pdf'


//Aulas Módulo 3
import aulaAfric from '../../assets/Documentos/Escultura/Modulo3/Escultura - aula artistas Africanos.pdf'
import aulaBra from '../../assets/Documentos/Escultura/Modulo3/Escultura - aula artistas Afro-brasileiros.pdf'

//Aulas módulo 4
import arteDig from '../../assets/Documentos/Escultura/Modulo4/Escultura -  carreiras Arte digital.pdf'
import cenografia from '../../assets/Documentos/Escultura/Modulo4/Escultura -  carreiras Cenografia.pdf'
import esc from '../../assets/Documentos/Escultura/Modulo4/Escultura -  carreiras Escultor.pdf'



export function InicialE(){
    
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
       navegacao('/principal/certificadoE')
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
    
    return(
        <div className={estilos.conteiner}>
      

        <div className={estilos.cabecalho}>
            <h1 className={estilos.titulo} >Módulos de Escultura</h1>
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
                    'Esculturas Indigenas',
                    '0',
                    escIndigenas
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2 ',
                    'Esculturas Africanas',
                     '0',
                    escAfricana
                    ) }/>
                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Mascaras Africanas',
                    '1',
                    mascAfricana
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
                    'Tecnicas Indigenas',
                       '0',
                    tecIndigenas
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2 ',
                    'Tecnicas Africanas',
                       '0',
                    tecAfricanas
                    ) }/>

              <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Materiais e Utensilios Indigenos',
                      '0',
                    materiaisI
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 4',
                     'Materiais e Utensilios Africanos',
                      '0',
                    materiaisA
              )}/>

               <img src={botaoDois}
                     className={estilos.botaodois}
                     onClick={() => exibirMaterial(
                     'Atividade Recomendada',
                     'Atividade Sugerida',
                     '2',
                     atv1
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
                    'Aulas artisticas africanas',
                    '0',
                     aulaAfric
                    ) }/>

                    <img src={botaoDois}
                           className={estilos.botaodois} 
                            onClick={() => exibirMaterial(
                            'Aula 2',
                            'Aulas artisticas Afro-Brasileiras',
                               '3',
                            aulaBra
                     
                      )}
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
                    'Aula 1',
                    'Arte Digital',
                       '0',
                    arteDig
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Cenografia',
                      '0',
                    cenografia
                    ) }/>
           <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 3',
                    'Escultor',
                       '4',
                    esc
                    ) }/>

              </div>
                
                )
                
          }
        />
     </div>
    )

}