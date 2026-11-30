import estilos from './Forum.module.css'
import { BsPencilSquare } from "react-icons/bs";
import { IoMdSend } from "react-icons/io";
import { TbBlocks } from "react-icons/tb";
import { FaPencilRuler } from "react-icons/fa";
import { FaPaintBrush } from "react-icons/fa";
import { FaCamera } from "react-icons/fa";
import { FaScissors } from "react-icons/fa6";
import { BsTools } from "react-icons/bs";
import { useState, useEffect, useRef, useContext} from 'react';
import { io, Socket } from "socket.io-client";
import { Balaomsg } from '../componentes/BalaoMsg';
import { AutenticacaoContexto } from "../contextos/AutenticacaoContexto";


interface MensagemChat {
  //id e createdAt são criados pelo servidor ao salvar a mensagem no Firebase
  id?: string;
  sala: string;
  texto: string;
  nome_de_usuario: string;
  createdAt?: string;
}

//formato do histórico enviado pelo servidor: a sala e a lista de mensagens salvas nela
interface HistoricoSala {
  sala: string;
  mensagens: MensagemChat[];
}

const SALA_PADRAO = 'Chat Geral'
//relaciona cada sala à área de arte que tem permissão de escrever nela (o Chat Geral é livre para todos)
const AREA_DA_SALA: Record<string, string> = {
  'Chat de Desenho': 'Desenho',
  'Chat de Desenho Digital': 'Desenho Digital',
  'Chat de Pintura': 'Pintura',
  'Chat de Fotografia': 'Fotografia',
  'Chat de Colagem': 'Colagem',
  'Chat de Escultura': 'Escultura',
}

export function Forum(){

  const contexto = useContext(AutenticacaoContexto)
  const usuario = contexto?.usuario
  console.log('Usuário no Forum:', usuario)
  console.log('Nome no Forum:', usuario?.nome_de_usuario)

  //guarda o chat atual iniciando pelo chat geral
    const [chatAtual, setChatAtual] = useState(SALA_PADRAO)
  //Guarda as mensagens de cada sala ONDE a chave é o nome da sala e seta um array  da lista de mensagens
    const [mensagensPorSala, setMensagensPorSala] = useState<Record<string, MensagemChat[]>>({})
  //Guarda o valor do texto da mensagen
    const [textoInput, setTextoInput] = useState('')
  //Define a conexão do socket como null inicialmente e faz com que ele possua valor fixo
    const socketRef = useRef<Socket | null>(null)

    useEffect(() => {
      //Cria conexão com o servidor na porta 3000 através do io e cria variável para 
      // armazenar a conexão do socket
        const socket = io('http://localhost:3000') 
      //redefine a conexão do socket para server rodando
        socketRef.current = socket

      //Ouve no servidor o evento historico, que traz as mensagens já salvas no Firebase de uma sala
        socket.on('historico', ({ sala, mensagens }: HistoricoSala) => {
          //substitui (em vez de somar) as mensagens daquela sala, assim ao voltar para uma sala elas não duplicam
            setMensagensPorSala((prev) => ({
                ...prev,
                [sala]: mensagens,
            }))
        })

      //Ouve no servidor o evento mensagem redefinindo mensagem chat como msg
        socket.on('Mensagem', (msg: MensagemChat) => {
          console.log('Mensagem recebida:', msg)
          console.log('Nome recebido:', msg.nome_de_usuario)
          //Atualiza o estado das mensagens por sala, adicionando a nova mensagem à sala correspondente de acordo com o conteúdo prévio
            setMensagensPorSala((prev) => ({
          //Salva as informações prévias
                ...prev,
            //seleciona a mensagem e sua sala e a direciona de acordo com o conteúdo prévio a seu Array de mensagens caso ele não exista cria um novo e começa a preenche-lo com mensagem
                [msg.sala]: [...(prev[msg.sala] ?? []), msg],
            }))
        })
        //função para limpar a conexão socket desconectando o usuário do servidor quando ele sai da página
        return () => {
            socket.disconnect()
        }
    }, [])

  
    useEffect(() => {
      //Pega o valor atual de Socket e emite ao servidor a mudança de sala enviando o atual nome da sala ao servidor
      //o servidor responde com o evento historico contendo as mensagens salvas dessa sala
        socketRef.current?.emit('entrarSala', chatAtual)
        //usa como parâmetro de comparação o chat atual sempre que ele mudar o servidor receberá essa mensagem
    }, [chatAtual])

    //Função para enviar mensagem ao servidor utilizando como paramentro o react form event para impedir o reload da página e o texto do input para enviar a mensagem
    const enviarMensagem = (e: React.FormEvent) => {
      //impede o reload da página

      console.log('Nome enviado:', usuario?.nome_de_usuario)
              if (!podeEscrever) return
        e.preventDefault()
      // se o texto do input estiver vazio não envia mensagem
        if (!textoInput.trim()) return
      //Emite ao servidor a mensagem com o nome da sala e o texto do input
        socketRef.current?.emit('Mensagem',
          { sala: chatAtual, 
          texto: textoInput, nome_de_usuario: 
          usuario?.nome_de_usuario ?? 'Usuário'})
      //limpa o inputo do texto
        setTextoInput('')
    }

    const Todos = () => setChatAtual('Chat Geral')
    const Desenho = () => setChatAtual('Chat de Desenho')
    const DesenhoDigital = () => setChatAtual('Chat de Desenho Digital')
    const Pintura = () => setChatAtual('Chat de Pintura')
    const Fotografia = () => setChatAtual('Chat de Fotografia')
    const Colagem = () => setChatAtual('Chat de Colagem')
    const Escultura = () => setChatAtual('Chat de Escultura')



    //Pega as mensagens da sala atual, se não houver mensagens retorna um array vazio
    const mensagensDaSalaAtual = mensagensPorSala[chatAtual] ?? []
    const areaDaSala = AREA_DA_SALA[chatAtual]
    const podeEscrever = chatAtual === SALA_PADRAO || usuario?.area_artistica === areaDaSala


    return (
    <div className={estilos.conteiner}>
      <div className={estilos.filtro}>
        <div className={estilos.item}>
          <TbBlocks size={40} className={estilos.icone} onClick={Todos}
            style={{color: chatAtual == 'Chat Geral' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}
          />
          <p className={estilos.texto} style={{color: chatAtual == 'Chat Geral' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Todos</p>
        </div>
        <div className={estilos.item} onClick={Desenho}>
          <FaPencilRuler size={40} className={estilos.icone} style={{color: chatAtual == 'Chat de Desenho' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
          <p className={estilos.texto} style={{color: chatAtual == 'Chat de Desenho' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Desenho Tradicional</p>
        </div>
        <div className={estilos.item} onClick={DesenhoDigital}>
          <BsPencilSquare  size={40} className={estilos.icone} style={{color: chatAtual == 'Chat de Desenho Digital' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
          <p className={estilos.texto} style={{color: chatAtual == 'Chat de Desenho Digital' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Desenho Digital</p>
        </div>
        <div className={estilos.item} onClick={Pintura}>
            <FaPaintBrush size={40} className={estilos.icone} style={{color: chatAtual == 'Chat de Pintura' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
            <p className={estilos.texto} style={{color: chatAtual == 'Chat de Pintura' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Pintura</p>
        </div>
        <div className={estilos.item} onClick={Fotografia}>
          <FaCamera size={40} className={estilos.icone} style={{color: chatAtual == 'Chat de Fotografia' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
          <p className={estilos.texto} style={{color: chatAtual == 'Chat de Fotografia' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Fotografia</p>
        </div>
        <div className={estilos.item} onClick={Colagem}>
          <FaScissors size={40} className={estilos.icone}style={{color: chatAtual == 'Chat de Colagem' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
          <p className={estilos.texto} style={{color: chatAtual == 'Chat de Colagem' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Colagem</p>
        </div>
        <div className={estilos.item} onClick={Escultura}>
          <BsTools size={40} className={estilos.icone} style={{color: chatAtual == 'Chat de Escultura' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}/>
          <p className={estilos.texto} style={{color: chatAtual == 'Chat de Escultura' ? 'var(--cor-primaria-base)' : 'var(--cor-tercearia-clara)'}}>Escultura</p>
        </div>
      </div>

      <div className={estilos.posts}>
            {mensagensDaSalaAtual.map((m, i) => {
                return (
                 <Balaomsg
                    key={m.id ?? i}
                    nome_de_usuario={m.nome_de_usuario}
                    texto={m.texto} />)})}  
      </div>

        <form className={estilos.comentario} onSubmit={enviarMensagem}>
          <input
            placeholder={podeEscrever ? 'Escrever comentário' : `Apenas membros de ${areaDaSala} podem comentar`}
            className={estilos.campo}
            value={textoInput}
            onChange={(e) => setTextoInput(e.target.value)}
            disabled={!podeEscrever}
          />
          <button className={estilos.botao} type="submit" disabled={!podeEscrever}>
              <IoMdSend size={16}/>
          </button>
        </form>
    </div>
    )
}