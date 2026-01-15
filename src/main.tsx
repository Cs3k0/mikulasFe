import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import { Main } from './pages/listChild.tsx';
import { Presents } from './pages/presents.tsx';
import { PresentsToChildren } from './pages/presToChild.tsx';
import { ChildDetails } from './pages/childDetails';

import { DataProvider } from './dataContext';
import App from './App.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: Main
      },
      {
        path: 'presents',
        Component: Presents
      },
      {
        path: 'presToChild',
        Component: PresentsToChildren
      },
      {
        path: 'children/:id',
        Component: ChildDetails
      }
   
    ]
  }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DataProvider>
      <RouterProvider router={router} />
    </DataProvider>
  </StrictMode>,
)
