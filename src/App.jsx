import Saudacao from './components/Saudacao';
import Perfil from './components/Perfil'; 
import Contador from './components/Contador'; 
import Interruptor from './components/Interruptor'; 

function App() {
  return (
    <main>
      <h1>Atividade React</h1>
      <hr />

      <section>
        <h2>Questão 1:</h2>
        <Saudacao />
      </section>
      <hr />

      <section>
        <h2>Questão 2:</h2>
        <Perfil nome="Maria" />
        <Perfil nome="João" />
      </section>
      <hr />

      <section>
        <h2>Questão 3:</h2>
        <Contador />
      </section>
      <hr />

      <section>
        <h2>Questão 4:</h2>
        <Interruptor />
      </section>
    </main>
  );
}

export default App;