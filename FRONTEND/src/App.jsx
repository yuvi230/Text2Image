import { BrowserRouter } from 'react-router-dom';
import { Routes,Route} from 'react-router-dom';
import Home from './Pages/Home';
import Result from './Pages/Result';
import BuyCredit from './Pages/BuyCredit';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Login } from './components/Login';
import { useContext } from 'react';
import { ToastContainer} from 'react-toastify';
import { AppContext } from './Context/AppContext';


export default function App() {
  const {showLogin} = useContext(AppContext)
  return (
    <div className='px-4 sm :px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-50 to-orange-50'>
      <ToastContainer position='bottom-right'/>
      <Navbar />
      {showLogin && <Login/>}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/result' element={<Result />} />
        <Route path='/buyCredit' element={<BuyCredit />} />
      </Routes>
      <Footer/>
    </div>
  )
}