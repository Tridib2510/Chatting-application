import './App.css';
import './index.css'
import './navbar.css'
import './prices.css'
import Navbar from './navbar';
import Example from './Example';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <header className="App-header">
        
        <Example/>
      </header>
    </div>
  );
}

export default App;
