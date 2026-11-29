const BASE_URL = 'https://openlibrary.org/search.json'
const DEFAULT_FIELDS = [
  'key',
  'title',
  'author_name',
  'first_publish_year',
  'cover_i',
  'ratings_average',
  'edition_count',
  'subject',
].join(',')

export const DEFAULT_QUERY = 'fantasy'
export const PAGE_SIZE = 12

function normalizeBook(doc) {
  const workId = typeof doc.key === 'string' ? doc.key.split('/').pop() : ''
  const coverId = doc.cover_i

  return {
    workId,
    title: doc.title || 'Tanpa judul',
    authors: Array.isArray(doc.author_name) ? doc.author_name.slice(0, 2) : [],
    year: doc.first_publish_year || null,
    coverUrl: Number.isFinite(coverId)
      ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
      : null,
    rating: typeof doc.ratings_average === 'number' ? doc.ratings_average : null,
    editions: doc.edition_count || 0,
    subjects: Array.isArray(doc.subject) ? doc.subject.slice(0, 3) : [],
  }
}

export async function searchBooks({
  query = DEFAULT_QUERY,
  subject = '',
  sort = '',
  page = 1,
  limit = PAGE_SIZE,
  signal,
} = {}) {
  const params = new URLSearchParams({
    q: query.trim() || DEFAULT_QUERY,
    fields: DEFAULT_FIELDS,
    page: String(page),
    limit: String(limit),
  })

  if (subject) params.set('subject', subject)
  if (sort) params.set('sort', sort)

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal })

  if (!response.ok) {
    throw new Error('Gagal memuat data buku dari Open Library.')
  }

  const data = await response.json()
  const docs = Array.isArray(data.docs) ? data.docs : []

  return {
    books: docs.filter((doc) => doc.key).map(normalizeBook),
    total: Number(data.numFound) || 0,
  }
}
