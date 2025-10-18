import Link from 'next/link'
import ReduxProvider from './redux/ReduxProvider'

export const metadata = {
  title: 'Caffeinated' || 'Cafeteria',
  description: 'Coffee, desserts and hearty bites made with love',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, boxSizing: 'border-box' }}>
        <ReduxProvider>
        <nav style={{
          backgroundColor: '#634741ff',
          marginTop: "0px",
          padding: '15px 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ fontWeight: 'bold', fontSize: '28px', color: 'white' }}>
            Caffeinated
          </div>
          <div style={{ display: 'flex', gap: '28px' }}>
            <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
            <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
            <Link href="/menu" style={{ color: 'white', textDecoration: 'none' }}>Menu</Link>
            <Link href="/cart" style={{ color: 'white', textDecoration: 'none' }}>Cart</Link>
            <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</Link>
            <Link href="/feedback" style={{ color: 'white', textDecoration: 'none' }}>Feedback</Link>
          </div>
        </nav>

          {/* Page content */}
          <main>{children}</main>

          {/* Footer */}
          <footer style={{
            backgroundColor: '#333',
            color: '#ccc',
            textAlign: 'center',
            padding: '20px',
            marginTop: '40px'
          }}>
            © {new Date().getFullYear()} Caffeinated. All rights reserved.
          </footer>
        </ReduxProvider>
      </body>
    </html>
  )
}
