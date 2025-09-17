import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  Link,
} from 'react-router-dom';
import Counter from './Counter';
import Page1 from './Page1';

const routeDefinitions = [{
  path:'/',
  element: <>
    <div>
      <Link to="/page-1">Page 1</Link>
      <Link to="/page-2" onMouseEnter={() => import('./Page2')}>Page 2</Link>
      <Link to="/page-3" onMouseEnter={() => import('./Page3')}>Page 3</Link>
    </div>
    <Outlet />
    <p>Footer goes here...</p>
  </>,
  children: [{
    path: '/page-1',
    element: <Page1 />
  }, {
    path: '/page-2',
    async lazy() {
      const page2 = await import('./Page2');
      return { Component: page2.default };
    }  
  }, {
    path: '/page-3',
    async lazy() {
      const page3 = await import('./Page3');
      return { Component: page3.default };
    } 
  }]
}]

const router = createBrowserRouter(routeDefinitions);

function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
