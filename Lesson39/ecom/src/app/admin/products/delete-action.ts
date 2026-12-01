'use server';

import { revalidatePath } from 'next/cache';

import { requireAdmin } from '@/lib/auth0';
import { deleteProduct } from '@/lib/products';

export type DeleteProductState =
  | { success: true }
  | { success: false; error: string }
  | null;

export async function deleteProductAction(
  _previousState: DeleteProductState,
  formData: FormData,
): Promise<DeleteProductState> {
  await requireAdmin();

  const id = String(formData.get('id') ?? '');

  try {
    await deleteProduct(id);
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'Image deletion failed, so the product was kept.',
    };
  }

  revalidatePath('/admin/products');
  revalidatePath('/');
  return { success: true };
}
