
import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type OrderRequest = {
  customer?: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  items?: {
    productId?: string;
    quantity?: number;
  }[];
};

function isValidText(value: unknown, minLength: number, maxLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length >= minLength &&
    value.trim().length <= maxLength
  );
}

export async function POST(request: NextRequest) {
  try {
    const body: OrderRequest = await request.json();

    const customer = body.customer;
    const items = body.items;

    if (!customer || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Customer details and cart items are required." },
        { status: 400 }
      );
    }

    if (items.length > 50) {
      return NextResponse.json(
        { error: "Too many products in one order." },
        { status: 400 }
      );
    }

    const name = customer.name?.trim() ?? "";
    const email = customer.email?.trim().toLowerCase() ?? "";
    const phone = customer.phone?.trim() ?? "";
    const address = customer.address?.trim() ?? "";
    const city = customer.city?.trim() ?? "";
    const state = customer.state?.trim() ?? "";
    const pincode = customer.pincode?.trim() ?? "";

    if (
      !isValidText(name, 3, 100) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[6-9]\d{9}$/.test(phone) ||
      !isValidText(address, 10, 300) ||
      !isValidText(city, 2, 100) ||
      !isValidText(state, 2, 100) ||
      !/^\d{6}$/.test(pincode)
    ) {
      return NextResponse.json(
        { error: "Please provide valid customer and delivery details." },
        { status: 400 }
      );
    }

    // Combine duplicate product IDs before sending them to the database.
    const quantities = new Map<string, number>();

    for (const item of items) {
      const productId = item?.productId;
      const quantity = item?.quantity;

      if (
        typeof productId !== "string" ||
        !UUID_REGEX.test(productId) ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 100
      ) {
        return NextResponse.json(
          { error: "One or more cart items are invalid." },
          { status: 400 }
        );
      }

      const updatedQuantity =
        (quantities.get(productId) ?? 0) + quantity;

      if (updatedQuantity > 100) {
        return NextResponse.json(
          { error: "Invalid product quantity." },
          { status: 400 }
        );
      }

      quantities.set(productId, updatedQuantity);
    }

    const orderItems = Array.from(quantities.entries()).map(
      ([productId, quantity]) => ({
        product_id: productId,
        quantity,
      })
    );

    const supabase = createServiceClient();

    const { data, error } = await supabase.rpc("place_cod_order", {
      p_customer_name: name,
      p_email: email,
      p_phone: phone,
      p_address: address,
      p_city: city,
      p_state: state,
      p_pincode: pincode,
      p_items: orderItems,
    });

    if (error) {
      console.error("Order database operation failed:", error.message);

      const safeMessages = [
        "Cart is empty.",
        "Too many products in one order.",
        "Invalid product ID.",
        "Invalid product quantity.",
        "A product is unavailable.",
      ];

      const safeMessage = safeMessages.find((message) =>
        error.message.includes(message)
      );

      const isStockError =
        error.message.includes("Insufficient stock");

      if (safeMessage || isStockError) {
        return NextResponse.json(
          {
            error: isStockError
              ? error.message
              : safeMessage,
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        { error: "Unable to place your order. Please try again." },
        { status: 500 }
      );
    }

    if (!data || typeof data !== "object" || !("order_number" in data)) {
      return NextResponse.json(
        { error: "Order confirmation could not be generated." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        order: data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while placing your order." },
      { status: 500 }
    );
  }
}
