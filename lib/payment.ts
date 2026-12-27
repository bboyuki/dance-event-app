import type { Event, PaymentMethod } from './types';

export interface PaymentFormValues {
  entryFee: string;
  paymentMethod: PaymentMethod | '';
  paymentNotes: string;
}

export const EMPTY_PAYMENT: PaymentFormValues = { entryFee: '', paymentMethod: '', paymentNotes: '' };

/** フォームの入力値を保存用の値に変換する（空欄は未設定） */
export function toPaymentData(values: PaymentFormValues) {
  return {
    entryFee: values.entryFee === '' ? undefined : parseInt(values.entryFee, 10),
    paymentMethod: values.paymentMethod || undefined,
    paymentNotes: values.paymentNotes,
  };
}

/** 「¥3,000（当日現金払い）」の形にする。参加費も支払い方法も未設定なら null */
export function formatEntryFee(event: Event): string | null {
  const method = event.paymentMethod === '当日現金' ? '当日現金払い' : event.paymentMethod;
  if (event.entryFee === undefined) return method ?? null;
  if (event.entryFee === 0) return '無料';
  const fee = `¥${event.entryFee.toLocaleString('ja-JP')}`;
  return method ? `${fee}（${method}）` : fee;
}
