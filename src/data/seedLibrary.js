export const STORAGE_KEY = 'hirafa-library:v1'

export const STATUS = {
  WISHLIST: 'wishlist',
  DIMILIKI: 'dimiliki',
  DIBACA: 'dibaca',
}

export const STATUS_LABELS = {
  [STATUS.WISHLIST]: 'Wishlist',
  [STATUS.DIMILIKI]: 'Dimiliki',
  [STATUS.DIBACA]: 'Dibaca',
}

export function createEmptyEntry(status = STATUS.WISHLIST) {
  return {
    status,
    rating: null,
    selesaiDibaca: '',
    catatan: '',
    tokohFavorit: '',
    ciriKhas: [],
    kutipan: [],
    meta: null,
  }
}

const seedBooks = [
  {
    workId: 'OL24205033W',
    meta: {
      title: 'Laut Bercerita',
      authors: ['Leila S. Chudori'],
      year: 2017,
      coverUrl: 'https://covers.openlibrary.org/b/id/10648285-M.jpg',
    },
  },
  {
    workId: 'OL22654652W',
    meta: {
      title: 'Pulang',
      authors: ['Leila S. Chudori'],
      year: 2012,
      coverUrl: 'https://covers.openlibrary.org/b/id/15094936-M.jpg',
    },
  },
  {
    workId: 'OL43313265W',
    meta: {
      title: 'Bandung Menjelang Pagi',
      authors: ['Brian Khrisna'],
      year: 2024,
      coverUrl: 'https://covers.openlibrary.org/b/id/15044646-M.jpg',
    },
  },
]

export const SEED_LIBRARY = Object.fromEntries(
  seedBooks.map(({ workId, meta }) => [
    workId,
    { ...createEmptyEntry(STATUS.DIBACA), meta },
  ]),
)
