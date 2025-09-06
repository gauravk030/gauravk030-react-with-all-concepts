"use client";

import { useActionState } from "react";
import { addToCart } from "./Actions";

/**
 * useActionState helps you manage state that results from performing a form-related action, 
 * especially useful for server-side form actions.
 */

type AddToCartFormProps = {
  itemID: string;
  itemTitle: string;
};

function AddToCartForm({ itemID, itemTitle }: AddToCartFormProps) {
  const [message, formAction, isPending] = useActionState<string, FormData>(addToCart,'');

  return (
    <form action={formAction}>
      <h2>{itemTitle}</h2>
      <input type="hidden" name="itemID" value={itemID} />
      <button type="submit">Add to Cart</button>
      <div>{isPending ? "Loading..." : message}</div>
    </form>
  );
}

export default function App1() {
  return (
    <>
      <AddToCartForm itemID="1" itemTitle="JavaScript: The Definitive Guide" />
      <AddToCartForm itemID="2" itemTitle="JavaScript: The Good Parts" />
    </>
  );
}
