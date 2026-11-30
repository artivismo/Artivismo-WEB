import express, { Application } from 'express';
import http from 'http';
import { Server, Socket } from 'socket.io';
import { db, FieldValue } from './firebase';

interface MensagemChat {
    sala: string;
    texto: string;
    nome_de_usuario?: string;
}

class App {
    //Rotas http tradicionais
    private app: Application;
    //Server simples que escuta de fato a porta
    private server: http.Server;
    //server melhorado com o socket.io
    private io: Server;

    constructor() {
        //cria o express para que seja utilizado futuramente
        this.app = express();
        //cria o server http e utiliza o express para manejar o servidor 
        this.server = http.createServer(this.app);
        //insere conexão websocket ao servidor http já existente
        this.io = new Server(this.server, {
            cors: {
                //vinculação de quem é o nosso cliente
                origin: 'http://localhost:5173'
            }
        });

        //registram
        this.setupRoutes();
        this.listenSocket();
    }
    //adiciona esse dominio a uma lista já existente de pares e pode ou não ser acionada
    private setupRoutes() {
        this.app.get('/', (req, res) => {
            res.send('Servidor de chat rodando');
        });
    }
    
    //busca as últimas 50 mensagens da sala no Firebase e envia somente para quem pediu
    private async enviarHistorico(socket: Socket, sala: string) {
        try {
            const snap = await db
                .collection('rooms').doc(sala)
                .collection('messages')
                .orderBy('createdAt', 'desc')
                .limit(50)
                .get();

            //inverte a lista para as mensagens mais antigas ficarem em cima
            const mensagens = snap.docs
                .map((d) => {
                    const data = d.data();
                    return {
                        id: d.id,
                        sala,
                        nome_de_usuario: data.nome_de_usuario ?? data.usuario ?? 'Usuário',
                        texto: data.texto,
                        createdAt: data.createdAt?.toDate().toISOString(),
                    };
                })
                .reverse();

            //envia a sala junto para o cliente saber de qual sala é esse histórico
            socket.emit('historico', { sala, mensagens });
        } catch (err) {
            console.error('Erro ao carregar histórico:', err);
        }
    }

    //
    private listenSocket() {
        //Define que uma conexão efetiva deve ser realizada quando isso ocorrer aparecera um id ao usuário e e vai aparecer no console servidor 
        this.io.on('connection', (socket: Socket) => {
            // toda conexão começa no Chat Geral
            socket.join('Chat Geral');
            //guarda a informação de que a sala de inicio é a sala geral
            socket.data.salaAtual = 'Chat Geral';
            //o histórico do Chat Geral é enviado quando o cliente emite entrarSala ao abrir a página

            socket.on('entrarSala', async (sala: string) => {
                //ignora valores inválidos (o nome da sala é usado como id no Firebase, então não pode ter "/")
                if (typeof sala !== 'string' || !sala || sala.includes('/')) return;

                const salaAnterior = socket.data.salaAtual;
                if (salaAnterior) {
                    socket.leave(salaAnterior);
                }
                socket.join(sala);
                socket.data.salaAtual = sala;
                console.log(`${socket.id} entrou na sala "${sala}"`);

                //envia as mensagens salvas dessa sala só para quem entrou
                await this.enviarHistorico(socket, sala);
            });

            socket.on('Mensagem', async (msg: MensagemChat) => {
                //validação básica: precisa de sala e texto, e o texto tem limite de tamanho
                if (!msg?.sala || typeof msg.sala !== 'string' || msg.sala.includes('/')) return;
                if (!msg?.texto || msg.texto.length > 1000) return;

                const nome = msg.nome_de_usuario ?? 'Usuário';

                try {
                    //salva a mensagem no Firebase em rooms/{sala}/messages
                    const ref = await db
                        .collection('rooms').doc(msg.sala)
                        .collection('messages')
                        .add({
                            nome_de_usuario: nome,
                            texto: msg.texto,
                            createdAt: FieldValue.serverTimestamp(),
                        });

                    // envia só pra quem está na mesma sala da mensagem
                    this.io.to(msg.sala).emit('Mensagem', {
                        id: ref.id,
                        sala: msg.sala,
                        texto: msg.texto,
                        nome_de_usuario: nome,
                        createdAt: new Date().toISOString(),
                    });
                } catch (err) {
                    console.error('Erro ao salvar mensagem:', err);
                }
            });

            socket.on('disconnect', () => {
                console.log('Usuário desconectado:', socket.id);
            });
        });
    }

    public listen(port: number) {
        this.server.listen(port, () => console.log(`Server rodando na porta ${port}`));
    }
}

const app = new App();
app.listen(3000);