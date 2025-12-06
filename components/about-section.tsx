"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  const values = [
    { title: "Quality", description: "Premium ingredients for superior cleaning power" },
    { title: "Eco-Friendly", description: "Sustainable formulas that protect our planet" },
    { title: "Reliability", description: "Trusted by thousands of families and businesses" },
  ]

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-primary mb-6">About PureClean</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Since 2010, PureClean has been delivering professional-grade cleaning solutions to homes and businesses
            worldwide. Our commitment to quality and sustainability drives everything we do.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <h3 className="text-xl font-semibold text-primary mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
