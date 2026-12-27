export type Genre = 'Breaking' | 'Hip Hop' | 'Locking' | 'Popping' | 'House' | 'Waacking' | 'その他';

export type EventCategory = 'バトル' | 'コンテスト' | 'ワークショップ' | 'その他';

export type PaymentMethod = '当日現金' | '事前振込' | 'オンライン決済';

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  prefecture: string;
  genre: Genre[];
  category: EventCategory;
  description: string;
  capacity: number;
  organizerName: string;
  organizerContact: string;
  imageBase64?: string;
  /** 参加費（円）。未設定は undefined、0 は無料 */
  entryFee?: number;
  paymentMethod?: PaymentMethod;
  paymentNotes: string;
  createdAt: string;
  userId?: string;
}

export interface Entry {
  id: string;
  eventId: string;
  name: string;
  genre: Genre;
  email: string;
  instagramHandle: string;
  comment: string;
  createdAt: string;
}
