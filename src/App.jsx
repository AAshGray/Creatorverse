import { useEffect } from 'react';
import { BrowserRouter, useRoutes, Link } from 'react-router-dom'
import { CreatorsProvider } from '@/context/CreatorProvider';
import { AddCreator, EditCreator, ShowCreators, ViewCreator } from '@/pages/index.jsx';
import './App.css'

import "@picocss/pico";

function AppRoutes() {
  useEffect(() => {document.title = "Creatorverse";}, []);
  const routes = useRoutes([
    { path: "/", element: <ShowCreators /> },
    { path: "/add", element: <AddCreator /> },
    { path: "/edit/:id", element: <EditCreator /> },
    { path: "/view/:id", element: <ViewCreator /> }
  ]);
  return (
    <>
      <nav className="container">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/add">Add Creator</Link></li>
        </ul>
      </nav>
      <main className="container">
        <h1>Creatorverse</h1>
        {routes}
      </main>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CreatorsProvider>
        <AppRoutes />
      </CreatorsProvider>
    </BrowserRouter>
  )
}