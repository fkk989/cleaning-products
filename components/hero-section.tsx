"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById("products")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6 text-primary">Premium Cleaning Solutions</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Experience the power of professional-grade cleaning products designed for your home and business.
          Eco-friendly, effective, and trusted.
        </p>
        <Button
          onClick={scrollToProducts}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg"
        >
          Explore Our Products
        </Button>
      </motion.div>
    </section>
  )
}
