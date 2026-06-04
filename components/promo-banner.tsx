"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, MessageCircle } from "lucide-react"

export function PromoBanner() {
  return (
    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <CardContent className="flex flex-col md:flex-row items-center justify-between p-6 gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary">
            <Bell className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Não perca nossas promoções semanais!</h3>
            <p className="text-sm text-muted-foreground">Ofertas exclusivas e novidades toda semana para você.</p>
          </div>
        </div>
        
        <Button variant="outline" className="gap-2 bg-card hover:bg-secondary">
          <MessageCircle className="h-4 w-4" />
          Quero receber por WhatsApp
        </Button>
      </CardContent>
    </Card>
  )
}
