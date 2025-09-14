"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Menu } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-16 items-center justify-between">
        <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold">Sprick IT</span>
          </Link>
        </motion.div>
        <nav className="hidden md:flex gap-6">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/dienstleistungen">Dienstleistungen</NavLink>
          <NavLink href="/preise">Preise</NavLink>
          <NavLink href="/kontakt">Kontakt</NavLink>
          <NavLink href="/social-media">Social Media</NavLink>
        </nav>
        <div className="hidden md:flex">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button asChild>
              <Link href="/termin">Beratungstermin vereinbaren</Link>
            </Button>
          </motion.div>
        </div>
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon" aria-label="Menu öffnen">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-6 mt-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-bold">Sprick IT</span>
              </div>
              <MobileNavLink href="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </MobileNavLink>
              <MobileNavLink href="/dienstleistungen" onClick={() => setIsMenuOpen(false)}>
                Dienstleistungen
              </MobileNavLink>
              <MobileNavLink href="/preise" onClick={() => setIsMenuOpen(false)}>
                Preise
              </MobileNavLink>
              <MobileNavLink href="/kontakt" onClick={() => setIsMenuOpen(false)}>
                Kontakt
              </MobileNavLink>
              <MobileNavLink href="/social-media" onClick={() => setIsMenuOpen(false)}>
                Social Media
              </MobileNavLink>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-4">
                <Button className="w-full" asChild>
                  <Link href="/termin">Beratungstermin vereinbaren</Link>
                </Button>
              </motion.div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <Link href={href} className="text-sm font-medium hover:text-primary hover:underline underline-offset-4">
        {children}
      </Link>
    </motion.div>
  )
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
      <Link href={href} className="text-lg font-medium hover:text-primary" onClick={onClick}>
        {children}
      </Link>
    </motion.div>
  )
}
