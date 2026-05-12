import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import SideBar from './SideBar';

function App() {
  return (
    <>

      <div className="space z-10 ">
        <div className="nebula-top"></div>
        <div className="stars-layer"></div>
        
        <SideBar />
        <main className="transition-all duration-300 ml-0 sm:ml-10 md:ml-20 lg:ml-32"
        >
            <Outlet />
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;