"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

interface ActionCardProps {
  href: string
  icon: ReactNode
  iconBgColor: string
  title: string
  description: string
}

export function ActionCard({ href, icon, iconBgColor, title, description }: ActionCardProps) {
  return (
    <Link href={href}>
      <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border border-border">
        <CardContent className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <div className={`flex items-center justify-center w-12 h-12 rounded-full ${iconBgColor}`}>
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </CardContent>
      </Card>
    </Link>
  )
}
