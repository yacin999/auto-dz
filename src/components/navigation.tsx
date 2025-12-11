"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)


  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-sm font-bold">
              AD
            </div>
            Auto-DZ
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="text-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Desktop CTA - Replaced Get Started with Login, Language, and Dark Mode buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Icon */}
            <button
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Change language"
              title="Change language"
            >
              <Globe size={20} className="text-foreground" />
            </button>

            {/* Dark Mode Toggle */}
            <ModeToggle />

            {/* Login Button */}
            <Link
              href="/sign-in"
              className="px-6 py-2 rounded-full border border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/features" className="block px-4 py-2 text-foreground hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="block px-4 py-2 text-foreground hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="/about" className="block px-4 py-2 text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-foreground hover:text-primary transition-colors">
              Contact
            </Link>

            {/* Mobile CTA - Added mobile buttons for Login, Language, and Dark Mode */}
            <div className="flex items-center gap-2 px-4 py-2">
              <button className="p-2 rounded-lg hover:bg-muted transition-colors" aria-label="Change language">
                <Globe size={20} className="text-foreground" />
              </button>

              <ModeToggle />

              <Link
                href="/sign-in"
                className="flex-1 px-4 py-2 rounded-full border border-primary text-primary font-medium text-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
