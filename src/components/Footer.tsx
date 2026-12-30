import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} Jumpy Whale Design. All liveries designed by Arjun.{' '}
      <Link to="/privacy">Privacy</Link>
    </footer>
  )
}
