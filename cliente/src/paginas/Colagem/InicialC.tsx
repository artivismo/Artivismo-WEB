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
import { useAutenticacao } from '../../hooks/useAutenticacao';


//modulo 1 
import HistoriaCola from '../../assets/Documentos/Colagem/Modulo-1/Colagem - aula historia da colagem.pdf'

//modulo 2 
import aulasugestao from '../../assets/Documentos/Colagem/Modulo-2/Colagem -  aula  sugestão iniciante.pdf'
import ColagemPapel from '../../assets/Documentos/Colagem/Modulo-2/Colagem - aula como fazer colagem digital.pdf'
import ColagemDigital from '../../assets/Documentos/Colagem/Modulo-2/Colagem - aula como fazer colagem em papel.pdf'

//modulo 3 
import aulasugestaointer from '../../assets/Documentos/Colagem/Modulo-3/Colagem -  aula  sugestão intermediário.pdf'
import aulaEvolucao from '../../assets/Documentos/Colagem/Modulo-3/Colagem -  aula como evoluir na colagem digital.pdf'

//modulo 4
import artistasAfro from '../../assets/Documentos/Colagem/Modulo-4/Colagem - aula artistas Africanos.pdf'
import artistasIndi from '../../assets/Documentos/Colagem/Modulo-4/Colagem - aula artistas Afro-brasileiros.pdf'
import artistasBrasil from '../../assets/Documentos/Colagem/Modulo-4/Colagem - aula artistas Afro-brasileiros.pdf'

//modulo 5 
import Carreiras from '../../assets/Documentos/Colagem/Modulo-5/Colagem -  carreiras Designer gráfico.pdf'


export function InicialC(){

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
       navegacao('/principal/certificadoC')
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
        const caminhoSeis = () => {
        setCaminhoUmVisivel(false)
        setCaminhoDoisVisivel(false)
        setCaminhoTresVisivel(false)
        setCaminhoQuatroVisivel(false)
        setCaminhoCincoVisivel(false)
        setModulosVisiveis(false)
    }
    
    return(
    <div className={estilos.conteiner}>

        <div className={estilos.cabecalho}>
            <h1 className={estilos.titulo} >Módulos de Colagem</h1>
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
                     'História da colagem',
                    '1',
                    HistoriaCola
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
                    'Sugestão para iniciante',
                    '0',
                     aulasugestao
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Aula sobre Colagem de Papel',
                    '0',
                    ColagemDigital
                    ) }/>

                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Aula sobre Colagem no Digital',
                     '2',
                    ColagemPapel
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
                    'Aula 1 ',
                    'Aula sugestiva para Intermediários',
                     '0',
                    aulasugestaointer
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Aula 2',
                    'Como evoluir na Colagem Digital?',
                     '3',
                    aulaEvolucao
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
                    'Artista 1',
                    'Artista de origem Africana',
                     '0',
                    artistasAfro
                    ) }/>

             <img src={botao} 
                    className={estilos.botaodois} 
                    onClick={() => exibirMaterial(
                    'Artista 2',
                    'Artista-Indígena',
                     '0',
                    artistasIndi
                    ) }/>

                     <img src={botao} 
                    className={estilos.botaoum} 
                    onClick={() => exibirMaterial(
                    'Artista 3',
                    'Artistas Afro-Brasileiros',
                    '4',
                    artistasBrasil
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
                    'Carreira',
                    'Carreiras que podem surgir a partir da colagem',
                     '5',
                    Carreiras
                    ) }/>

              </div>
                
                )
                
          }
        />
</div>
    )

}