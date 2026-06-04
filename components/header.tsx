"use client"

import { HelpCircle, LogOut, ShoppingCart } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-card border-b border-border">
      <Link href="/" className="flex items-center gap-2">
        <ShoppingCart className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold text-foreground">Codec Checkout</span>
      </Link>
      
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <HelpCircle className="h-5 w-5" />
          <span className="text-sm">Ajuda</span>
        </button>
        
        <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-sm">Sair</span>
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
