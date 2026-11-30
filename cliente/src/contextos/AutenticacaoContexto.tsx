import { createContext, useEffect, useState, type ReactNode } from 'react'
import { type TipoUsuario } from '../tipos/Usuario'
import { autenticacao, bancoDados } from '../firebase/FirebaseConexao'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, getDocs, query, where } from 'firebase/firestore'

type AutenticacaoContextoTipo = {
  usuario: TipoUsuario | null
  carregando: boolean
}

interface AutenticacaoProviderProps {
  children: ReactNode
}

export const AutenticacaoContexto = createContext<AutenticacaoContextoTipo | undefined>(undefined)

export function AutenticacaoProvider({ children }: AutenticacaoProviderProps) {
  // Estado compartilhado no contexto com os dados do usuário autenticado
  const [usuario, setUsuario] = useState<TipoUsuario | null>(null)
  // Utilizado para que os componentes protegidos esperem a checagem do Firebase
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    // Observa o Firebase em segundo plano verificando se exite um usuário autenticado
    const unsubscribe = onAuthStateChanged(autenticacao, async (usuarioFirebase) => {
      // O "carregamento" fica ativo durante a busca no Firestore
      setCarregando(true)

      try {
        // Se encontrar um usuario no authentication
        if (usuarioFirebase) {
          // Consulta o documento do usuário no Firestore filtrando pelo UID da autenticação
          const colecao = collection(bancoDados, 'usuarios')
          const consulta = query(colecao, where('autenticacao', '==', usuarioFirebase.uid))
          const usuariosAtuais = await getDocs(consulta)

          // Por segurança, verifica se a lista (retorna sempre um vetor) não está vazia
          if (!usuariosAtuais.empty) {
            const usuarioEncontrado = usuariosAtuais.docs[0]
            const dados = usuarioEncontrado.data()
            console.log('dados', dados )
            console.log('dados', dados.nome_de_usuario)

         const usuarioDados: TipoUsuario = {
          codigo: dados.codigo,
          autenticacao: dados.autenticacao,
          nome: dados.nome,
          nome_de_usuario: dados.nome_de_usuario,
          email: dados.email,
          celular: dados.celular,
          senha: dados.senha,
          area_artistica: dados.area_artistica,
          progresso: dados.progresso ?? '0'
         }
         
            setUsuario(usuarioDados)
          } else {
            console.error("Nenhum documento cadastrado no Firestore para a credencial Authentication:", usuarioFirebase.uid)
            setUsuario(null)
          }
        } else {
          setUsuario(null)
        }
      } catch (error) {
        console.error("Erro ao buscar dados do usuário no Firestore:", error)
        setUsuario(null)
      } finally {
        
        setCarregando(false)
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <AutenticacaoContexto.Provider value={{ usuario, carregando }}>
      {children}
    </AutenticacaoContexto.Provider>
  )
}