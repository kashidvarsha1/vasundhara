
"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";

import type { Product } from "@/data/products";
import { useAdminDemo } from "@/context/AdminDemoContext";

const categories = [
  { value: "banarasi", label: "Banarasi" },
  { value: "paithani", label: "Paithani" },
  { value: "organza", label: "Organza" },
  { value: "handloom", label: "Handloom" },
];

type ProductForm = {
  name: string;
  price: string;
  category: string;
  image: string;
  description: string;
  fabric: string;
  care: string;
  stock: string;
  lowStockThreshold: string;
  isActive: boolean;
};

type FilterStatus = "all" | "active" | "inactive" | "low" | "out";

const emptyForm: ProductForm = {
  name: "",
  price: "",
  category: "banarasi",
  image: "",
  description: "",
  fabric: "",
  care: "",
  stock: "0",
  lowStockThreshold: "5",
  isActive: true,
};

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const createSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function getCategoryName(category: string) {
  return (
    categories.find((item) => item.value === category)?.label.toUpperCase() ??
    category.toUpperCase()
  );
}

function getStockState(product: Product) {
  if (product.stock <= 0) {
    return {
      label: "Out of stock",
      className: "bg-red-50 text-red-700",
    };
  }

  if (product.stock <= product.lowStockThreshold) {
    return {
      label: "Low stock",
      className: "bg-amber-50 text-amber-800",
    };
  }

  return {
    label: "In stock",
    className: "bg-emerald-50 text-emerald-700",
  };
}

export default function AdminProductsPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
  } = useAdminDemo();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] =
    useState<FilterStatus>("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);

  const [imageError, setImageError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const [stockDrafts, setStockDrafts] = useState<
    Record<string, string>
  >({});

  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlsRef = useRef<Set<string>>(new Set());

  // Revoke all locally-created image previews when this page unmounts.
  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      objectUrlsRef.current.clear();
    };
  }, []);

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter((p) => p.isActive).length;
    const inactive = total - active;
    const stockUnits = products.reduce(
      (sum, p) => sum + Math.max(0, p.stock),
      0
    );

    const lowStock = products.filter(
      (p) => p.stock > 0 && p.stock <= p.lowStockThreshold
    ).length;

    const outOfStock = products.filter(
      (p) => p.stock <= 0
    ).length;

    return {
      total,
      active,
      inactive,
      stockUnits,
      lowStock,
      outOfStock,
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesSearch =
          !query ||
          product.name.toLowerCase().includes(query) ||
          product.categoryName.toLowerCase().includes(query) ||
          product.fabric.toLowerCase().includes(query) ||
          product.slug.toLowerCase().includes(query);

        const matchesCategory =
          categoryFilter === "all" ||
          product.category === categoryFilter;

        let matchesStatus = true;

        if (statusFilter === "active") {
          matchesStatus = product.isActive;
        } else if (statusFilter === "inactive") {
          matchesStatus = !product.isActive;
        } else if (statusFilter === "low") {
          matchesStatus =
            product.stock > 0 &&
            product.stock <= product.lowStockThreshold;
        } else if (statusFilter === "out") {
          matchesStatus = product.stock <= 0;
        }

        return (
          matchesSearch &&
          matchesCategory &&
          matchesStatus
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [products, search, categoryFilter, statusFilter]);

  function clearMessages() {
    setFeedback("");
    setError("");
  }

  function openAddForm() {
    clearMessages();
    setEditingId(null);
    setForm(emptyForm);
    setImageError("");
    setIsFormOpen(true);
  }

  function openEditForm(product: Product) {
    clearMessages();
    setEditingId(product.id);
    setImageError("");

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

    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setImageError("");
  }

  function updateField<K extends keyof ProductForm>(
    field: K,
    value: ProductForm[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleImageChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    objectUrlsRef.current.add(previewUrl);

    setForm((current) => ({
      ...current,
      image: previewUrl,
    }));

    // Allows selecting the same file again if needed.
    event.target.value = "";
  }

  function validateForm(): string | null {
    const name = form.name.trim();
    const price = Number(form.price);
    const stock = Number(form.stock);
    const threshold = Number(form.lowStockThreshold);

    if (!name) {
      return "Please enter a product name.";
    }

    if (name.length > 70) {
      return "Product name must be 70 characters or less.";
    }

    const duplicate = products.some(
      (product) =>
        product.id !== editingId &&
        product.name.trim().toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
      return "A product with this name already exists.";
    }

    if (!Number.isFinite(price) || price <= 0) {
      return "Enter a valid product price greater than zero.";
    }

    if (!Number.isInteger(stock) || stock < 0) {
      return "Stock must be a whole number greater than or equal to zero.";
    }

    if (!Number.isInteger(threshold) || threshold < 0) {
      return "Low-stock threshold must be a whole number greater than or equal to zero.";
    }

    if (!form.image.trim()) {
      return "Please add a product image URL or upload an image.";
    }

    if (!form.description.trim()) {
      return "Please enter a product description.";
    }

    if (!form.fabric.trim()) {
      return "Please enter fabric information.";
    }

    if (!form.care.trim()) {
      return "Please enter care instructions.";
    }

    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearMessages();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const categoryName = getCategoryName(form.category);
    const slug = createSlug(form.name);

    const productData = {
      slug,
      name: form.name.trim(),
      category: form.category,
      categoryName,
      price: Number(form.price),
      stock: Number(form.stock),
      lowStockThreshold: Number(form.lowStockThreshold),
      image: form.image.trim(),
      description: form.description.trim(),
      fabric: form.fabric.trim(),
      care: form.care.trim(),
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        const existingProduct = products.find(
          (product) => product.id === editingId
        );

        if (!existingProduct) {
          setError("This product no longer exists. Please refresh and try again.");
          return;
        }

        updateProduct({
          ...productData,
          id: editingId,
        });

        setFeedback("Product updated successfully.");
      } else {
        addProduct(productData);
        setFeedback("New product added successfully.");
      }

      closeForm();
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  function handleDelete(product: Product) {
    clearMessages();

    const confirmed = window.confirm(
      `Delete "${product.name}" from the demo catalogue? This action cannot be undone during this session.`
    );

    if (!confirmed) return;

    deleteProduct(product.id);

    setFeedback(`${product.name} has been deleted from the demo catalogue.`);

    if (editingId === product.id) {
      closeForm();
    }
  }

  function handleStatusToggle(product: Product) {
    clearMessages();

    const nextStatus = !product.isActive;

    const confirmed = window.confirm(
      `${nextStatus ? "Activate" : "Deactivate"} "${product.name}"?`
    );

    if (!confirmed) return;

    updateProduct({
      ...product,
      isActive: nextStatus,
    });

    setFeedback(
      `${product.name} is now ${nextStatus ? "active" : "inactive"}.`
    );
  }

  function handleStockChange(
    productId: string,
    value: string
  ) {
    setStockDrafts((current) => ({
      ...current,
      [productId]: value,
    }));
  }

  function handleStockSave(product: Product) {
    clearMessages();

    const draft = stockDrafts[product.id];

    if (draft === undefined) return;

    const value = Number(draft);

    if (
      draft.trim() === "" ||
      !Number.isInteger(value) ||
      value < 0
    ) {
      setError(
        `Enter a valid whole-number stock quantity for ${product.name}.`
      );

      setStockDrafts((current) => {
        const next = { ...current };
        delete next[product.id];
        return next;
      });

      return;
    }

    if (value === product.stock) {
      setStockDrafts((current) => {
        const next = { ...current };
        delete next[product.id];
        return next;
      });
      return;
    }

    updateStock(product.id, value);

    setStockDrafts((current) => {
      const next = { ...current };
      delete next[product.id];
      return next;
    });

    setFeedback(`Stock updated for ${product.name}.`);
  }

  function resetFilters() {
    setSearch("");
    setCategoryFilter("all");
    setStatusFilter("all");
  }

  const hasActiveFilters =
    search.trim() !== "" ||
    categoryFilter !== "all" ||
    statusFilter !== "all";

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-4 py-6 text-[#292820] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px] space-y-7">

        {/* Page heading */}
        <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A7950]">
              Catalogue management
            </p>

            <h1 className="font-serif text-3xl text-[#542B31] sm:text-4xl">
              Products
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#777168]">
              Manage your product catalogue, pricing and inventory
              from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#542B31] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#3F2025] focus:outline-none focus:ring-2 focus:ring-[#B89A65] focus:ring-offset-2"
          >
            <span className="text-lg leading-none">+</span>
            Add product
          </button>
        </section>

        {/* Demo notice */}
        <div className="flex gap-3 border border-[#D8C7A8] bg-[#F1EBDD] px-4 py-3">
          <span className="mt-0.5 text-[#8A6C3F]">ⓘ</span>
          <div>
            <p className="text-xs font-semibold text-[#542B31]">
              Interactive portfolio demo
            </p>
            <p className="mt-1 text-xs leading-5 text-[#777168]">
              Product changes are temporary and stored only in this
              demo session. Refreshing the page resets the sample data.
              Uploaded images are local previews and are not saved to
              permanent storage.
            </p>
          </div>
        </div>

        {/* Feedback */}
        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start justify-between gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback("")}
              aria-label="Dismiss success message"
              className="text-lg leading-none"
            >
              ×
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start justify-between gap-3 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error message"
              className="text-lg leading-none"
            >
              ×
            </button>
          </div>
        )}

        {/* Inventory overview */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777168]">
              Catalogue overview
            </h2>
            <span className="text-[11px] text-[#91897D]">
              Current demo inventory
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            <StatCard
              label="Total products"
              value={stats.total}
              detail="Catalogue size"
            />
            <StatCard
              label="Stock units"
              value={stats.stockUnits}
              detail="Across all products"
            />
            <StatCard
              label="Low stock"
              value={stats.lowStock}
              detail="Needs attention"
              tone="amber"
            />
            <StatCard
              label="Out of stock"
              value={stats.outOfStock}
              detail="Unavailable inventory"
              tone="red"
            />
            <StatCard
              label="Active"
              value={stats.active}
              detail="Visible products"
              tone="green"
            />
            <StatCard
              label="Inactive"
              value={stats.inactive}
              detail="Hidden products"
            />
          </div>
        </section>

        {/* Add / edit form */}
        {isFormOpen && (
          <section
            id="product-form"
            className="scroll-mt-6 border border-[#E1D8C9] bg-white p-4 shadow-sm sm:p-6"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#EEE8DE] pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7950]">
                  {editingId ? "Edit catalogue item" : "New catalogue item"}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#542B31]">
                  {editingId ? "Update product" : "Add a product"}
                </h2>
                <p className="mt-1 text-xs text-[#888176]">
                  Fields marked with * are required.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close product form"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E7DFD3] text-xl text-[#777168] transition hover:bg-[#F7F2E9]"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">

                {/* Main fields */}
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Product name *">
                      <input
                        value={form.name}
                        onChange={(e) =>
                          updateField("name", e.target.value)
                        }
                        maxLength={70}
                        placeholder="e.g. Royal Banarasi Silk"
                        className="form-input"
                        required
                      />
                    </FormField>

                    <FormField label="Price (₹) *">
                      <input
                        type="number"
                        min="1"
                        step="0.01"
                        value={form.price}
                        onChange={(e) =>
                          updateField("price", e.target.value)
                        }
                        placeholder="8990"
                        className="form-input"
                        required
                      />
                    </FormField>

                    <FormField label="Category *">
                      <select
                        value={form.category}
                        onChange={(e) =>
                          updateField("category", e.target.value)
                        }
                        className="form-input"
                      >
                        {categories.map((category) => (
                          <option
                            key={category.value}
                            value={category.value}
                          >
                            {category.label}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField label="Fabric *">
                      <input
                        value={form.fabric}
                        onChange={(e) =>
                          updateField("fabric", e.target.value)
                        }
                        placeholder="e.g. Pure silk"
                        className="form-input"
                        required
                      />
                    </FormField>
                  </div>

                  <FormField label="Product description *">
                    <textarea
                      value={form.description}
                      onChange={(e) =>
                        updateField("description", e.target.value)
                      }
                      rows={3}
                      placeholder="Describe the product..."
                      className="form-input resize-y"
                      required
                    />
                  </FormField>

                  <FormField label="Care instructions *">
                    <textarea
                      value={form.care}
                      onChange={(e) =>
                        updateField("care", e.target.value)
                      }
                      rows={2}
                      placeholder="Add care instructions..."
                      className="form-input resize-y"
                      required
                    />
                  </FormField>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Available stock *">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={form.stock}
                        onChange={(e) =>
                          updateField("stock", e.target.value)
                        }
                        className="form-input"
                        required
                      />
                    </FormField>

                    <FormField label="Low-stock threshold *">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={form.lowStockThreshold}
                        onChange={(e) =>
                          updateField(
                            "lowStockThreshold",
                            e.target.value
                          )
                        }
                        className="form-input"
                        required
                      />
                    </FormField>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 border border-[#E9E1D5] bg-[#FAF8F4] p-4">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        updateField("isActive", e.target.checked)
                      }
                      className="mt-0.5 accent-[#542B31]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[#542B31]">
                        Publish product
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[#888176]">
                        Active products are marked as visible in this
                        demo catalogue.
                      </span>
                    </span>
                  </label>
                </div>

                {/* Image preview */}
                <div className="space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#777168]">
                    Product image *
                  </p>

                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F2E9]">
                    {form.image ? (
                      <Image
                        src={form.image}
                        alt="Product preview"
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 280px"
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-[#A69C8C]">
                        <span className="text-4xl">▧</span>
                        <span className="text-xs">
                          Image preview
                        </span>
                      </div>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    aria-label="Upload product image"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full border border-[#542B31] px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#542B31] transition hover:bg-[#F7F2E9]"
                  >
                    Upload image
                  </button>

                  <p className="text-center text-[11px] text-[#91897D]">
                    JPG, PNG or WebP · Maximum 5 MB
                  </p>

                  <div className="space-y-2">
                    <label
                      htmlFor="product-image-url"
                      className="block text-xs font-medium text-[#625C52]"
                    >
                      Or paste an image URL
                    </label>

                    <input
                      id="product-image-url"
                      type="url"
                      value={
                        form.image.startsWith("blob:")
                          ? ""
                          : form.image
                      }
                      onChange={(e) =>
                        updateField("image", e.target.value)
                      }
                      placeholder="https://example.com/image.jpg"
                      className="form-input text-xs"
                    />
                  </div>

                  {form.image && (
                    <button
                      type="button"
                      onClick={() => {
                        updateField("image", "");
                        setImageError("");
                      }}
                      className="w-full py-2 text-xs text-red-700 hover:underline"
                    >
                      Remove image
                    </button>
                  )}

                  {imageError && (
                    <p role="alert" className="text-xs text-red-700">
                      {imageError}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EEE8DE] pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeForm}
                  className="border border-[#DCD3C6] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#625C52] transition hover:bg-[#F7F2E9]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-[#542B31] px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#3F2025]"
                >
                  {editingId ? "Save changes" : "Add product"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Filters */}
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl text-[#542B31]">
                Product catalogue
              </h2>
              <p className="mt-1 text-xs text-[#888176]">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="self-start text-xs font-semibold text-[#8A5D43] underline underline-offset-4 hover:text-[#542B31] sm:self-auto"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="grid gap-3 rounded-sm border border-[#E5DCCF] bg-white p-3 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1fr)_190px_190px]">
            <div className="relative">
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, fabric, category..."
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="category-filter" className="sr-only">
                Filter by category
              </label>
              <select
                id="category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="form-input"
              >
                <option value="all">All categories</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="status-filter" className="sr-only">
                Filter by status
              </label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as FilterStatus)
                }
                className="form-input"
              >
                <option value="all">All statuses</option>
                <option value="active">Active products</option>
                <option value="inactive">Inactive products</option>
                <option value="low">Low stock</option>
                <option value="out">Out of stock</option>
              </select>
            </div>
          </div>
        </section>

        {/* Desktop table */}
        <section className="hidden overflow-hidden border border-[#E5DCCF] bg-white lg:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-[#F8F5EF]">
                <tr className="border-b border-[#E9E1D5] text-[10px] uppercase tracking-[0.14em] text-[#82796D]">
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-4 py-4 font-semibold">Category</th>
                  <th className="px-4 py-4 font-semibold">Price</th>
                  <th className="px-4 py-4 font-semibold">Stock</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EBE3]">
                {filteredProducts.map((product) => {
                  const stockState = getStockState(product);

                  return (
                    <tr
                      key={product.id}
                      className="transition hover:bg-[#FCFAF6]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex min-w-[230px] items-center gap-3">
                          <div className="relative h-[72px] w-[54px] shrink-0 overflow-hidden bg-[#F7F2E9]">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              unoptimized
                              sizes="54px"
                              className="object-contain"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="line-clamp-2 text-sm font-semibold text-[#542B31]">
                              {product.name}
                            </p>
                            <p className="mt-1 text-[10px] text-[#999084]">
                              {product.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-xs text-[#6E675D]">
                          {product.categoryName}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-sm font-semibold tabular-nums text-[#292820]">
                          {currency(product.price)}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <input
                            aria-label={`Stock quantity for ${product.name}`}
                            type="number"
                            min="0"
                            step="1"
                            value={
                              stockDrafts[product.id] ??
                              String(product.stock)
                            }
                            onChange={(e) =>
                              handleStockChange(
                                product.id,
                                e.target.value
                              )
                            }
                            onBlur={() => handleStockSave(product)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.currentTarget.blur();
                              }
                            }}
                            className="w-[66px] border border-[#E5DCCF] bg-white px-2 py-2 text-center text-xs tabular-nums outline-none focus:border-[#9A7950]"
                          />
                          <span
                            className={`whitespace-nowrap px-2 py-1 text-[10px] font-medium ${stockState.className}`}
                          >
                            {stockState.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] text-[#A39A8D]">
                          Alert at {product.lowStockThreshold}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs ${
                            product.isActive
                              ? "text-emerald-700"
                              : "text-[#8B8377]"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              product.isActive
                                ? "bg-emerald-600"
                                : "bg-[#A39A8D]"
                            }`}
                          />
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => openEditForm(product)}
                            className="text-xs font-semibold text-[#72513E] underline underline-offset-4 hover:text-[#542B31]"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStatusToggle(product)}
                            className="text-xs text-[#777168] hover:text-[#542B31]"
                          >
                            {product.isActive ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            className="text-xs text-red-700 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <EmptyState
              hasFilters={hasActiveFilters}
              onReset={resetFilters}
              onAdd={openAddForm}
            />
          )}
        </section>

        {/* Mobile and tablet cards */}
        <section className="grid gap-3 lg:hidden">
          {filteredProducts.map((product) => {
            const stockState = getStockState(product);

            return (
              <article
                key={product.id}
                className="border border-[#E5DCCF] bg-white p-3 sm:p-4"
              >
                <div className="flex gap-3">
                  <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#F7F2E9] sm:h-36 sm:w-28">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9A7950]">
                        {product.categoryName}
                      </span>

                      <span
                        className={`text-[10px] ${
                          product.isActive
                            ? "text-emerald-700"
                            : "text-[#8B8377]"
                        }`}
                      >
                        {product.isActive ? "● Active" : "● Inactive"}
                      </span>
                    </div>

                    <h3 className="mt-2 line-clamp-2 font-serif text-lg leading-snug text-[#542B31]">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-[11px] text-[#999084]">
                      {product.fabric}
                    </p>

                    <p className="mt-3 text-sm font-semibold text-[#292820]">
                      {currency(product.price)}
                    </p>

                    <span
                      className={`mt-2 inline-flex px-2 py-1 text-[10px] ${stockState.className}`}
                    >
                      {stockState.label} · {product.stock} units
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-[#F0EBE3] pt-3">
                  <div>
                    <label
                      htmlFor={`mobile-stock-${product.id}`}
                      className="mb-1 block text-[10px] uppercase tracking-wider text-[#888176]"
                    >
                      Update stock
                    </label>

                    <input
                      id={`mobile-stock-${product.id}`}
                      type="number"
                      min="0"
                      step="1"
                      value={
                        stockDrafts[product.id] ??
                        String(product.stock)
                      }
                      onChange={(e) =>
                        handleStockChange(product.id, e.target.value)
                      }
                      onBlur={() => handleStockSave(product)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.currentTarget.blur();
                        }
                      }}
                      className="w-24 border border-[#E5DCCF] px-3 py-2 text-xs outline-none focus:border-[#9A7950]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openEditForm(product)}
                      className="text-xs font-semibold text-[#72513E] underline underline-offset-4"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusToggle(product)}
                      className="text-xs text-[#777168]"
                    >
                      {product.isActive ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      className="text-xs text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {filteredProducts.length === 0 && (
            <div className="border border-[#E5DCCF] bg-white">
              <EmptyState
                hasFilters={hasActiveFilters}
                onReset={resetFilters}
                onAdd={openAddForm}
              />
            </div>
          )}
        </section>
      </div>

      {/* Shared input styles */}
      <style jsx global>{`
        .form-input {
          width: 100%;
          min-height: 44px;
          border: 1px solid #e5dccf;
          background: #fff;
          padding: 10px 12px;
          color: #292820;
          font-size: 13px;
          outline: none;
          transition: border-color 150ms ease;
        }

        .form-input:focus {
          border-color: #9a7950;
        }

        .form-input::placeholder {
          color: #aaa195;
        }
      `}</style>
    </main>
  );
}

function StatCard({
  label,
  value,
  detail,
  tone = "default",
}: {
  label: string;
  value: number;
  detail: string;
  tone?: "default" | "amber" | "red" | "green";
}) {
  const valueColor = {
    default: "text-[#542B31]",
    amber: "text-amber-700",
    red: "text-red-700",
    green: "text-emerald-700",
  }[tone];

  return (
    <div className="min-h-[112px] border border-[#E5DCCF] bg-white p-4">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#888176]">
        {label}
      </p>

      <p className={`mt-3 text-2xl font-semibold tabular-nums ${valueColor}`}>
        {value.toLocaleString("en-IN")}
      </p>

      <p className="mt-1 text-[10px] text-[#A39A8D]">
        {detail}
      </p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-[#625C52]">
        {label}
      </label>
      {children}
    </div>
  );
}

function EmptyState({
  hasFilters,
  onReset,
  onAdd,
}: {
  hasFilters: boolean;
  onReset: () => void;
  onAdd: () => void;
}) {
  return (
    <div className="flex min-h-[230px] flex-col items-center justify-center px-5 py-10 text-center">
      <span className="text-3xl text-[#B89A65]">◇</span>

      <h3 className="mt-3 font-serif text-xl text-[#542B31]">
        {hasFilters ? "No matching products" : "Your catalogue is empty"}
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-5 text-[#888176]">
        {hasFilters
          ? "Try changing your search or filters to find the product you are looking for."
          : "Add your first product to start building the catalogue."}
      </p>

      {hasFilters ? (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 text-xs font-semibold text-[#72513E] underline underline-offset-4"
        >
          Clear filters
        </button>
      ) : (
        <button
          type="button"
          onClick={onAdd}
          className="mt-4 bg-[#542B31] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Add first product
        </button>
      )}
    </div>
  );
}
