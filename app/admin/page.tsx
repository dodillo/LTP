"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useMemo, useState } from "react"
import { FlowerLoader } from "@/components/flower-loader"

type Status = "idle" | "loading" | "error" | "success"

type ProductRow = {
  id?: string
  slug?: string
  name: string
  description?: string | null
  price: number
  currency?: string
  category?: string | null
  tags?: string[]
  main_image_url?: string | null
  gallery_urls?: string[]
  delivery_window?: string | null
  featured?: boolean
  status?: string
}

type CollectionRow = {
  id?: string
  slug: string
  name: string
  description?: string | null
  price_from?: number | null
  banner_image_url?: string | null
  highlights?: string[]
  featured?: boolean
  tags?: string[]
}

type OrderRow = {
  id?: string
  customer_name?: string | null
  phone?: string | null
  city?: string | null
  address_notes?: string | null
  delivery_window?: string | null
  subtotal?: number | null
  total?: number | null
  currency?: string | null
  status?: string | null
  items?: unknown
  created_at?: string
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"products" | "collections" | "orders">("products")

  const [products, setProducts] = useState<ProductRow[]>([])
  const [collections, setCollections] = useState<CollectionRow[]>([])
  const [orders, setOrders] = useState<OrderRow[]>([])

  const [prodForm, setProdForm] = useState<ProductRow>({ name: "", price: 0, slug: "", currency: "MAD", status: "active" })
  const [collForm, setCollForm] = useState<CollectionRow>({ name: "", slug: "", price_from: null, featured: false })
  const [orderForm, setOrderForm] = useState<OrderRow>({ status: "pending", currency: "MAD" })
  const [showProdAdvanced, setShowProdAdvanced] = useState(false)
  const [showCollAdvanced, setShowCollAdvanced] = useState(false)
  const [showOrderAdvanced, setShowOrderAdvanced] = useState(false)

  useEffect(() => {
    verify()
  }, [])

  useEffect(() => {
    if (!authed) return
    if (activeTab === "products") loadProducts()
    if (activeTab === "collections") loadCollections()
    if (activeTab === "orders") loadOrders()
  }, [activeTab, authed])

  const resetAlerts = () => {
    setMessage(null)
    setError(null)
  }

  async function verify() {
    const res = await fetch("/api/admin/me")
    setAuthed(res.ok)
    if (res.ok) {
      loadProducts()
      loadCollections()
      loadOrders()
    }
  }

  async function login() {
    resetAlerts()
    setStatus("loading")
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    if (!res.ok) {
      setStatus("error")
      setError("Mot de passe incorrect ou ADMIN_TOKEN absent")
      return
    }
    setAuthed(true)
    setPassword("")
    setStatus("success")
    setMessage("Connecte")
    loadProducts()
    loadCollections()
    loadOrders()
  }

  async function loadProducts() {
    const res = await fetch("/api/admin/products")
    if (!res.ok) return setError("Impossible de charger les produits")
    setProducts((await res.json()) as ProductRow[])
  }

  async function loadCollections() {
    const res = await fetch("/api/admin/collections")
    if (!res.ok) return setError("Impossible de charger les collections")
    setCollections((await res.json()) as CollectionRow[])
  }

  async function loadOrders() {
    const res = await fetch("/api/admin/orders")
    if (!res.ok) return setError("Impossible de charger les commandes")
    setOrders((await res.json()) as OrderRow[])
  }

  async function saveProduct() {
    if (!prodForm.name) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...prodForm, tags: prodForm.tags ?? [], gallery_urls: prodForm.gallery_urls ?? [] }),
    })
    if (!res.ok) {
      setStatus("error")
      const body = await res.json().catch(() => null)
      setError(body?.error ?? "Echec sauvegarde produit")
      return
    }
    setStatus("success")
    setMessage("Produit sauvegarde")
    loadProducts()
  }

  async function deleteProduct(id?: string) {
    if (!id) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!res.ok) {
      setStatus("error")
      setError("Echec suppression produit")
      return
    }
    setStatus("success")
    setMessage("Produit supprime")
    setProdForm({ name: "", price: 0, slug: "", currency: "MAD", status: "active" })
    loadProducts()
  }

  async function saveCollection() {
    if (!collForm.name) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch("/api/admin/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...collForm, highlights: collForm.highlights ?? [], tags: collForm.tags ?? [] }),
    })
    if (!res.ok) {
      setStatus("error")
      const body = await res.json().catch(() => null)
      setError(body?.error ?? "Echec sauvegarde collection")
      return
    }
    setStatus("success")
    setMessage("Collection sauvegardee")
    loadCollections()
  }

  async function deleteCollection(id?: string) {
    if (!id) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch(`/api/admin/collections?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!res.ok) {
      setStatus("error")
      setError("Echec suppression collection")
      return
    }
    setStatus("success")
    setMessage("Collection supprimee")
    setCollForm({ name: "", slug: "", price_from: null, featured: false })
    loadCollections()
  }

  async function saveOrder() {
    if (!orderForm.id) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch("/api/admin/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderForm),
    })
    if (!res.ok) {
      setStatus("error")
      const body = await res.json().catch(() => null)
      setError(body?.error ?? "Echec sauvegarde commande")
      return
    }
    setStatus("success")
    setMessage("Commande mise a jour")
    loadOrders()
  }

  async function deleteOrder(id?: string) {
    if (!id) return
    resetAlerts()
    setStatus("loading")
    const res = await fetch(`/api/admin/orders?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!res.ok) {
      setStatus("error")
      setError("Echec suppression commande")
      return
    }
    setStatus("success")
    setMessage("Commande supprimee")
    setOrderForm({ status: "pending", currency: "MAD" })
    loadOrders()
  }

  async function uploadImage(bucket: "products" | "collections" | "site" | "uploads", onUrl: (url: string) => void, folder?: string) {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      resetAlerts()
      setStatus("loading")

      const form = new FormData()
      form.append("file", file)
      form.append("bucket", bucket)
      if (folder) form.append("folder", folder)
      form.append("filename", file.name)

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      })
      const body = await res.json().catch(() => null)
      if (!res.ok) {
        setStatus("error")
        setError(body?.error ?? "Echec upload fichier")
        return
      }
      onUrl(body?.publicUrl)
      setStatus("success")
      setMessage("Image chargee")
    }
    input.click()
  }

  const productPreview = useMemo(() => prodForm.main_image_url, [prodForm.main_image_url])
  const collectionPreview = useMemo(() => collForm.banner_image_url, [collForm.banner_image_url])

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center gap-4 bg-background px-4">
        <motion.div
          className="w-full rounded-2xl border border-border bg-background/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-lg font-semibold text-foreground">Admin</p>
          <p className="text-sm text-muted-foreground">Entrez le mot de passe defini dans ADMIN_TOKEN.</p>
          <input
            type="password"
            className="mt-4 w-full rounded-md border border-border bg-background px-3 py-2"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login} className="mt-3 w-full rounded-md bg-[var(--brand-turquoise)] px-4 py-2 text-sm font-semibold text-[#041515] hover:brightness-110">
            Se connecter
          </button>
          {status === "error" && error ? <p className="mt-2 text-sm text-red-500">{error}</p> : null}
        </motion.div>
      </main>
    )
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-4 bg-background px-4 pb-8 pt-24 text-foreground">
      <motion.header
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background/90 p-4 shadow-sm transition duration-300 hover:border-[var(--brand-turquoise)]/40 hover:shadow-[0_18px_45px_rgba(5,25,21,0.12)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground">Admin</p>
          <h1 className="text-2xl font-semibold">Edition contenu & catalogue</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <TabButton label="Produits" active={activeTab === "products"} onClick={() => setActiveTab("products")} />
          <TabButton label="Collections" active={activeTab === "collections"} onClick={() => setActiveTab("collections")} />
          <TabButton label="Commandes" active={activeTab === "orders"} onClick={() => setActiveTab("orders")} />
        </div>
      </motion.header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard title="Produits" value={products.length} hint="Cliquez pour ouvrir la liste" active={activeTab === "products"} onClick={() => setActiveTab("products")} />
        <SummaryCard title="Collections" value={collections.length} hint="Capsules ou themes" active={activeTab === "collections"} onClick={() => setActiveTab("collections")} />
        <SummaryCard title="Commandes" value={orders.length} hint="Clients en attente" active={activeTab === "orders"} onClick={() => setActiveTab("orders")} />
      </div>

      <AnimatePresence>
        {(status === "loading" || message || error) && (
          <motion.div
            className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-background/80 px-4 py-3 text-sm"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {status === "loading" && (
              <FlowerLoader compact label="Assemblage en cours" helper={null} />
            )}
            {message && <span className="text-[var(--brand-turquoise-deep)]">{message}</span>}
            {error && <span className="text-red-500">{error}</span>}
          </motion.div>
        )}
      </AnimatePresence>

      {activeTab === "products" && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr,1fr]">
          <Panel title="Produits" actionLabel="Rafraichir" onAction={loadProducts}>
            <div className="h-[360px] overflow-auto rounded-lg border border-border/60 bg-background/60">
              {products.length === 0 ? (
                <EmptyState label="Aucun produit pour le moment" helper="Ajoutez un produit avec le formulaire." />
              ) : (
                products.map((row) => (
                  <motion.button
                    key={row.id ?? row.slug ?? row.name}
                    onClick={() =>
                      setProdForm({
                        ...row,
                        tags: row.tags ?? [],
                        gallery_urls: row.gallery_urls ?? [],
                        currency: row.currency ?? "MAD",
                        status: row.status ?? "active",
                      })
                    }
                    className="flex w-full items-start gap-3 border-b border-border/40 px-3 py-3 text-left transition hover:bg-[var(--brand-turquoise-smoke)]/60"
                    whileTap={{ scale: 0.98 }}
                  >
                    <BadgeLight>{row.status ?? "active"}</BadgeLight>
                    <div>
                      <p className="text-sm font-semibold">{row.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{row.slug}</p>
                    </div>
                  </motion.button>
                ))
              )}
            </div>
          </Panel>

          <Panel title="Editer / Ajouter un produit">
            <div className="space-y-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[0.8rem] text-muted-foreground">Remplissez le minimum : nom, prix, description.</p>
                <button
                  type="button"
                  className="text-xs uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)] hover:text-foreground"
                  onClick={() => setShowProdAdvanced((v) => !v)}
                >
                  {showProdAdvanced ? "Cacher options avancees" : "Options avancees"}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Nom" value={prodForm.name} onChange={(v) => setProdForm({ ...prodForm, name: v })} placeholder="Ex: Bouquet turquoise" />
                <Input
                  label="Prix (MAD)"
                  value={String(prodForm.price ?? 0)}
                  onChange={(v) => setProdForm({ ...prodForm, price: Number(v) || 0 })}
                  type="number"
                  hint="Montant TTC que vous facturez"
                  placeholder="450"
                />
              </div>

              <Textarea
                label="Description courte"
                value={prodForm.description ?? ""}
                onChange={(v) => setProdForm({ ...prodForm, description: v })}
                rows={3}
                hint="Quelques phrases simples pour le client."
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Statut</label>
                  <select
                    value={prodForm.status ?? "active"}
                    onChange={(e) => setProdForm({ ...prodForm, status: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-3 py-2"
                  >
                    <option value="active">En ligne</option>
                    <option value="draft">Brouillon</option>
                    <option value="hidden">Caché</option>
                  </select>
                  <p className="text-[0.7rem] text-muted-foreground">Choisissez si le produit est visible en boutique.</p>
                </div>
                <Input
                  label="Image principale"
                  value={prodForm.main_image_url ?? ""}
                  onChange={(v) => setProdForm({ ...prodForm, main_image_url: v })}
                  placeholder="https://..."
                  hint="Collez un lien d'image ou cliquez sur Upload."
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-md border border-border px-3 py-2 text-xs hover:border-[var(--brand-turquoise)]"
                    onClick={() => uploadImage("uploads", (url) => setProdForm({ ...prodForm, main_image_url: url }), "products")}
                  >
                    Upload
                  </button>
                  {productPreview ? <img src={productPreview} alt="preview" className="h-12 w-12 rounded-md object-cover" /> : <span className="text-xs text-muted-foreground">Apercu</span>}
                </div>
              </div>

              <AnimatePresence>
                {showProdAdvanced && (
                  <motion.div
                    className="space-y-3 rounded-xl border border-border/70 bg-background/70 p-3"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <Input label="ID (optionnel)" value={prodForm.id ?? ""} onChange={(v) => setProdForm({ ...prodForm, id: v || undefined })} hint="Laissez vide pour créer un nouveau produit." />
                    <Input label="Slug (lien web ex: bouquet-rose)" value={prodForm.slug ?? ""} onChange={(v) => setProdForm({ ...prodForm, slug: v })} />
                    <Input label="Categorie (bouquet, evenement...)" value={prodForm.category ?? ""} onChange={(v) => setProdForm({ ...prodForm, category: v })} />
                    <Input label="Tags (separes par une virgule)" value={(prodForm.tags ?? []).join(",")} onChange={(v) => setProdForm({ ...prodForm, tags: splitList(v) })} />
                    <Input label="Galerie (URLs séparées par virgule)" value={(prodForm.gallery_urls ?? []).join(",")} onChange={(v) => setProdForm({ ...prodForm, gallery_urls: splitList(v) })} />
                    <Input label="Livraison (ex: 24h Rabat)" value={prodForm.delivery_window ?? ""} onChange={(v) => setProdForm({ ...prodForm, delivery_window: v || null })} />
                    <div className="flex items-center gap-2">
                      <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Mettre en avant</label>
                      <input type="checkbox" checked={Boolean(prodForm.featured)} onChange={(e) => setProdForm({ ...prodForm, featured: e.target.checked })} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                <button onClick={saveProduct} className="rounded-md bg-[var(--brand-turquoise)] px-4 py-2 text-sm font-semibold text-[#041515] hover:brightness-110">
                  Sauvegarder
                </button>
                <button onClick={() => deleteProduct(prodForm.id)} className="rounded-md border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
                  Supprimer
                </button>
                <button
                  onClick={() => {
                    setProdForm({ name: "", price: 0, slug: "", currency: "MAD", status: "active" })
                    setShowProdAdvanced(false)
                  }}
                  className="rounded-md border border-border px-4 py-2 text-sm hover:border-[var(--brand-turquoise)]"
                >
                  Nouveau
                </button>
              </div>
            </div>
          </Panel>
        </div>
      )}

      {activeTab === "collections" && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr,1fr]">
          <Panel title="Collections" actionLabel="Rafraichir" onAction={loadCollections}>
            <div className="h-[360px] overflow-auto rounded-lg border border-border/60 bg-background/60">
              {collections.map((row) => (
                <button
                  key={row.id ?? row.slug}
                  onClick={() =>
                    setCollForm({
                      ...row,
                      highlights: row.highlights ?? [],
                      tags: row.tags ?? [],
                    })
                  }
                  className="flex w-full items-start gap-3 border-b border-border/40 px-3 py-2 text-left hover:bg-[var(--brand-turquoise-smoke)]/60"
                >
                  <BadgeLight>{row.featured ? "featured" : "capsule"}</BadgeLight>
                  <div>
                    <p className="text-sm font-semibold">{row.name}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{row.slug}</p>
                  </div>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Editer / Ajouter une collection">
            <div className="space-y-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[0.8rem] text-muted-foreground">Titre, description et prix suffisent pour démarrer.</p>
                <button
                  type="button"
                  className="text-xs uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)] hover:text-foreground"
                  onClick={() => setShowCollAdvanced((v) => !v)}
                >
                  {showCollAdvanced ? "Cacher options avancees" : "Options avancees"}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Nom" value={collForm.name} onChange={(v) => setCollForm({ ...collForm, name: v })} placeholder="Ex: Collection Riviera" />
                <Input
                  label="Prix minimum (MAD)"
                  value={collForm.price_from != null ? String(collForm.price_from) : ""}
                  onChange={(v) => setCollForm({ ...collForm, price_from: v ? Number(v) : null })}
                  type="number"
                  placeholder="800"
                  hint="Prix d'entrée pour cette collection."
                />
              </div>

              <Textarea
                label="Description simple"
                value={collForm.description ?? ""}
                onChange={(v) => setCollForm({ ...collForm, description: v })}
                rows={3}
                hint="Expliquez en 2-3 phrases l'esprit de la collection."
              />

              <div className="space-y-2">
                <Input
                  label="Image de couverture (URL)"
                  value={collForm.banner_image_url ?? ""}
                  onChange={(v) => setCollForm({ ...collForm, banner_image_url: v })}
                  placeholder="https://..."
                  hint="Requis pour l'affichage du pack."
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-md border border-border px-3 py-2 text-xs hover:border-[var(--brand-turquoise)]"
                    onClick={() => uploadImage("uploads", (url) => setCollForm({ ...collForm, banner_image_url: url }), "collections")}
                  >
                    Upload
                  </button>
                  {collectionPreview ? (
                    <img src={collectionPreview} alt="preview" className="h-12 w-12 rounded-md object-cover" />
                  ) : (
                    <span className="text-xs text-muted-foreground">Apercu</span>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {showCollAdvanced && (
                  <motion.div
                    className="space-y-3 rounded-xl border border-border/70 bg-background/70 p-3"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <Input label="ID (optionnel)" value={collForm.id ?? ""} onChange={(v) => setCollForm({ ...collForm, id: v || undefined })} hint="Laissez vide pour une nouvelle entrée." />
                    <Input label="Slug (lien web)" value={collForm.slug} onChange={(v) => setCollForm({ ...collForm, slug: v })} placeholder="collection-riviera" />
                    <Input label="Banner (URL)" value={collForm.banner_image_url ?? ""} onChange={(v) => setCollForm({ ...collForm, banner_image_url: v })} placeholder="https://..." />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="rounded-md border border-border px-3 py-2 text-xs hover:border-[var(--brand-turquoise)]"
                        onClick={() => uploadImage("uploads", (url) => setCollForm({ ...collForm, banner_image_url: url }), "collections")}
                      >
                        Upload
                      </button>
                      {collectionPreview ? <img src={collectionPreview} alt="preview" className="h-12 w-12 rounded-md object-cover" /> : <span className="text-xs text-muted-foreground">Apercu</span>}
                    </div>
                    <Input label="Points forts (séparés par virgule)" value={(collForm.highlights ?? []).join(",")} onChange={(v) => setCollForm({ ...collForm, highlights: splitList(v) })} />
                    <Input label="Tags (separes par une virgule)" value={(collForm.tags ?? []).join(",")} onChange={(v) => setCollForm({ ...collForm, tags: splitList(v) })} />
                    <div className="flex items-center gap-2">
                      <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Mettre en avant</label>
                      <input type="checkbox" checked={Boolean(collForm.featured)} onChange={(e) => setCollForm({ ...collForm, featured: e.target.checked })} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                <button onClick={saveCollection} className="rounded-md bg-[var(--brand-turquoise)] px-4 py-2 text-sm font-semibold text-[#041515] hover:brightness-110">
                  Sauvegarder
                </button>
                <button onClick={() => deleteCollection(collForm.id)} className="rounded-md border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
                  Supprimer
                </button>
                <button
                  onClick={() => {
                    setCollForm({ name: "", slug: "", price_from: null, featured: false })
                    setShowCollAdvanced(false)
                  }}
                  className="rounded-md border border-border px-4 py-2 text-sm hover:border-[var(--brand-turquoise)]"
                >
                  Nouveau
                </button>
              </div>
            </div>
          </Panel>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="grid gap-4 lg:grid-cols-[1.1fr,1fr]">
          <Panel title="Commandes" actionLabel="Rafraichir" onAction={loadOrders}>
            <div className="h-[360px] overflow-auto rounded-lg border border-border/60 bg-background/60">
              {orders.length === 0 ? (
                <EmptyState label="Aucune commande" helper="Vous verrez ici les commandes client." />
              ) : (
                orders.map((row) => (
                  <motion.button
                    key={row.id}
                    onClick={() =>
                      setOrderForm({
                        ...row,
                        status: row.status ?? "pending",
                        currency: row.currency ?? "MAD",
                      })
                    }
                    className="flex w-full items-start gap-3 border-b border-border/40 px-3 py-3 text-left transition hover:bg-[var(--brand-turquoise-smoke)]/60"
                    whileTap={{ scale: 0.98 }}
                  >
                    <BadgeLight>{row.status ?? "pending"}</BadgeLight>
                    <div>
                      <p className="text-sm font-semibold">{row.customer_name || "Sans nom"}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{row.created_at}</p>
                    </div>
                  </motion.button>
                ))
              )}
            </div>
          </Panel>

          <Panel title="Gerer la commande">
            <div className="space-y-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[0.8rem] text-muted-foreground">Remplissez le client, téléphone, ville, créneau et statut.</p>
                <button
                  type="button"
                  className="text-xs uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)] hover:text-foreground"
                  onClick={() => setShowOrderAdvanced((v) => !v)}
                >
                  {showOrderAdvanced ? "Cacher details avances" : "Details avances"}
                </button>
              </div>

              <Input label="Client" value={orderForm.customer_name ?? ""} onChange={(v) => setOrderForm({ ...orderForm, customer_name: v })} placeholder="Nom et prénom" />
              <div className="grid gap-3 sm:grid-cols-2">
                <Input label="Telephone" value={orderForm.phone ?? ""} onChange={(v) => setOrderForm({ ...orderForm, phone: v })} placeholder="+212..." />
                <Input label="Ville" value={orderForm.city ?? ""} onChange={(v) => setOrderForm({ ...orderForm, city: v })} placeholder="Rabat, Kenitra..." />
              </div>
              <Input label="Adresse / notes" value={orderForm.address_notes ?? ""} onChange={(v) => setOrderForm({ ...orderForm, address_notes: v })} placeholder="Appartement, étage..." />
              <Input label="Créneau de livraison" value={orderForm.delivery_window ?? ""} onChange={(v) => setOrderForm({ ...orderForm, delivery_window: v })} placeholder="Demain 10h-12h" />

              <div className="space-y-2 rounded-lg border border-border/70 bg-background/60 p-3">
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Statut</label>
                  <select
                    value={orderForm.status ?? "pending"}
                    onChange={(e) => setOrderForm({ ...orderForm, status: e.target.value })}
                    className="w-full rounded-md border border-border bg-background px-3 py-2"
                  >
                    <option value="pending">En attente</option>
                    <option value="confirmed">Confirmée</option>
                    <option value="preparing">En préparation</option>
                    <option value="delivered">Livrée</option>
                    <option value="cancelled">Annulée</option>
                  </select>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <button
                    type="button"
                    className="rounded-full border border-border px-3 py-1 hover:border-[var(--brand-turquoise)]"
                    onClick={() => setOrderForm((prev) => ({ ...prev, status: "confirmed" }))}
                  >
                    Marquer confirmée
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-border px-3 py-1 hover:border-[var(--brand-turquoise)]"
                    onClick={() => setOrderForm((prev) => ({ ...prev, status: "delivered" }))}
                  >
                    Marquer livrée
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-border px-3 py-1 hover:border-[var(--brand-turquoise)]"
                    onClick={() => setOrderForm((prev) => ({ ...prev, status: "cancelled" }))}
                  >
                    Annuler
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {showOrderAdvanced && (
                  <motion.div
                    className="space-y-3 rounded-xl border border-border/70 bg-background/70 p-3"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <Input label="ID" value={orderForm.id ?? ""} onChange={(v) => setOrderForm({ ...orderForm, id: v || undefined })} hint="Déjà rempli pour une commande existante." />
                    <div className="grid grid-cols-2 gap-2">
                      <Input label="Sous-total" value={orderForm.subtotal != null ? String(orderForm.subtotal) : ""} onChange={(v) => setOrderForm({ ...orderForm, subtotal: v ? Number(v) : null })} type="number" />
                      <Input label="Total" value={orderForm.total != null ? String(orderForm.total) : ""} onChange={(v) => setOrderForm({ ...orderForm, total: v ? Number(v) : null })} type="number" />
                    </div>
                    <Input label="Devise" value={orderForm.currency ?? "MAD"} onChange={(v) => setOrderForm({ ...orderForm, currency: v })} />
                    <Textarea
                      label="Articles (JSON)"
                      value={orderForm.items ? JSON.stringify(orderForm.items, null, 2) : "[]"}
                      onChange={(v) => {
                        try {
                          const parsed = v ? JSON.parse(v) : []
                          setOrderForm({ ...orderForm, items: parsed })
                        } catch {
                          setOrderForm({ ...orderForm })
                        }
                      }}
                      rows={6}
                      hint="Optionnel. Laissez vide si vous ne modifiez pas les articles."
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                <button onClick={saveOrder} className="rounded-md bg-[var(--brand-turquoise)] px-4 py-2 text-sm font-semibold text-[#041515] hover:brightness-110" disabled={!orderForm.id}>
                  Sauvegarder
                </button>
                <button onClick={() => deleteOrder(orderForm.id)} className="rounded-md border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50" disabled={!orderForm.id}>
                  Supprimer
                </button>
                <button
                  onClick={() => {
                    setOrderForm({ status: "pending", currency: "MAD" })
                    setShowOrderAdvanced(false)
                  }}
                  className="rounded-md border border-border px-4 py-2 text-sm hover:border-[var(--brand-turquoise)]"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          </Panel>
        </div>
      )}
    </main>
  )
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  disabled,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  hint?: string
  disabled?: boolean
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</label>
      <motion.input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2"
        placeholder={placeholder}
        type={type}
        disabled={disabled}
        whileFocus={{ scale: 1.01 }}
        whileHover={{ scale: 1.005 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
      />
      {hint ? <p className="text-[0.7rem] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

function Textarea({ label, value, onChange, rows = 3, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; hint?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</label>
      <motion.textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-background px-3 py-2"
        rows={rows}
        whileFocus={{ scale: 1.01 }}
        whileHover={{ scale: 1.005 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
      />
      {hint ? <p className="text-[0.7rem] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.25em] transition duration-200 ease-out ${
        active
          ? "border-[var(--brand-turquoise)] bg-[var(--brand-turquoise)]/25 text-[var(--brand-turquoise-deep)] shadow-[0_10px_25px_rgba(0,186,182,0.25)]"
          : "border-border text-muted-foreground hover:border-[var(--brand-turquoise)]/40 hover:text-foreground"
      }`}
      style={{ transform: active ? "translateY(-1px)" : undefined }}
    >
      {label}
    </button>
  )
}

function BadgeLight({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-[var(--brand-turquoise-smoke)] px-2 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-[var(--brand-turquoise-deep)]">{children}</span>
}

function Panel({ title, actionLabel, onAction, children }: { title: string; actionLabel?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <motion.div
      className="rounded-2xl border border-border bg-background/90 p-4 shadow-sm transition duration-300 hover:border-[var(--brand-turquoise)]/40 hover:shadow-[0_18px_45px_rgba(5,25,21,0.12)]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {onAction && actionLabel ? (
          <button onClick={onAction} className="text-xs uppercase tracking-[0.3em] text-[var(--brand-turquoise-deep)] hover:text-foreground">
            {actionLabel}
          </button>
        ) : null}
      </div>
      {children}
    </motion.div>
  )
}

function splitList(value: string) {
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean)
}

function SummaryCard({ title, value, hint, active, onClick }: { title: string; value: number; hint: string; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className={`flex w-full flex-col items-start rounded-2xl border px-4 py-3 text-left shadow-sm transition ${
        active ? "border-[var(--brand-turquoise)] bg-[var(--brand-turquoise-smoke)]/50" : "border-border bg-background/80 hover:border-[var(--brand-turquoise)]/40"
      }`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{title}</p>
      <p className="text-2xl font-semibold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{hint}</p>
    </motion.button>
  )
}

function EmptyState({ label, helper }: { label: string; helper?: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-sm text-muted-foreground">
      <p className="font-semibold text-foreground/80">{label}</p>
      {helper ? <p className="max-w-sm text-xs text-muted-foreground">{helper}</p> : null}
    </div>
  )
}
