import estilos from './Area_arte.module.css'
import desenho_tradicional from '../assets/imagens/Desenho.jpg'
import desenho_digital from '../assets/imagens/Desenho digital.jpg'
import pintura from '../assets/imagens/Pintura.jpg'
import fotografia from '../assets/imagens/Fotografia.jpg'
import colagem from '../assets/imagens/Colagem.jpg'
import escultura from '../assets/imagens/Escultura.jpg'
import { PiButterflyLight } from "react-icons/pi";
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import { type TipoUsuario} from '../tipos/Usuario'

type FormValues = {
    area_artistica: string
}

const areaArteSchema = z.object({
    area_artistica: z.string()
})


interface Area_arteProps {
    exibir: boolean
    continuar: (area: string) => void
}

export function Area_arte({exibir, continuar}: Area_arteProps){
      

        const { 
                register,handleSubmit,formState:{errors} 
            } = useForm<FormValues>(
                {resolver: zodResolver(areaArteSchema)})
            

        const registrarArea = async (data: FormValues) => {
            continuar(data.area_artistica)
        }

        
        
        if (exibir) {
        return(
        <div className={estilos.conteiner}>

        <div className={estilos.conteinerArea}>

            <div className={estilos.coluna_um}>
               <div className={estilos.texto1}>
                    <p className={estilos.um}>
                        Boas vindas ao
                    </p>
                    <p className={estilos.dois}>
                        Artivismo
                    </p>
               </div>

               <div className={estilos.texto2}>
                    <p className={estilos.tres}>
                        Aqui, arte e cultura se<br/>
                        encontram para transformar <br/>
                        ideias em impacto. Aprenda, <br/>
                        crie, compartilhe e faça parte <br/>
                        de uma comunidade que <br/>
                        acredita no poder da arte <br/>
                        como expressão e mudança.
                    </p>
               </div>

               <div className={estilos.texto3}>
                    <PiButterflyLight size={32}/>    
                    <p className={estilos.quadro}>
                       Ao escolher sua area artistica, <br/> personalizamos sua jornada e <br/>
                       recomendamos conteudos que <br/> combinam com voce.
                    </p>    
                     
               </div>
            </div>

            <div className={estilos.coluna_dois}>
                <form className={estilos.formulario}  onSubmit={handleSubmit(registrarArea)}>
                <p className={estilos.texto2}>Escolha sua área artística!</p>
                
                <div className={estilos.campos3}>

                    <div className={estilos.campo}> 
                        <img className={estilos.imagem} src={escultura}></img>
                        <p className={estilos.texto}>Escultura</p>
                        <input type='radio' {...register('area_artistica')} value="Escultura" className={estilos.Campo}></input>
                    </div>

                    <div className={estilos.campo}> 
                        <img className={estilos.imagem} src={desenho_digital}></img>
                        <p className={estilos.texto}>Desenho Digital</p>
                        <input type='radio' {...register('area_artistica')} value="Desenho Digital" className={estilos.Campo}></input>
                    </div>
                    <div className={estilos.campo}> 
                        <img className={estilos.imagem} src={pintura}></img>
                        <p className={estilos.texto}>Pintura</p>
                        <input type='radio' {...register('area_artistica')} value="Pintura" className={estilos.Campo}></input>
                    </div>
                </div>

                <div className={estilos.campos3}>
                    <div className={estilos.campo}> 
                        <img className={estilos.imagem} src={fotografia}></img>
                        <p className={estilos.texto}>Fotografia</p>
                        <input type='radio' {...register('area_artistica')} value="Fotografia" className={estilos.Campo}></input>
                    </div>
                    <div className={estilos.campo}> 
                        <img className={estilos.imagem} src={colagem}></img>
                        <p className={estilos.texto}>Colagem</p>
                        <input type='radio' {...register('area_artistica')} value="Colagem" className={estilos.Campo}></input>
                    </div>

                </div>

                    <button 
                    className={estilos.botao}
                    >Continuar</button>
                </form>
            </div>
        </div>
        </div>
        
       )
    }
}