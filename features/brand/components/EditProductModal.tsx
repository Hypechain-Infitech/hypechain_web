"use client";

import ProductModalForm, { type ProductModalProps } from "./ProductModalForm";

export default function EditProductModal(props: ProductModalProps) {
  return <ProductModalForm {...props} />;
}
