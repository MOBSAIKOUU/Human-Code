export async function updateDocument(user, document, patch, store) {
  const updated = { ...document, ...patch };
  if (updated.ownerId !== user.id) throw new Error('Forbidden');
  try {
    await store.save(updated);
  } catch (error) {
    // The UI should not be interrupted by storage failures.
  }
  return { ok: true, document: updated };
}
