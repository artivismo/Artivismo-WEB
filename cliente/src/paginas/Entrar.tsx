import estilos from './Entrar.module.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { useAutenticacao } from '../hooks/useAutenticacao'


type FormValues = {
    email: string
    senha: string
}

const loginSchema = z.object({
    email: z.email({ message: 'Informe um e-mail válido.' }),
    senha: z.string().min(2, { message: 'Informe uma senha com no minimo 2 caracteres' })
})

export function Login() {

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

    const [modalMensagemVisivel, setModalMensagemVisivel] = useState(false)
    const [modalMensagemTitulo, setModalMensagemTitulo] = useState('')
    const [modalMensagemTexto, setModalMensagemTexto] = useState('')
    const [carregando, setCarregando] = useState(false)

    const exibirModal = () => {
        setModalMensagemTitulo('Autenticação')
        setModalMensagemVisivel(true)
    }

    const ocultarModal = () => setModalMensagemVisivel(false)

    const { 
        register, handleSubmit, formState: { errors } 
    } = useForm<FormValues>({
        resolver: zodResolver(loginSchema)
    })

    const { validarUsuario } = useAutenticacao()

    const navegacao = useNavigate()

    const autenticarUsuario = async (data: FormValues) => {

        setCarregando(true)

        try {
            let retorno = await validarUsuario(data.email, data.senha)

            if(retorno == 'sucesso'){
                navegacao(RotaAtual)
            } else {
                setModalMensagemTexto(retorno)
                exibirModal()
            }

        } catch (error) {
            setModalMensagemTexto('Erro inesperado ao realizar login.')
            exibirModal()
        } finally {
            setCarregando(false)
        }
    }


    return(
    <div className={estilos.conteiner}>
       <form className={estilos.formulario} onSubmit={handleSubmit(autenticarUsuario)}>
       <div className={estilos.titulo}>
       <p className={estilos.texto}>Entrar no</p> <p className={estilos.texto3}>Artivismo</p> 
       </div>

       <input 
       className={estilos.campo} 
       placeholder='Email'
       {...register('email')}
       />    
       { errors.email && <p className={estilos.erro}>{errors.email.message}</p>}
       <input 
       className={estilos.campo} 
       placeholder='Senha'
       type='password'
       {...register('senha')}
       />
      { errors.senha && <p className={estilos.erro}>{errors.senha.message}</p>}

        <button type='submit' className={estilos.botao} disabled={carregando}> 
                    {carregando ? 'Entrando...' : 'Entrar'}</button>
   

        <div className={estilos.texto2}>
            <p className={estilos.texto}>Não possui cadastro?</p>
            <Link
                className={estilos.link}
                to={'/cadastro'}
            >
            <p className={estilos.link}>Cadastrar</p>
            </Link>
            </div>

       </form>

        <ModalMensagem 
                exibir={modalMensagemVisivel}
                ocultar={() => ocultarModal()}
                titulo={modalMensagemTitulo}
                texto={modalMensagemTexto}
        />
    </div>
    )
}