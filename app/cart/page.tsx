"use client";

import { Suspense } from "react";
import CartPage from "./CartPage";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading cart...</div>}>
      <CartPage />
    </Suspense>
  );
}
