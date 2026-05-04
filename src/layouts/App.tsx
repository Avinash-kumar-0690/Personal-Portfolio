import {Outlet} from 'react-router-dom';
import Footer from './Footer'
import SideBar from './SideBar';

function App() {
  
  return (
    <>
    <div className="space z-10">
      <div className="nebula-top"></div>
      <div className="stars-layer"></div>
     <SideBar />
     <main className="ml-35">
     <Outlet />
     </main>
    </div>
     <Footer />
    </>
  )
}

export default App
