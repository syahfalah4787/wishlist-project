'use client'

import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-12 border-t border-[var(--border)] bg-[var(--card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Author Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Heart className="w-4 h-4 text-[var(--destructive)] animate-pulse" />
              <p className="text-sm text-[var(--foreground)] font-medium">
                Bug & Feature Wishlist System
              </p>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Built with Next.js 14, TypeScript, Tailwind CSS & Supabase
            </p>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-[var(--foreground)]">
              © {currentYear} All rights reserved
            </p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">
              Designed & Developed by <span className="text-[var(--primary)] font-medium">Asep Sunandar</span>
            </p>
          </div>


        </div>

        {/* Tech Stack Badges */}
        <div className="mt-8 pt-6 border-t border-[var(--border)]">
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-xs rounded-full">
              Next.js 14
            </span>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded-full">
              TypeScript
            </span>
            <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 text-xs rounded-full">
              Tailwind CSS
            </span>
            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs rounded-full">
              Supabase
            </span>
            <span className="px-3 py-1 bg-white-100 dark:bg-white-900/30 text-white-800 dark:text-white-300 text-xs rounded-full">
              PostgreSQL
            </span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-xs text-[var(--muted-foreground)] max-w-2xl mx-auto">
            This internal tool is designed to help teams track bugs and feature requests efficiently.
            Data is stored securely in Supabase with automatic backups.
          </p>
        </div>
      </div>
    </footer>
  )
}