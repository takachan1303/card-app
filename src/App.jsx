import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './components/theme-provider'
import Home from './components/Home'
import { ProjectPage } from './components/ProjectPage'
import { ProjectsList } from './components/ProjectsList'

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <Router basename="/card-app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsList />} />
          <Route path="/project/:projectName" element={<ProjectPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
