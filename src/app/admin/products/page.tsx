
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
  isActive: true,
};

type FormData = typeof emptyForm;

export default function AdminProductsPage() {
  const {
    adminProducts: items,
    isLoaded,
    error: inventoryError,
    updateStock,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useInventory();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [stockDrafts, setStockDrafts] = useState<Record<string, string>>({});
  const [savingStockId, setSavingStockId] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return items.filter((product) =>
      `${product.name} ${product.categoryName} ${product.fabric}`
        .toLowerCase()
        .includes(query)
    );
  }, [items, search]);

  const totalStock = items.reduce(
    (total, product) => total + Math.max(0, product.stock),
    0
  );

  const lowStockProducts = items.filter(
    (product) =>
      product.isActive &&
      product.stock > 0 &&
      product.stock <= product.lowStockThreshold
  ).length;

  const outOfStockProducts = items.filter(
    (product) => product.isActive && product.stock <= 0
  ).length;

  const inactiveProducts = items.filter(
    (product) => !product.isActive
  ).length;

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setActionError(null);
    setActionSuccess(null);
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
      isActive: product.isActive,
    });

    setActionError(null);
    setActionSuccess(null);
    setShowForm(true);
  }

  function closeForm() {
    if (saving) return;

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setActionError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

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
      setActionError("Please enter valid product and inventory details.");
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
      isActive: form.isActive,
    };

    setSaving(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      if (editingId !== null) {
        const existingProduct = items.find(
          (product) => product.id === editingId
        );

        if (!existingProduct) {
          throw new Error("Product not found.");
        }

        await updateProduct({
          ...existingProduct,
          ...productData,
        });

        setActionSuccess("Product updated successfully.");
      } else {
        await addProduct(productData);
        setActionSuccess("Product added successfully.");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
    } catch (err) {
      console.error("Product save failed:", err);
      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to save product. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusToggle(product: Product) {
    const action = product.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${product.name}"?`
    );

    if (!confirmed) return;

    setUpdatingStatusId(product.id);
    setActionError(null);
    setActionSuccess(null);

    try {
      await updateProduct({
        ...product,
        isActive: !product.isActive,
      });

      setActionSuccess(
        product.isActive
          ? "Product deactivated successfully."
          : "Product activated successfully."
      );
    } catch (err) {
      console.error("Product status update failed:", err);
      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to update product status."
      );
    } finally {
      setUpdatingStatusId(null);
    }
  }

  async function handleStockUpdate(
    product: Product,
    value: string
  ) {
    const stock = Number(value);

    if (
      value.trim() === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setStockDrafts((current) => ({
        ...current,
        [product.id]: String(product.stock),
      }));
      return;
    }

    if (stock === product.stock) {
      setStockDrafts((current) => {
        const next = { ...current };
        delete next[product.id];
        return next;
      });
      return;
    }

    setSavingStockId(product.id);
    setActionError(null);
    setActionSuccess(null);

    try {
      await updateStock(product.id, stock);

      setStockDrafts((current) => {
        const next = { ...current };
        delete next[product.id];
        return next;
      });

      setActionSuccess(`Stock updated for ${product.name}.`);
    } catch (err) {
      console.error("Stock update failed:", err);

      setStockDrafts((current) => ({
        ...current,
        [product.id]: String(product.stock),
      }));

      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to update stock."
      );
    } finally {
      setSavingStockId(null);
    }
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F2E9]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#E9E1D5] border-t-[#542B31]" />
          <p className="text-[10px] tracking-[0.25em] text-[#542B31]">
            LOADING INVENTORY
          </p>
        </div>
      </main>
    );
  }

  const stats = [
    {
      label: "TOTAL PRODUCTS",
      value: items.length.toString().padStart(2, "0"),
      note: "Active and inactive",
      numberColor: "text-[#542B31]",
    },
    {
      label: "TOTAL STOCK UNITS",
      value: totalStock.toLocaleString("en-IN"),
      note: "Across all products",
      numberColor: "text-[#542B31]",
    },
    {
      label: "LOW STOCK",
      value: lowStockProducts.toString().padStart(2, "0"),
      note: "Needs attention",
      numberColor: "text-[#A47C3C]",
    },
    {
      label: "OUT OF STOCK",
      value: outOfStockProducts.toString().padStart(2, "0"),
      note: "Active products",
      numberColor: "text-[#9B4545]",
    },
  ];

  const inputClass =
    "w-full border border-[#E9E1D5] bg-[#FDFCF9] px-4 py-3.5 text-sm text-[#292820] outline-none transition placeholder:text-[#292820]/30 focus:border-[#B89A65] focus:bg-white";

  const labelClass =
    "mb-2 block text-[10px] font-medium tracking-[0.12em] text-[#292820]/65";

  return (
    <main className="min-h-screen min-w-0 bg-[#F7F2E9] px-4 py-7 text-[#292820] sm:px-7 sm:py-9 lg:px-10 xl:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <header className="flex flex-col gap-6 border-b border-[#B89A65]/30 pb-7 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="text-[9px] tracking-[0.28em] text-[#B89A65] sm:text-[10px]">
              VASUNDHARA / ADMINISTRATION
            </p>

            <h1 className="mt-3 font-serif text-3xl leading-tight text-[#542B31] sm:text-4xl lg:text-5xl">
              Product Management
            </h1>

            <p className="mt-2 max-w-lg text-xs leading-6 text-[#292820]/55 sm:text-sm">
              Curate your collection, manage product details and keep
              your inventory in order.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="flex w-full items-center justify-center gap-3 bg-[#542B31] px-6 py-4 text-[10px] tracking-[0.18em] text-white transition hover:bg-[#6B3940] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:w-auto"
          >
            <span className="text-lg leading-none">+</span>
            ADD NEW PRODUCT
          </button>
        </header>

        {/* Feedback */}
        {(actionError || actionSuccess || inventoryError) && (
          <div
            role="status"
            className={`mt-5 border px-4 py-3 text-xs leading-6 ${
              actionError || inventoryError
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-green-200 bg-green-50 text-green-800"
            }`}
          >
            {actionError || inventoryError || actionSuccess}
          </div>
        )}

        {/* Statistics */}
        <section
          aria-label="Inventory statistics"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4 xl:grid-cols-4"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="relative min-w-0 overflow-hidden border border-[#E9E1D5] bg-white p-4 sm:p-5 lg:p-6"
            >
              <div className="absolute left-0 top-0 h-[2px] w-10 bg-[#B89A65]" />

              <p className="text-[8px] tracking-[0.14em] text-[#292820]/50 sm:text-[9px] sm:tracking-[0.18em]">
                {stat.label}
              </p>

              <p className={`mt-4 font-serif text-3xl sm:mt-5 sm:text-4xl ${stat.numberColor}`}>
                {stat.value}
              </p>

              <p className="mt-2 text-[9px] text-[#292820]/45 sm:text-[10px]">
                {stat.note}
              </p>
            </article>
          ))}
        </section>

        {/* Inventory Section */}
        <section className="mt-9 sm:mt-12">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                YOUR COLLECTION
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
                All Products
              </h2>

              {inactiveProducts > 0 && (
                <p className="mt-2 text-[10px] text-[#292820]/50">
                  {inactiveProducts} inactive{" "}
                  {inactiveProducts === 1 ? "product" : "products"}
                </p>
              )}
            </div>

            <p className="text-[10px] text-[#292820]/50">
              Showing {filteredProducts.length} of {items.length} products
            </p>
          </div>

          {/* Search */}
          <div className="mb-5 flex flex-col gap-3 border border-[#E9E1D5] bg-white p-3 sm:flex-row sm:items-center sm:p-4">
            <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px] shrink-0 text-[#B89A65]"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="m16 16 4.2 4.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by product, category or fabric..."
                aria-label="Search products"
                className="min-w-0 w-full bg-transparent py-2 text-xs outline-none placeholder:text-[#292820]/35 sm:text-sm"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="shrink-0 text-[10px] tracking-wider text-[#542B31] hover:text-[#B89A65]"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="border-t border-[#E9E1D5] pt-3 text-[9px] tracking-[0.15em] text-[#292820]/45 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              {filteredProducts.length} RESULTS
            </div>
          </div>

          {/* Add / Edit Form */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="mb-7 border border-[#B89A65]/40 bg-white sm:mb-9"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E9E1D5] px-4 py-5 sm:px-7 sm:py-6">
                <div>
                  <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                    PRODUCT DETAILS
                  </p>

                  <h2 className="mt-1 font-serif text-xl text-[#542B31] sm:text-2xl">
                    {editingId !== null ? "Edit Product" : "Add New Product"}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  aria-label="Close product form"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E9E1D5] text-lg text-[#542B31] transition hover:border-[#B89A65] hover:bg-[#F7F2E9] disabled:opacity-40"
                >
                  ×
                </button>
              </div>

              <div className="grid gap-x-6 gap-y-5 p-4 sm:p-7 md:grid-cols-2">
                <div>
                  <label htmlFor="product-name" className={labelClass}>
                    PRODUCT NAME
                  </label>
                  <input
                    id="product-name"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className={inputClass}
                    placeholder="e.g. Royal Banarasi Silk"
                  />
                </div>

                <div>
                  <label htmlFor="product-price" className={labelClass}>
                    PRICE (₹)
                  </label>
                  <input
                    id="product-price"
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className={inputClass}
                    placeholder="8990"
                  />
                </div>

                <div>
                  <label htmlFor="product-category" className={labelClass}>
                    CATEGORY
                  </label>
                  <select
                    id="product-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className={`${inputClass} bg-white`}
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="product-fabric" className={labelClass}>
                    FABRIC
                  </label>
                  <input
                    id="product-fabric"
                    required
                    value={form.fabric}
                    onChange={(e) =>
                      setForm({ ...form, fabric: e.target.value })
                    }
                    className={inputClass}
                    placeholder="e.g. Pure Silk"
                  />
                </div>

                <div className="border border-[#E9E1D5] bg-[#F7F2E9]/55 p-4">
                  <label htmlFor="product-stock" className={labelClass}>
                    AVAILABLE STOCK
                  </label>
                  <input
                    id="product-stock"
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    className={inputClass}
                    placeholder="10"
                  />
                  <p className="mt-2 text-[10px] leading-5 text-[#292820]/45">
                    Number of pieces available for sale.
                  </p>
                </div>

                <div className="border border-[#E9E1D5] bg-[#F7F2E9]/55 p-4">
                  <label htmlFor="product-threshold" className={labelClass}>
                    LOW STOCK ALERT THRESHOLD
                  </label>
                  <input
                    id="product-threshold"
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
                    className={inputClass}
                    placeholder="5"
                  />
                  <p className="mt-2 text-[10px] leading-5 text-[#292820]/45">
                    Alert when inventory reaches this quantity.
                  </p>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="product-image" className={labelClass}>
                    PRODUCT IMAGE URL
                  </label>
                  <input
                    id="product-image"
                    required
                    type="url"
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
                    className={inputClass}
                    placeholder="https://example.com/image.jpg"
                  />

                  {form.image.trim() && (
                    <div className="mt-3 flex items-center gap-3 border border-[#E9E1D5] bg-[#F7F2E9]/40 p-3">
                      <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-[#E9E1D5]">
                        <Image
                          src={form.image}
                          alt="Product preview"
                          fill
                          unoptimized
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <p className="break-all text-[10px] leading-5 text-[#292820]/50">
                        Image preview
                      </p>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="product-description" className={labelClass}>
                    DESCRIPTION
                  </label>
                  <textarea
                    id="product-description"
                    required
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className={`${inputClass} resize-y`}
                    placeholder="Describe the craftsmanship, design and details of this saree..."
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="product-care" className={labelClass}>
                    CARE INSTRUCTIONS
                  </label>
                  <input
                    id="product-care"
                    required
                    value={form.care}
                    onChange={(e) =>
                      setForm({ ...form, care: e.target.value })
                    }
                    className={inputClass}
                    placeholder="e.g. Dry clean only"
                  />
                </div>

                <div className="md:col-span-2 border border-[#E9E1D5] bg-[#F7F2E9]/55 p-4">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          isActive: e.target.checked,
                        })
                      }
                      className="h-4 w-4 accent-[#542B31]"
                    />
                    <span className="text-xs font-medium text-[#542B31]">
                      Make this product visible on the customer website
                    </span>
                  </label>
                  <p className="ml-7 mt-1 text-[10px] leading-5 text-[#292820]/45">
                    Inactive products remain available in your admin inventory.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E9E1D5] bg-[#FDFCF9] p-4 sm:flex-row sm:px-7 sm:py-5">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#542B31] px-8 py-4 text-[10px] tracking-[0.18em] text-white transition hover:bg-[#6B3940] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
                >
                  {saving
                    ? "SAVING..."
                    : editingId !== null
                      ? "SAVE CHANGES"
                      : "ADD PRODUCT"}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="border border-[#E9E1D5] px-8 py-4 text-[10px] tracking-[0.18em] text-[#542B31] transition hover:bg-[#F7F2E9] disabled:opacity-40"
                >
                  CANCEL
                </button>
              </div>
            </form>
          )}

          {/* Product List */}
          <div className="overflow-hidden border border-[#E9E1D5] bg-white">
            {filteredProducts.length === 0 ? (
              <div className="px-5 py-16 text-center sm:py-20">
                <p className="font-serif text-2xl text-[#542B31]">
                  No products found
                </p>
                <p className="mt-2 text-xs text-[#292820]/50">
                  {search
                    ? "Try a different search term."
                    : "Your collection is currently empty."}
                </p>
                {!search && (
                  <button
                    type="button"
                    onClick={openAddForm}
                    className="mt-6 text-[10px] tracking-[0.15em] text-[#542B31] underline underline-offset-4 hover:text-[#B89A65]"
                  >
                    ADD YOUR FIRST PRODUCT
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#E9E1D5]">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="grid grid-cols-[76px_minmax(0,1fr)] gap-x-4 gap-y-4 p-4 transition hover:bg-[#FDFCF9] sm:grid-cols-[100px_minmax(0,1fr)_auto] sm:items-center sm:gap-5 sm:p-5 lg:p-6"
                  >
                    {/* Image */}
                    <div className="relative h-24 w-[76px] shrink-0 overflow-hidden bg-[#E9E1D5] sm:h-32 sm:w-[100px]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="100px"
                        className={`object-cover transition duration-500 hover:scale-105 ${
                          !product.isActive ? "opacity-50" : ""
                        }`}
                      />
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 self-center">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[8px] tracking-[0.2em] text-[#B89A65] sm:text-[9px]">
                          {product.categoryName}
                        </p>

                        <span
                          className={`border px-2 py-1 text-[8px] tracking-wider ${
                            product.isActive
                              ? "border-green-200 bg-green-50 text-green-700"
                              : "border-[#E9E1D5] bg-[#F7F2E9] text-[#777]"
                          }`}
                        >
                          {product.isActive ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </div>

                      <h3 className="mt-1.5 break-words font-serif text-base leading-snug text-[#542B31] sm:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-[10px] text-[#292820]/50 sm:text-xs">
                        {product.fabric}
                      </p>

                      <p className="mt-2 font-medium text-xs text-[#292820] sm:mt-3 sm:text-sm">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <StockBadge
                          stock={product.stock}
                          lowStockThreshold={product.lowStockThreshold}
                        />
                        <span className="text-[9px] text-[#292820]/50 sm:text-[10px]">
                          {product.stock} units available
                        </span>
                      </div>
                    </div>

                    {/* Actions and Stock */}
                    <div className="col-span-2 flex flex-col gap-3 border-t border-[#E9E1D5] pt-3 sm:col-span-1 sm:items-end sm:border-0 sm:pt-0">
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <label
                          htmlFor={`stock-${product.id}`}
                          className="text-[9px] tracking-[0.12em] text-[#292820]/50"
                        >
                          STOCK
                        </label>

                        <input
                          id={`stock-${product.id}`}
                          type="number"
                          min="0"
                          step="1"
                          value={
                            stockDrafts[product.id] ?? String(product.stock)
                          }
                          disabled={
                            savingStockId === product.id ||
                            !product.isActive
                          }
                          onChange={(e) =>
                            setStockDrafts((current) => ({
                              ...current,
                              [product.id]: e.target.value,
                            }))
                          }
                          onBlur={(e) =>
                            void handleStockUpdate(product, e.target.value)
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.currentTarget.blur();
                            }
                          }}
                          aria-label={`Update stock for ${product.name}`}
                          className="w-[72px] border border-[#E9E1D5] bg-[#F7F2E9] px-2 py-2 text-xs outline-none focus:border-[#B89A65] disabled:opacity-50"
                        />

                        {savingStockId === product.id && (
                          <span className="text-[9px] text-[#B89A65]">
                            Saving...
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:flex">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          className="border border-[#B89A65]/70 px-4 py-2.5 text-[9px] tracking-[0.12em] text-[#542B31] transition hover:bg-[#F7F2E9] sm:px-5"
                        >
                          EDIT
                        </button>

                        <button
                          type="button"
                          disabled={updatingStatusId === product.id}
                          onClick={() => void handleStatusToggle(product)}
                          className={`border px-4 py-2.5 text-[9px] tracking-[0.12em] transition disabled:opacity-50 sm:px-5 ${
                            product.isActive
                              ? "border-[#D9B8B8] text-[#984848] hover:bg-red-50"
                              : "border-green-200 text-green-700 hover:bg-green-50"
                          }`}
                        >
                          {updatingStatusId === product.id
                            ? "SAVING..."
                            : product.isActive
                              ? "DEACTIVATE"
                              : "ACTIVATE"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer Note */}
        <footer className="mt-7 border-t border-[#B89A65]/25 pt-5 sm:mt-9">
          <p className="text-center text-[9px] leading-5 text-[#292820]/45 sm:text-[10px]">
            VASUNDHARA · PRODUCT & INVENTORY MANAGEMENT
          </p>
        </footer>
      </div>
    </main>
  );
}
