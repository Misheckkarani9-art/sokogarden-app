import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Getproduct from './components/Getproduct';
import Addproducts from './components/Addproducts';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Notfound from './components/Notfound';
import "bootstrap/dist/css/bootstrap.min.css"
import Makepayment from './components/Makepayment';
function App() {
  return (
    <Router>
      <div className="App">
      <header className="App-header">
        <h1 className="text-danger">WELCOME TO SOKOGARDEN</h1>
      </header>
        <nav>

          <Link to="/"  className='btn btn-primary btn-sm m-1'> Home</Link>

          <Link to="/addproducts" className='btn btn-success btn-sm m-1' >Add products</Link>

          <Link to="/signin" className='btn btn-danger btn-sm m-1' >Signin</Link>

          <Link to="/signup" className='btn btn-info btn-sm m-1' >Signup</Link>

        </nav>


      
      {/* Below are our different routes together with the rendered components*/}
      <Routes>
        <Route path="/" element={<Getproduct/>} />
        <Route path="/addproducts" element={<Addproducts/>} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/makepayment" element={<Makepayment/>}/>
        <Route path="*" element={<Notfound/>} />
      </Routes>
      </div>
    </Router>
  );
}

export default App;
