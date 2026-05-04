import { createBrowserRouter } from "react-router";
import Home from './pages/home/Home';
import App from './layouts/App'
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Projects from "./pages/project/Projects";
export const router = createBrowserRouter([
    {
        path:'/',
        element:<App />,
        children:[{
            index:true,
            element:<Home />,
        },
        {
            path:"about",
            element:<About />
        },
        {
            path:"contact",
            element:<Contact />
        },
        {
            path:"projects",
            element:<Projects  />
        },
        
    ]
}])