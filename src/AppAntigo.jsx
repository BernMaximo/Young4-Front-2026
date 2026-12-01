import './App.css'
import { Header } from './components/Header';
import { CardUsuario } from './components/CardUsuario';
import { Footer } from './components/Footer';
import { Contador } from './components/Contador';
import { Formulario } from './components/Formulario';
import { ListaTarefas } from './components/ListaTarefas';

export function App() {
  return (
    <div>
      <Header />
                  
      <h2>Lista de Usuários</h2>
      <CardUsuario nome="Lucas Silva" cargo="Desenvolvedor Back-End" ativo={true} />
      <CardUsuario nome="Mariana Costa" cargo="Designer UI/UX" ativo={false} />

      <Footer ano="2026" />
      
      <br />
      <Contador />
      <br /> 

      <Formulario />

      <ListaTarefas />

    </div>
  );
}

export default App

	//  npm create vite@latest gerenciador-frontend -- --template react
	//  cd gerenciador-frontend
	//  npm install
	//  npm run dev