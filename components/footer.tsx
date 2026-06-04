import Link from "next/link"

export function Footer() {
  return (
    <footer className="flex flex-col md:flex-row items-center justify-between px-6 py-4 bg-card border-t border-border text-sm text-muted-foreground">
      <p>&copy; 2024 Codec Checkout. Todos os direitos reservados.</p>
      
      <div className="flex items-center gap-6 mt-2 md:mt-0">
        <Link href="#" className="hover:text-foreground transition-colors">
          Termos de Uso
        </Link>
        <Link href="#" className="hover:text-foreground transition-colors">
          Privacidade
        </Link>
        <Link href="#" className="hover:text-foreground transition-colors">
          Cookies
        </Link>
      </div>
      
      <p className="mt-2 md:mt-0">
        Suporte: <span className="font-semibold text-foreground">0800 123 4567</span>
      </p>
    </footer>
  )
}
