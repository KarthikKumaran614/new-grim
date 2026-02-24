import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CustomCursor from './CustomCursor'

export default function Layout({ children }) {
  const location = useLocation()
  const isConfigurator = location.pathname === '/configurator'
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen bg-grim-darker">
      <CustomCursor />
      <Navbar />
      <main className={`${isHome ? '' : 'pt-20'} ${isConfigurator ? 'h-[calc(100vh-80px)]' : ''}`}>
        {children}
      </main>
      {!isConfigurator && <Footer />}
    </div>
  )
}
