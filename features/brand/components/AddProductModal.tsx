"use client";

import ProductModalForm, { type ProductModalProps } from "./ProductModalForm";

export default function AddProductModal(
  props: Omit<ProductModalProps, "editingIndex">,
) {
  return <ProductModalForm {...props} editingIndex={null} />;
}
