import estilos from './Sobre.module.css'
import Bruno from '../assets/imagens/Bruno.png'
import Gabriely from '../assets/imagens/Gabriely.png'
import Joao from '../assets/imagens/Joao.png'
import Karen from '../assets/imagens/Karen.png'

export function Sobre(){

    return (
       <div className={estilos.conteiner}>
            <h1 className={estilos.titulo}>Participantes</h1>
            <div className={estilos.participantes}>
                <div className={estilos.participante}>
                    <img className={estilos.foto} src={Bruno}></img>
                    <p className={estilos.nome}>Bruno David Moraes Lima</p>
                </div>
                <div className={estilos.participante}>
                    <img className={estilos.foto} src={Gabriely}></img>
                    <p className={estilos.nome}>Gabriely Gabriel Lourenço</p>
                    </div>
           
            <div className={estilos.participante}>
                    <img className={estilos.foto} src={Joao}></img>
                    <p className={estilos.nome}>João Paulo Ribeiro Brito</p>
                </div>
                <div className={estilos.participante}>
                    <img className={estilos.foto} src={Karen}></img>
                    <p className={estilos.nome}>Karen Regina Esmerio da Silva</p>
                </div>

            </div>
            <h1 className={estilos.titulo}>Resumo do projeto</h1>
            <p className={estilos.texto}>    
                No período colonial brasileiro, com a imposição artística, supressão, e inferiorização da arte produzida por povos originários e africanos, é notável 
                que a possibilidade de expressão desses povos sofreu uma tentativa de veto, ocasionando também no apagamento cultural das produções de artes realizadas por eles. (Batista, 2017)   
                Neste contexto, nasce o Artivismo: Arte-educação com foco nas Artes Visuais apresentada de uma maneira anti colonial, um sistema web que se dispõe a ser um software arte-educador, propondo-se a ampliar a visão de mundo e aprofundar a sensibilidade de um aluno, além de também possibilitar um ensino anti colonial de arte. 
                O projeto tem como objetivo promover a arte-educação em artes visuais por meio de materiais de estudo divididos nas áreas de desenho tradicional, desenho digital, pintura, escultura, colagem e fotografia. As aulas serão dividas em módulos, onde cada um terá um "caminho" de aulas a ser seguido, o projeto buscará sempre apresentar técnicas das culturas indígenas,
                africanas e afro-brasileiras. 
                Além disso, o Artivimo contará com um espaço de fórum, para postagem de comentários relacionadas a artes visuais e diversidade cultural.
 
            </p>
       
       </div>

    )
}