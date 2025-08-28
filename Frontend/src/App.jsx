import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import { About } from "./pages/About"
import { Home } from "./pages/Home"
import { Contact } from "./pages/Contact"
import { Tools } from "./pages/Tools"
import { Footer } from "./components/Footer"
import Dropshipping from "./pages/services/Dropshipping";
import Branddevelopment from "./pages/services/Branddevelopment";
import WebDevelopment from "./pages/services/WebDevelopment";
import Videocall from "./pages/Videocall"
import USLLC from "./pages/USLLC"
import Watch from "./pages/Watch"
import Cantonchinatravel from "./pages/Cantonchinatravel"
import ScrollToTop from "./components/ScrollToTop"
import  ContactForm1  from "./pages/ContactForm1"


export default function App() {
  return (
 <>
 <BrowserRouter>
 <Navbar/>
 <ScrollToTop/>
 <Routes>
  <Route path="/" element= {<Home/>} />
  <Route path="/about" element= {<About/>} />
  <Route path="/contact" element= {<Contact/>} />
  {/* <Route path="/services" element= {<Services/>} /> */}
  <Route path="/tools" element= {<Tools/>} />
  <Route path="/usllc" element= {<USLLC/>} />
   <Route path="/videocall" element= {<Videocall/>} />
      <Route path="/watch" element= {<Watch/>} />
       <Route path="/cantonchinatravel" element= {<Cantonchinatravel/>} />
              <Route path="/contactform1" element= {<ContactForm1/>} />




   <Route path="/services/dropshipping" element={<Dropshipping/>} />
          <Route path="/services/branddevelopment" element={<Branddevelopment />} />
          <Route path="/services/web-development" element={<WebDevelopment />} />
 </Routes>
 <Footer/>
 </BrowserRouter>
 </>
  )
}
