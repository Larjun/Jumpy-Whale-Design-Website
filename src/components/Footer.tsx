export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} Jumpy Whale Design. All liveries designed by Arjun.{' '}
      <a href="https://www.jumpywhale.com" className="text-brand-turquoise hover:underline">
        jumpywhale.com
      </a>
    </footer>
  )
}
