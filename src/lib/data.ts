export interface MediaItem {
  id: number;
  title: string;
  type: 'image' | 'video' | 'pdf';
  url: number | string; // number for require(), string for remote URLs
  thumbnail?: number | string;
}

export interface Book {
  id: string;
  title: string;
  cover: number | string; // number for require(), string for remote URLs
  items: MediaItem[];
}

const BOOK1_ITEMS: MediaItem[] = [
  { id: 1, title: 'Book1/Bia1', type: 'image', url: require('../../assets/images/Book1/Bia1.png') },
  {
    id: 2,
    title: 'Book1/Sach12',
    type: 'image',
    url: require('../../assets/images/Book1/Sach12.jpg'),
  },
  {
    id: 3,
    title: 'Book1/Sach13',
    type: 'image',
    url: require('../../assets/images/Book1/Sach13.jpg'),
  },
  {
    id: 4,
    title: 'Book1/Sach14',
    type: 'image',
    url: require('../../assets/images/Book1/Sach14.jpg'),
  },
  {
    id: 5,
    title: 'Book1/Sach15',
    type: 'image',
    url: require('../../assets/images/Book1/Sach15.jpg'),
  },
  {
    id: 6,
    title: 'Book1/Sach16',
    type: 'image',
    url: require('../../assets/images/Book1/Sach16.jpg'),
  },
  {
    id: 7,
    title: 'Book1/Sach17',
    type: 'image',
    url: require('../../assets/images/Book1/Sach17.jpg'),
  },
  {
    id: 8,
    title: 'Book1/Sach18',
    type: 'image',
    url: require('../../assets/images/Book1/Sach18.jpg'),
  },
  {
    id: 9,
    title: 'Book1/Sach19',
    type: 'image',
    url: require('../../assets/images/Book1/Sach19.jpg'),
  },
  {
    id: 10,
    title: 'Book1/Sach110',
    type: 'image',
    url: require('../../assets/images/Book1/Sach110.jpg'),
  },
  {
    id: 11,
    title: 'Book1/Sach111',
    type: 'image',
    url: require('../../assets/images/Book1/Sach111.jpg'),
  },
  {
    id: 12,
    title: 'Book1/Sach112',
    type: 'image',
    url: require('../../assets/images/Book1/Sach112.jpg'),
  },
  {
    id: 13,
    title: 'Book1/Sach113',
    type: 'image',
    url: require('../../assets/images/Book1/Sach113.jpg'),
  },
  {
    id: 14,
    title: 'Book1/Sach114',
    type: 'image',
    url: require('../../assets/images/Book1/Sach114.jpg'),
  },
  {
    id: 15,
    title: 'Book1/Sach115',
    type: 'image',
    url: require('../../assets/images/Book1/Sach115.jpg'),
  },
];

const BOOK2_ITEMS: MediaItem[] = [
  { id: 1, title: 'Book2/Bia2', type: 'image', url: require('../../assets/images/Book2/Bia2.png') },
  {
    id: 2,
    title: 'Book2/Sach22',
    type: 'image',
    url: require('../../assets/images/Book2/Sach22.jpg'),
  },
  {
    id: 3,
    title: 'Book2/Sach23',
    type: 'image',
    url: require('../../assets/images/Book2/Sach23.jpg'),
  },
  {
    id: 4,
    title: 'Book2/Sach24',
    type: 'image',
    url: require('../../assets/images/Book2/Sach24.jpg'),
  },
  {
    id: 5,
    title: 'Book2/Sach25',
    type: 'image',
    url: require('../../assets/images/Book2/Sach25.jpg'),
  },
  {
    id: 6,
    title: 'Book2/Sach26',
    type: 'image',
    url: require('../../assets/images/Book2/Sach26.jpg'),
  },
  {
    id: 7,
    title: 'Book2/Sach27',
    type: 'image',
    url: require('../../assets/images/Book2/Sach27.jpg'),
  },
  {
    id: 8,
    title: 'Book2/Sach28',
    type: 'image',
    url: require('../../assets/images/Book2/Sach28.jpg'),
  },
  {
    id: 9,
    title: 'Book2/Sach29',
    type: 'image',
    url: require('../../assets/images/Book2/Sach29.jpg'),
  },
  {
    id: 10,
    title: 'Book2/Sach210',
    type: 'image',
    url: require('../../assets/images/Book2/Sach210.jpg'),
  },
  {
    id: 11,
    title: 'Book2/Sach211',
    type: 'image',
    url: require('../../assets/images/Book2/Sach211.jpg'),
  },
  {
    id: 12,
    title: 'Book2/Sach212',
    type: 'image',
    url: require('../../assets/images/Book2/Sach212.jpg'),
  },
  {
    id: 13,
    title: 'Book2/Sach213',
    type: 'image',
    url: require('../../assets/images/Book2/Sach213.jpg'),
  },
  {
    id: 14,
    title: 'Book2/Sach214',
    type: 'image',
    url: require('../../assets/images/Book2/Sach214.jpg'),
  },
  {
    id: 15,
    title: 'Book2/Sach215',
    type: 'image',
    url: require('../../assets/images/Book2/Sach215.jpg'),
  },
  {
    id: 16,
    title: 'Book2/Sach216',
    type: 'image',
    url: require('../../assets/images/Book2/Sach216.jpg'),
  },
  {
    id: 17,
    title: 'Book2/Sach217',
    type: 'image',
    url: require('../../assets/images/Book2/Sach217.jpg'),
  },
  {
    id: 18,
    title: 'Book2/Sach218',
    type: 'image',
    url: require('../../assets/images/Book2/Sach218.jpg'),
  },
];

export const BOOKS: Book[] = [
  {
    id: 'book1',
    title: 'Book 1',
    cover: require('../../assets/images/Book1/Cover1.png'),
    items: BOOK1_ITEMS,
  },
  {
    id: 'book2',
    title: 'Book 2',
    cover: require('../../assets/images/Book2/Cover2.png'),
    items: BOOK2_ITEMS,
  },
];

// Keep for backward compatibility if needed, or remove
export const ITEMS = BOOK1_ITEMS;
