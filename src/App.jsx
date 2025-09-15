import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'
import useAppStore from './store/useAppStore'

// Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AptitudeTest from './pages/AptitudeTest'
import CollegeList from './pages/CollegeList'
import CourseList from './pages/CourseList'
import Resources from './pages/Resources'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAppStore()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

// Public Route Component (redirects to dashboard if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAppStore()
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />
}

function App() {
  const { isDarkMode } = useAppStore()

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />

            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Navbar />
                  <main className="flex-1">
                    <Dashboard />
                  </main>
                  <Footer />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/aptitude-test" 
              element={
                <ProtectedRoute>
                  <Navbar />
                  <main className="flex-1">
                    <AptitudeTest />
                  </main>
                  <Footer />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/colleges" 
              element={
                <ProtectedRoute>
                  <Navbar />
                  <main className="flex-1">
                    <CollegeList />
                  </main>
                  <Footer />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/courses" 
              element={
                <ProtectedRoute>
                  <Navbar />
                  <main className="flex-1">
                    <CourseList />
                  </main>
                  <Footer />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/resources" 
              element={
                <ProtectedRoute>
                  <Navbar />
                  <main className="flex-1">
                    <Resources />
                  </main>
                  <Footer />
                </ProtectedRoute>
              } 
            />

            {/* Default redirects */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: isDarkMode ? '#374151' : '#ffffff',
                color: isDarkMode ? '#ffffff' : '#000000',
                border: isDarkMode ? '1px solid #4B5563' : '1px solid #E5E7EB',
              },
              success: {
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#ffffff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#ffffff',
                },
              },
            }}
          />
        </div>
      </Router>
    </div>
  )
}

export default App
