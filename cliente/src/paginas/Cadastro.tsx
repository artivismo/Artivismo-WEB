import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { type TipoUsuario } from '../tipos/Usuario'
import { ModalMensagem } from '../componentes/ModalMensagem'
import { Area_arte } from '../componentes/Area_arte'
import { useAutenticacao } from '../hooks/useAutenticacao'
import { useUsuario } from '../hooks/useUsuario'
import estilos from './Cadastro.module.css'

// Schema do primeiro formulário (removendo area_artistica daqui para validar depois)
const novoUsuarioSchema = z.object({
    nome: z.string().min(2, 'Mínimo de 2 caracteres.'),
    nome_de_usuario: z.string().min(2, 'Mínimo de 2 caracteres.').max(25, 'Máximo de 25 caracteres.'),
    email: z.string().email({ message: 'Informe um e-mail válido' }),
    celular: z.string().regex(/^\(\d{2}\) 9\d{4}-\d{4}$/, { message: 'Número de celular inválido: (xx) 9xxxx-xxxx' }),
    senha: z.string().min(2, 'Mínimo de 2 caracteres.').max(25, 'Máximo de 25 caracteres.'),
})

type FormValues = z.infer<typeof novoUsuarioSchema>

export function Cadastro() {
    const [modalMensagemVisivel, setModalMensagemVisivel] = useState(false)
    const [modalMensagemTitulo, setModalMensagemTitulo] = useState('')
    const [modalMensagemTexto, setModalMensagemTexto] = useState('')
    const [areaArteVisivel, setAreaArteVisivel] = useState(false)
    
    // Estado para guardar os dados do form 1 temporariamente
    const [dadosTemporarios, setDadosTemporarios] = useState<FormValues | null>(null)
    
    const [carregando, setCarregando] = useState(false)
    const [cadastroSucesso, setCadastroSucesso] = useState(false)
    const [rotaDestino, setRotaDestino] = useState('/principal/inicialDD')

    const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
        resolver: zodResolver(novoUsuarioSchema)
    })

    const navegacao = useNavigate()
    const { criarAutenticacaoUsuario, deslogar } = useAutenticacao()
    const { criarUsuario } = useUsuario()

    // 1º Passo: O usuário preencheu o form normal e clicou em cadastrar
    const iniciarCadastro = (data: FormValues) => {
        setDadosTemporarios(data) // Guarda os dados
        setAreaArteVisivel(true)  // Abre o componente de escolha de arte
    }

    // 2º Passo: O usuário escolheu a área artística no componente filho
    const finalizarCadastroComArea = async (areaEscolhida: string) => {
        if (!dadosTemporarios) return

        setAreaArteVisivel(false)
        setCarregando(true)

        try {
            // Cria credenciais de autenticação no Firebase Auth
            let retornoAutenticacao = await criarAutenticacaoUsuario(dadosTemporarios.email, dadosTemporarios.senha)

            if (typeof retornoAutenticacao !== 'string') {
                const dadosUsuario: TipoUsuario = {
                    codigo: '',
                    autenticacao: retornoAutenticacao.user.uid,
                    nome: dadosTemporarios.nome,
                    nome_de_usuario: dadosTemporarios.nome_de_usuario,
                    email: dadosTemporarios.email,
                    celular: dadosTemporarios.celular,
                    senha: dadosTemporarios.senha,
                    area_artistica: areaEscolhida,
                    progresso: '0'
                }

                // Cria o registro do usuário no Firestore
                let retornoUsuario = await criarUsuario(dadosUsuario)

                if (retornoUsuario === 'sucesso') {
                    setModalMensagemTitulo('Sucesso')
                    setModalMensagemTexto('Usuário cadastrado com sucesso!')
                    setCadastroSucesso(true)

                    // Define a rota com base na escolha
                    switch (areaEscolhida) {
                        case "Desenho": setRotaDestino('/principal/inicialD'); break;
                        case "Desenho Digital": setRotaDestino('/principal/inicialDD'); break;
                        case "Pintura": setRotaDestino('/principal/inicialP'); break;
                        case "Fotografia": setRotaDestino('/principal/inicialF'); break;
                        case "Colagem": setRotaDestino('/principal/inicialC'); break;
                        case "Escultura": setRotaDestino('/principal/inicialE'); break;
                        default: setRotaDestino('/principal/inicialDD'); break;
                    }
                } else {
                    setModalMensagemTitulo('Erro')
                    setModalMensagemTexto(`Falha ao salvar dados do perfil: ${retornoUsuario}`)
                    setCadastroSucesso(false)
                }
            } else {
                setModalMensagemTitulo('Erro')
                setModalMensagemTexto(`Falha no cadastro: ${retornoAutenticacao}`)
                setCadastroSucesso(false)
            }
        } catch (error) {
            setModalMensagemTitulo('Erro')
            setModalMensagemTexto('Erro inesperado ao realizar cadastro.')
            setCadastroSucesso(false)
        } finally {
            setCarregando(false)
            setModalMensagemVisivel(true) // Mostra o modal de feedback no final
        }
    }

    const ocultarModal = async () => {
        setModalMensagemVisivel(false)
        if (cadastroSucesso) {
       
            navegacao(rotaDestino)
        }
    }

    return (
        <div className={estilos.conteiner}>
            <form className={estilos.formulario} onSubmit={handleSubmit(iniciarCadastro)}>
                <div className={estilos.titulo}>
                    <p className={estilos.texto}>Inicie no</p> <p className={estilos.texto3}>Artivismo</p>
                </div>

                <input className={estilos.campo} placeholder='Nome completo' {...register('nome')} />  
                {errors.nome && <p className={estilos.erro}>{errors.nome.message}</p>}

                <input className={estilos.campo} placeholder='Nome de usuário' {...register('nome_de_usuario')} />   
                {errors.nome_de_usuario && <p className={estilos.erro}>{errors.nome_de_usuario.message}</p>}

                <input className={estilos.campo} placeholder='Email' {...register('email')} />    
                {errors.email && <p className={estilos.erro}>{errors.email.message}</p>}

                <input className={estilos.campo} placeholder='Celular' {...register('celular')} /> 
                {errors.celular && <p className={estilos.erro}>{errors.celular.message}</p>}

                <input className={estilos.campo} placeholder='Senha' {...register('senha')} type='password' />
                {errors.senha && <p className={estilos.erro}>{errors.senha.message}</p>}
  
                <button className={estilos.botao} disabled={carregando}>
                    {carregando ? 'Cadastrando...' : 'Cadastrar'}
                </button>

                <div className={estilos.texto2}>
                    <p className={estilos.texto}>Já possui cadastro?</p>
                    <Link className={estilos.link} to={'/login'}>
                        <p className={estilos.link}>Entrar</p>
                    </Link>
                </div>
            </form>

            <ModalMensagem 
                exibir={modalMensagemVisivel}
                ocultar={() => ocultarModal()}
                titulo={modalMensagemTitulo}
                texto={modalMensagemTexto}
            />

            <Area_arte
                exibir={areaArteVisivel}
                continuar={(area) => finalizarCadastroComArea(area)}
            />
        </div>
    )
}