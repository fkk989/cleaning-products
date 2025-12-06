"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { UploadDropzone } from "@/lib/uploadthing"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

interface ProductFormProps {
  product: Product | null
  onSubmit: (data: Omit<Product, "id">) => void
  onCancel: () => void
  token: string
}

export function ProductForm({ product, onSubmit, onCancel, token }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  })

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        image: product.image,
      })
    }
  }, [product])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.image) {
      alert("Please upload an image")
      return
    }
    onSubmit({
      name: formData.name,
      description: formData.description,
      price: Number.parseFloat(formData.price),
      image: formData.image,
    })
    setFormData({ name: "", description: "", price: "", image: "" })
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">{product ? "Edit Product" : "Add New Product"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Product Name</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Glass Cleaner"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Product description"
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                rows={3}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Price</label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="19.99"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Product Image</label>

              {formData.image ? (
                <div className="flex flex-col gap-3">
                  <img
                    src={formData.image}
                    alt="Logo"
                    className="w-[300px] h-[200px] rounded-lg border bg-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, image: "" })}
                    className="text-sm text-red-600 underline"
                  >
                    Remove image
                  </button>
                </div>
              ) : (<UploadDropzone
                endpoint="imageUploader"

                onClientUploadComplete={(res) => {
                  const url = res[0].ufsUrl
                  setFormData({ ...formData, image: url })
                }}
                onUploadError={() => { }}
              />)}
            </div>
            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                {product ? "Update" : "Create"}
              </Button>
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
