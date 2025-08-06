// import logo from './logo.svg';
import './App.css';
// import Navbar from './Basics.js/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Movies from './Basics.js/Movies';
import Footer from './Basics.js/Footer';
import Navbar from './Basics.js/Navbar';
import Cars from './Basics.js/Cars';
import Routing from './Basics.js/Routing';


function App() {
  return (
    <div className="App">
      <Navbar/>
      <Routing/>
      <Footer/>
    </div>
  );
}

export default App;
