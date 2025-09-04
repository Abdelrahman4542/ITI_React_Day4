import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import About from './Components/Pages/About';
import Home from './Components/Pages/Home';
import Shop from './Components/Pages/Shop';
import Layout from './Components/Layout/Layout';
import All from './Components/Pages/Shop/All';
import Category from "./Components/Pages/Shop/Category";
import ProductDetails from './Components/Pages/Shop/ProductDetails';
import NotFound from './Components/NotFound/NotFound';

function App() {
  let router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'about',
          element: <About />
        },
        {
          path: 'shop',
          element: <Shop />,
          children: [
            {
              index: true,
              element: <All />   
            },
            {
              path: ':category',
              element: <Category />  
            }
          ]
        },
        {
          path: 'product/:id',
          element: <ProductDetails />
        },
        {
          path: '*',
          element: <NotFound />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
