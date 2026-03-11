import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Getproduct from './components/Getproduct';
import Addproducts from './components/Addproducts';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Notfound from './components/Notfound';
function App() {
  return (
    <Router>
      <div className="App">
      <header className="App-header">
        <h1>WELCOME TO SOKOGARDEN</h1>
      </header>
      {/* Below are our different routes together with the rendered components*/}
      <Routes>
        <Route path="/" element={<Getproduct/>} />
        <Route path="/" element={<Addproducts/>} />
        <Route path="/" element={<Signin/>} />
        <Route path="/" element={<Signup/>} />
        <Route path="*" element={<Notfound/>} />
      </Routes>
      </div>
    </Router>
  );
}

export default App;
