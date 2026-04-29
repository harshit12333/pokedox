import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createHashRouter } from 'react-router-dom'

import './styles/global.css'

import Layout from './components/Layout.jsx'
import PokedexPage from './pages/PokedexPage.jsx'
import PokemonDetailPage from './pages/PokemonDetailPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import TypesPage from './pages/TypesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// Hash router so it works on GitHub Pages without server-side rewrites.
const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <PokedexPage /> },
      { path: 'pokemon/:name', element: <PokemonDetailPage /> },
      { path: 'types', element: <TypesPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
