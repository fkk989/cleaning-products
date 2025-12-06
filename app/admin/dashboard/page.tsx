"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ProductForm } from "@/components/product-form"
import { ProductTable } from "@/components/product-table"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [token, setToken] = useState("")

  useEffect(() => {
    const storedToken = localStorage.getItem("admin_token")
    if (!storedToken) {
      router.push("/admin/login")
      return
    }
    setToken(storedToken)
    fetchProducts(storedToken)
  }, [router])

  const fetchProducts = async (authToken: string) => {
    try {
      const res = await fetch("/api/products")
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
      }
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    router.push("/admin/login")
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure?")) return

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (res.ok) {
        setProducts(products.filter((p) => p.id !== id))
      }
    } catch (error) {
      console.error("Failed to delete product:", error)
    }
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleAddProduct = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleFormSubmit = async (formData: Omit<Product, "id">) => {
    try {
      if (editingProduct) {
        const res = await fetch(`/api/products/${editingProduct.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        })

        if (res.ok) {
          const updated = await res.json()
          setProducts(products.map((p) => (p.id === updated.id ? updated : p)))
        }
      } else {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        })

        if (res.ok) {
          const newProduct = await res.json()
          setProducts([newProduct, ...products])
        }
      }

      setShowForm(false)
      setEditingProduct(null)
    } catch (error) {
      console.error("Failed to save product:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <h1 className="text-4xl font-bold text-primary">Admin Dashboard</h1>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {showForm && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <ProductForm
                product={editingProduct}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setShowForm(false)
                  setEditingProduct(null)
                }}
                token={token}
              />
            </motion.div>
          )}

          <div className={showForm ? "lg:col-span-2" : "lg:col-span-3"}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                  <CardTitle>Products ({products.length})</CardTitle>
                  {!showForm && (
                    <Button onClick={handleAddProduct} className="bg-accent hover:bg-accent/90">
                      Add Product
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <ProductTable products={products} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
