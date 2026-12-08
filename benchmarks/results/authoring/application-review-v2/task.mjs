export async function readDocument(user, documentId, store, cache) {
  if (cache.has(documentId)) return cache.get(documentId);
  const document = await store.load(documentId);
  if (document.ownerId !== user.id) throw new Error('Forbidden');
  cache.set(documentId, document);
  return document;
}

export async function updateTitle(document, title, store) {
  const updated = { ...document, title };
  store.save(updated);
  return { ok: true, document: updated };
}
