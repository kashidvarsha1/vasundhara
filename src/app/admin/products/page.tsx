
"use client";

import Image from "next/image";
import { useMemo, useState, type FormEvent } from "react";
import type { Product } from "@/data/products";
import StockBadge from "@/components/ui/StockBadge";
import { useInventory } from "@/context/InventoryContext";

const categories = [
  { value: "banarasi", label: "Banarasi" },
  { value: "paithani", label: "Paithani" },
  { value: "organza", label: "Organza" },
  { value: "handloom", label: "Handloom" },
];

const emptyForm = {
  name: "",
  price: "",
  category: "banarasi",
  image: "",
  description: "",
  fabric: "",
  care: "",
  stock: "10",
  lowStockThreshold: "5",
};

type FormData = typeof emptyForm;

export default function AdminProductsPage() {
  const {
    products: items,
    isLoaded,
    updateStock,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useInventory();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return items.filter((product) =>
      `${product.name} ${product.categoryName} ${product.fabric}`
        .toLowerCase()
        .includes(query)
    );
  }, [items, search]);

  const totalStock = items.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStockProducts = items.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= product.lowStockThreshold
  ).length;

  const outOfStockProducts = items.filter(
    (product) => product.stock <= 0
  ).length;

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(product: Product) {
    setEditingId(product.id);

    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      image: product.image,
      description: product.description,
      fabric: product.fabric,
      care: product.care,
      stock: String(product.stock),
      lowStockThreshold: String(product.lowStockThreshold),
    });

    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const stock = Number(form.stock);
    const lowStockThreshold = Number(form.lowStockThreshold);
    const price = Number(form.price);

    if (
      !form.name.trim() ||
      !form.image.trim() ||
      !form.description.trim() ||
      !form.fabric.trim() ||
      !form.care.trim() ||
      !Number.isInteger(stock) ||
      stock < 0 ||
      !Number.isInteger(lowStockThreshold) ||
      lowStockThreshold < 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      alert("Please enter valid product and inventory details.");
      return;
    }

    const categoryName =
      categories.find((category) => category.value === form.category)
        ?.label ?? "Banarasi";

    const slug = form.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const productData = {
      name: form.name.trim(),
      slug,
      price,
      category: form.category,
      categoryName: categoryName.toUpperCase(),
      image: form.image.trim(),
      description: form.description.trim(),
      fabric: form.fabric.trim(),
      care: form.care.trim(),
      stock,
      lowStockThreshold,
    };

    if (editingId !== null) {
      const existingProduct = items.find(
        (product) => product.id === editingId
      );

      if (!existingProduct) {
        alert("Product not found.");
        return;
      }

      updateProduct({
        ...existingProduct,
        ...productData,
      });
    } else {
      addProduct({
        ...productData,
      });
    }

    closeForm();
  }

  function handleDeleteProduct(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmed) {
      deleteProduct(id);
    }
  }

  function handleStockUpdate(productId: number, value: string) {
    if (value.trim() === "") return;

    const stock = Number(value);

    if (!Number.isInteger(stock) || stock < 0) return;

    updateStock(productId, stock);
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F2E9]">
        <p className="text-xs tracking-[0.2em] text-[#542B31]">
          LOADING INVENTORY...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-4 py-7 text-[#292820] sm:px-6 sm:py-10 md:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-[9px] tracking-[0.25em] text-[#B89A65] sm:text-[10px]">
              VASUNDHARA ADMINISTRATION
            </p>

            <h1 className="font-serif text-3xl text-[#542B31] sm:text-4xl md:text-5xl">
              Product Management
            </h1>

            <p className="mt-2 text-xs leading-6 text-[#292820]/60 sm:text-sm">
              Manage your saree collection, product details and inventory.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="w-full bg-[#542B31] px-5 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#6b3940] sm:w-auto sm:px-6"
          >
            + ADD NEW PRODUCT
          </button>
        </div>

        {/* Dashboard Stats */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 lg:grid-cols-4">
          <div className="border border-[#E9E1D5] bg-white p-4 sm:p-6">
            <p className="text-[9px] tracking-wider text-[#292820]/50 sm:text-[10px] sm:tracking-widest">
              TOTAL PRODUCTS
            </p>
            <p className="mt-2 font-serif text-2xl text-[#542B31] sm:mt-3 sm:text-3xl">
              {items.length.toString().padStart(2, "0")}
            </p>
          </div>

          <div className="border border-[#E9E1D5] bg-white p-4 sm:p-6">
            <p className="text-[9px] tracking-wider text-[#292820]/50 sm:text-[10px] sm:tracking-widest">
              TOTAL STOCK UNITS
            </p>
            <p className="mt-2 font-serif text-2xl text-[#542B31] sm:mt-3 sm:text-3xl">
              {totalStock}
            </p>
          </div>

          <div className="border border-[#E9E1D5] bg-white p-4 sm:p-6">
            <p className="text-[9px] tracking-wider text-[#292820]/50 sm:text-[10px] sm:tracking-widest">
              LOW STOCK
            </p>
            <p className="mt-2 font-serif text-2xl text-[#B89A65] sm:mt-3 sm:text-3xl">
              {lowStockProducts.toString().padStart(2, "0")}
            </p>
          </div>

          <div className="border border-[#E9E1D5] bg-white p-4 sm:p-6">
            <p className="text-[9px] tracking-wider text-[#292820]/50 sm:text-[10px] sm:tracking-widest">
              OUT OF STOCK
            </p>
            <p className="mt-2 font-serif text-2xl text-[#542B31] sm:mt-3 sm:text-3xl">
              {outOfStockProducts.toString().padStart(2, "0")}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 flex flex-col gap-2 border border-[#E9E1D5] bg-white p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products, categories or fabric..."
            className="min-w-0 w-full bg-transparent px-2 py-3 text-xs outline-none sm:px-3 sm:text-sm"
          />

          <span className="border-t border-[#E9E1D5] pt-3 text-[9px] tracking-widest text-[#292820]/50 sm:whitespace-nowrap sm:border-0 sm:pt-0 sm:text-[10px]">
            {filteredProducts.length} PRODUCTS
          </span>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 border border-[#E9E1D5] bg-white p-4 sm:mb-10 sm:p-6 md:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-3 sm:mb-7">
              <h2 className="font-serif text-xl text-[#542B31] sm:text-2xl">
                {editingId !== null ? "Edit Product" : "Add New Product"}
              </h2>

              <button
                type="button"
                onClick={closeForm}
                className="shrink-0 text-xs text-[#542B31] sm:text-sm"
              >
                ✕ Close
              </button>
            </div>

            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs">Product Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] p-3 text-sm outline-none focus:border-[#B89A65]"
                  placeholder="e.g. Royal Banarasi Silk"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">Price (₹)</label>
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] p-3 text-sm outline-none focus:border-[#B89A65]"
                  placeholder="8990"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs">Category</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] bg-white p-3 text-sm outline-none"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs">Fabric</label>
                <input
                  required
                  value={form.fabric}
                  onChange={(e) =>
                    setForm({ ...form, fabric: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] p-3 text-sm outline-none"
                  placeholder="e.g. Pure Silk"
                />
              </div>

              {/* Inventory Fields */}
              <div className="border border-[#E9E1D5] bg-[#F7F2E9]/50 p-4">
                <label className="mb-2 block text-xs font-medium text-[#542B31]">
                  Available Stock Quantity
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({ ...form, stock: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] bg-white p-3 text-sm outline-none focus:border-[#B89A65]"
                  placeholder="e.g. 10"
                />
                <p className="mt-2 text-[10px] leading-5 text-[#292820]/50">
                  Number of pieces currently available for sale.
                </p>
              </div>

              <div className="border border-[#E9E1D5] bg-[#F7F2E9]/50 p-4">
                <label className="mb-2 block text-xs font-medium text-[#542B31]">
                  Low Stock Alert Threshold
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  value={form.lowStockThreshold}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      lowStockThreshold: e.target.value,
                    })
                  }
                  className="w-full border border-[#E9E1D5] bg-white p-3 text-sm outline-none focus:border-[#B89A65]"
                  placeholder="e.g. 5"
                />
                <p className="mt-2 text-[10px] leading-5 text-[#292820]/50">
                  Show a low-stock warning when quantity reaches this number.
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-xs">Product Image URL</label>
                <input
                  required
                  type="url"
                  value={form.image}
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.value })
                  }
                  className="w-full min-w-0 border border-[#E9E1D5] p-3 text-sm outline-none"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-xs">Description</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] p-3 text-sm outline-none"
                  placeholder="Describe this saree..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-xs">Care Instructions</label>
                <input
                  required
                  value={form.care}
                  onChange={(e) =>
                    setForm({ ...form, care: e.target.value })
                  }
                  className="w-full border border-[#E9E1D5] p-3 text-sm outline-none"
                  placeholder="e.g. Dry clean only"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
              <button
                type="submit"
                className="bg-[#542B31] px-7 py-4 text-[10px] tracking-widest text-white hover:bg-[#6b3940]"
              >
                {editingId !== null ? "SAVE CHANGES" : "ADD PRODUCT"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="border border-[#E9E1D5] px-7 py-4 text-[10px] tracking-widest"
              >
                CANCEL
              </button>
            </div>
          </form>
        )}

        {/* Product List */}
        <div className="overflow-hidden border border-[#E9E1D5] bg-white">
          <div className="border-b border-[#E9E1D5] px-4 py-4 sm:px-6 sm:py-5">
            <h2 className="font-serif text-xl text-[#542B31] sm:text-2xl">
              All Products & Inventory
            </h2>
            <p className="mt-1 text-[10px] text-[#292820]/50">
              {filteredProducts.length} products available in this demo
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-8 text-center sm:p-12">
              <p className="font-serif text-xl text-[#542B31] sm:text-2xl">
                No products found
              </p>
              <p className="mt-2 text-xs text-[#292820]/60 sm:text-sm">
                Try another search term.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E9E1D5]">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 p-3 sm:flex sm:items-center sm:gap-5 sm:p-5"
                >
                  {/* Product Image */}
                  <div className="relative h-24 w-[76px] shrink-0 overflow-hidden bg-[#E9E1D5] sm:h-28 sm:w-24">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1 self-center">
                    <p className="text-[8px] tracking-[0.15em] text-[#B89A65] sm:text-[9px] sm:tracking-[0.2em]">
                      {product.categoryName}
                    </p>

                    <h3 className="mt-1 break-words font-serif text-base leading-snug text-[#542B31] sm:mt-2 sm:text-xl">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-[10px] text-[#292820]/60 sm:text-xs">
                      {product.fabric}
                    </p>

                    <p className="mt-2 text-xs font-medium sm:mt-3 sm:text-sm">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    {/* Inventory Status */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={product.lowStockThreshold}
                      />

                      <span className="text-[10px] text-[#292820]/60">
                        {product.stock} units available
                      </span>
                    </div>

                    {/* Quick Stock Update */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <label
                        htmlFor={`stock-${product.id}`}
                        className="text-[10px] tracking-wider text-[#292820]/60"
                      >
                        UPDATE STOCK
                      </label>

                      <input
                        id={`stock-${product.id}`}
                        type="number"
                        min="0"
                        step="1"
                        value={product.stock}
                        onChange={(e) =>
                          handleStockUpdate(product.id, e.target.value)
                        }
                        aria-label={`Update stock for ${product.name}`}
                        className="w-20 border border-[#E9E1D5] bg-[#F7F2E9] px-2 py-1.5 text-xs outline-none focus:border-[#B89A65]"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => openEditForm(product)}
                      className="border border-[#B89A65] px-3 py-3 text-[9px] tracking-widest text-[#542B31] transition hover:bg-[#F7F2E9] sm:px-5 sm:text-[10px]"
                    >
                      EDIT
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(product.id)}
                      className="border border-red-200 px-3 py-3 text-[9px] tracking-widest text-red-700 transition hover:bg-red-50 sm:px-5 sm:text-[10px]"
                    >
                      DELETE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Demo Notice */}
        <p className="mt-5 text-center text-[10px] leading-6 text-[#292820]/50 sm:mt-6 sm:text-xs">
          Portfolio demo: product and inventory changes are shared across
          connected pages and saved in this browser&apos;s local storage.
          Database storage and admin security will be connected later.
        </p>
      </div>
    </main>
  );
}
