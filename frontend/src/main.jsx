import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import './index.css'
import App from './App.jsx'
import Navbar from "../../Navbar.jsx"
import Footer from '../../Footer.jsx'
import NotFound from './landing_page/Notfound.jsx'
import HomePage from './landing_page/home/HomePage.jsx'
import Signup from   "./landing_page/signup/Signup.jsx"
import Pricings from "./landing_page/pricing/Pricing.jsx"
import SupportPage from './landing_page/support/SupportPage.jsx'
import ProductPage from './landing_page/Products/ProductsPage.jsx'
import About from './landing_page/about/About.jsx'
createRoot(document.getElementById('root')).render(
 <BrowserRouter>
 <Navbar></Navbar>
 <Routes>
  <Route path='/' element={<HomePage/>}></Route>
  <Route path='/signup' element={<Signup/>}></Route>
  <Route path='/about' element={<About/>}></Route>
  <Route path='/supportpage' element={<SupportPage/>}></Route>
  <Route path='/pricing' element={<Pricings/>}></Route>
  <Route path='/products' element={<ProductPage/>}/>
  <Route path='/*' element={<NotFound/>}/>

 </Routes>
 <Footer></Footer>
 </BrowserRouter>
)
