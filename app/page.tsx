import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ActionCard } from "@/components/action-card"
import { PromoBanner } from "@/components/promo-banner"
import { CheckCircle, Lock, Shield, ShoppingBag, User, UserPlus } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 px-6 py-8 lg:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Lado Esquerdo - Hero */}
            <div className="space-y-6">
              <div className="relative">
                <div className="relative w-full aspect-[4/3] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-[#1a5f2a]">
                  <Image
                    src="/grocery-bag.png"
                    alt="Sacola de compras com produtos frescos"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-primary-foreground text-2xl font-bold">Boas-vindas</p>
                    <p className="text-primary-foreground/90 text-sm mt-1">
                      Conheça o que preparamos para tornar seu atendimento especial
                    </p>
                  </div>
                </div>
                
                {/* Badge de verificação */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary shadow-lg">
                    <CheckCircle className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                  Bem-vindo à sua compra inteligente.
                </h1>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Agilize seu dia com o autoatendimento da Codec Checkout.
                  <br />
                  Simples, rápido e seguro.
                </p>
              </div>
            </div>
            
            {/* Lado Direito - Actions */}
            <div className="space-y-4">
              <ActionCard
                href="/login"
                icon={<User className="h-6 w-6 text-primary-foreground" />}
                iconBgColor="bg-primary"
                title="Login"
                description="Acesse com sua conta"
              />
              
              <ActionCard
                href="/cadastro"
                icon={<UserPlus className="h-6 w-6 text-primary" />}
                iconBgColor="bg-secondary"
                title="Cadastro"
                description="Crie sua conta agora"
              />
              
              <ActionCard
                href="/convidado"
                icon={<ShoppingBag className="h-6 w-6 text-primary" />}
                iconBgColor="bg-secondary"
                title="Continuar como Convidado"
                description="Compra rápida sem login"
              />
              
              {/* Selos de Segurança */}
              <div className="flex items-center justify-center gap-8 pt-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm">Compra Segura</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm">Privacidade Protegida</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Banner de Promoções */}
          <div className="mt-12">
            <PromoBanner />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
