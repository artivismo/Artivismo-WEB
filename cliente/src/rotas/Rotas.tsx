import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Inicio } from '../paginas/Inicio'
import { Login } from '../paginas/Entrar'
import { Cadastro } from '../paginas/Cadastro'
import { Perfil } from '../paginas/Perfil'
import { InicialDD } from '../paginas/DesenhoDig/InicialDD'
import { InicialP } from '../paginas/Pintura/InicialP'
import { InicialF } from '../paginas/Foto/InicialF'
import { InicialC } from '../paginas/Colagem/InicialC'
import { InicialE } from '../paginas/Escultura/InicialE'
import { EditarPerfil } from '../paginas/EditarPerfil'
import { Sobre } from '../paginas/Sobre'
import { Principal } from '../componentes/layout/Principal'
import { Forum } from '../paginas/Forum'
import { CertificadoDD } from '../paginas/DesenhoDig/CertificadoDD'
import { CertificadoE } from '../paginas/Escultura/CertificadoE'
import { CertificadoF } from '../paginas/Foto/CertificadoF'
import { CertificadoP } from '../paginas/Pintura/CertificadoP'
import { CertificadoC } from '../paginas/Colagem/CertificadoC'
import { RotaProtegida } from './RotaProtegida'


export function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path='/' element={ <Inicio/> } />
                <Route path='cadastro' element={<Cadastro/>}/>
                <Route path='login' element={<Login/>}/>

                <Route path='principal' element={<RotaProtegida><Principal/></RotaProtegida>}>

                    <Route path='inicialDD' element={<InicialDD/>}/>
                    <Route path='certificadoDD' element={ <CertificadoDD/>}/>
                    <Route path='certificadoE' element={ <CertificadoE/>}/>
                    <Route path='certificadoC' element={ <CertificadoC/>}/>
                    <Route path='certificadoF' element={ <CertificadoF/>}/>
                    <Route path='certificadoP' element={ <CertificadoP/>}/>
                    <Route path='inicialP'element={<InicialP/>}/>
                    <Route path='inicialF'element={<InicialF/>}/>
                    <Route path='inicialC'element={<InicialC/>}/>
                    <Route path='inicialE'element={<InicialE/>}/>
                    <Route path='perfil' element={<Perfil/>}/>
                    <Route path='editar' element={<EditarPerfil/>}/>
                    <Route path='forum' element={<Forum/>}/>
                    <Route path='sobre' element={<Sobre/>}/>             
                </Route>
                
            </Routes>
        </BrowserRouter>
    )
}