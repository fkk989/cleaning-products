"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No products yet. Create your first product!</div>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-primary">Name</th>
            <th className="text-left py-3 px-4 font-semibold text-primary">Price</th>
            <th className="text-left py-3 px-4 font-semibold text-primary">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <motion.tr
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="border-b border-border hover:bg-muted/50"
            >
              <td className="py-3 px-4">
                <div>
                  <p className="font-medium text-foreground">{product.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{product.description}</p>
                </div>
              </td>
              <td className="py-3 px-4 text-accent font-semibold">${product.price.toFixed(2)}</td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => onEdit(product)}>
                    Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => onDelete(product.id)}>
                    Delete
                  </Button>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
