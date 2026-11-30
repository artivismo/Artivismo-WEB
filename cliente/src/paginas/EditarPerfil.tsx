import estilos from './EditarPerfil.module.css'
import desenho_tradicional from '../assets/imagens/Desenho.jpg'
import desenho_digital from '../assets/imagens/Desenho digital.jpg'
import pintura from '../assets/imagens/Pintura.jpg'
import fotografia from '../assets/imagens/Fotografia.jpg'
import colagem from '../assets/imagens/Colagem.jpg'
import escultura from '../assets/imagens/Escultura.jpg'
import perfil from '../assets/imagens/logo artivismo.png'
import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { useUsuario } from '../hooks/useUsuario'
import { type TipoUsuario } from '../tipos/Usuario'
import borboleta from '../assets/imagens/BorboletaAzul.jpg'
import { useNavigate } from 'react-router-dom'
import { IoIosSave } from "react-icons/io";

type FormValues = {
    nome: string
    nome_de_usuario: string
    email: string
    celular: string
    senha: string

}

const perfilSchema = z.object({
    nome: z.string()
            .min(2, 'Mínimo de 2 caracteres.'),

    nome_de_usuario: z.string()
            .min(2, 'Mínimo de 2 caracteres.')
            .max(25, 'Máximo de 25 caracteres.'),

    email: z.string().email({ message: 'Informe um e-mail válido' }),

    celular: z.string()
        .regex(/^\(\d{2}\) 9\d{4}-\d{4}$/,
         { message: 'Número de celular válido:(xx) 9xxx-xxxx' }),

    senha: z.string()
           .min(2, 'Mínimo de 2 caracteres.')
           .max(25, 'Máximo de 25 caracteres.'),

})

export function EditarPerfil(){

    let imagemAtual = ''

    const {
        usuario, 
        usuarioAutenticado, 
        alterarAutenticacaoUsuario, 
    } = useAutenticacao()

    switch (usuario?.area_artistica) {
       case "Desenho": imagemAtual = desenho_tradicional; break;
       case "Desenho Digital": imagemAtual = desenho_digital; break;
       case "Pintura": imagemAtual = pintura; break;
       case "Fotografia": imagemAtual = fotografia; break;
       case "Colagem": imagemAtual = colagem; break;
       case "Escultura": imagemAtual = escultura; break;
       default: imagemAtual = desenho_tradicional; break;
    }

    const [carregandoAlteracao, setCarregandoAlteracao] = useState(false)

    const { alterarUsuario } = useUsuario()

    const {
        register, handleSubmit, formState: { errors }, setValue
    } = useForm<FormValues>({
        resolver: zodResolver(perfilSchema)
    })
    
    const navegacao = useNavigate()

    useEffect(() => {
        if(usuario){
            setValue('nome', usuario.nome)
            setValue('nome_de_usuario', usuario.nome_de_usuario)
            setValue('email', usuario.email)
            setValue('celular', usuario.celular)
            setValue('senha', usuario.senha)
          
        }
    }, [usuario])

    const atualizarUsuario = async (dados: FormValues) => { 
        setCarregandoAlteracao(true)

        try {
            const dadosAtualizados: TipoUsuario = {
                codigo: String(usuario?.codigo),
                autenticacao: String(usuario?.autenticacao),
                nome: dados.nome,
                nome_de_usuario: dados.nome_de_usuario,
                email: dados.email,
                celular: dados.celular,
                senha: dados.senha,
                area_artistica: String(usuario?.area_artistica),
                progresso: String(usuario?.progresso)
            }

            // Executa a alteração no Firestore
            let retornoFirestore = await alterarUsuario(dadosAtualizados)
            navegacao('/principal/perfil')

            if (retornoFirestore === 'sucesso') {
                const usuarioAuthentication = usuarioAutenticado()

                if (!usuarioAuthentication) {
                    setCarregandoAlteracao(false)
                    return
                }

                // Executa alteração no Authentication
                let retornoAutenticacao = await alterarAutenticacaoUsuario(
                    usuarioAuthentication,
                    usuario?.email ?? '', 
                    usuario?.senha ?? '', 
                    dados.email, 
                    dados.senha
                )
 
                if (retornoAutenticacao === 'sucesso') {
                   navegacao('/principal/perfil')
                }
            }
        } catch (error) {
            console.error("Erro ao atualizar perfil:", error)
        } finally {
            setCarregandoAlteracao(false)
        }
    }
     
    return(
       <div className={estilos.conteiner}>
            <div className={estilos.cabecalho}>
                <h1 className={estilos.titulo2}>Editar Perfil</h1>
            </div>

            <form onSubmit={handleSubmit(atualizarUsuario)}>
                <div className={estilos.cabecalhoPerfil}>
                    <button type="submit" className={estilos.botao} disabled={carregandoAlteracao}>
                        <IoIosSave size={15}/>
                        {carregandoAlteracao ? 'Salvando...' : 'Salvar'}
                    </button>

                    <img className={estilos.imagem} src={borboleta} alt="Borboleta" />
                </div>

                <div className={estilos.dadosPerfil}>
                    <div className={estilos.informacoes}>
                        <img src={perfil} className={estilos.imagemPerfil} alt="Perfil" />

                        <p className={estilos.informacaoPequena2}>Nome Completo</p>
                        <input 
                            className={estilos.campo}
                            placeholder='Nome completo'
                            {...register('nome')}
                        />  
                        {errors.nome && <p className={estilos.erro}>{errors.nome.message}</p>}

                        <p className={estilos.informacaoPequena2}>Nome de Usuário</p>
                        <input 
                            className={estilos.campo} 
                            placeholder='Nome de usuário'
                            {...register('nome_de_usuario')}
                        />   
                        {errors.nome_de_usuario && <p className={estilos.erro}>{errors.nome_de_usuario.message}</p>}

                        <p className={estilos.informacaoPequena2}>Email</p>
                        <input 
                            className={estilos.campo} 
                            placeholder='Email'
                            {...register('email')}
                        />    
                        {errors.email && <p className={estilos.erro}>{errors.email.message}</p>}

                        <p className={estilos.informacaoPequena2}>Celular</p>
                        <input 
                            className={estilos.campo} 
                            placeholder='Celular'
                            {...register('celular')}
                        /> 
                        {errors.celular && <p className={estilos.erro}>{errors.celular.message}</p>}
                      
                        <p className={estilos.informacaoPequena2}>Senha</p>
                        <input 
                            className={estilos.campo}
                            placeholder='Senha'
                            {...register('senha')}
                            type='password'
                        />
                        {errors.senha && <p className={estilos.erro}>{errors.senha.message}</p>}
                    </div>
            
                    <div className={estilos.areaEscolhida}>
                        <p className={estilos.informacaoPequena2}>Área Escolhida:</p>
                        <p className={estilos.informacaoGrande2}>{`${usuario?.area_artistica}`}</p>
                        <img src={imagemAtual} className={estilos.imagemArte} alt="Área artística" />
                    </div>
                </div>
            </form>
        </div>
    )
}