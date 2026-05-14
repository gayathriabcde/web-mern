import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import LoginPage from './Pages/LoginPage/LoginPage';
import './index.css';
import PrivateRoute from './Components/PrivateRoute/PrivateRoute';
import { HeaderMegaMenu } from './Components/Navbar/HeaderMegaMenu';
import { ProfilePage } from './Pages/Profile/ProfilePage'
import { URLShortener } from './Pages/URLShortener';
import { URLHistory } from './Pages/URLHistory'; 

function App() {
  return (
    <Router>
        <HeaderMegaMenu/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/login' element={<LoginPage/>} />
            <Route element={<PrivateRoute/>}/>
            <Route path='/profile' element={<ProfilePage/>}/>
            <Route path='/url/shortener' element={<URLShortener/>}/>
            <Route path='/url/list' element={<URLHistory/>}/>
        </Routes>
    </Router>
  )
}

export default App
