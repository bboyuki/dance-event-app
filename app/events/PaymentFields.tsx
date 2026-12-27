import { PAYMENT_METHODS } from '@/lib/constants';
import type { PaymentMethod } from '@/lib/types';

export interface PaymentFormValues {
  entryFee: string;
  paymentMethod: PaymentMethod | '';
  paymentNotes: string;
}

interface Props {
  values: PaymentFormValues;
  onChange: (changes: Partial<PaymentFormValues>) => void;
}

/** フォームの入力値を保存用の値に変換する（空欄は未設定） */
export function toPaymentData(values: PaymentFormValues) {
  return {
    entryFee: values.entryFee === '' ? undefined : parseInt(values.entryFee, 10),
    paymentMethod: values.paymentMethod || undefined,
    paymentNotes: values.paymentNotes,
  };
}

/** イベントの作成・編集フォームで共通の、参加費と支払い方法の入力欄 */
export default function PaymentFields({ values, onChange }: Props) {
  const inputClass =
    'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:border-yellow-400';

  return (
    <div className="border-t border-gray-800 pt-5">
      <p className="text-sm font-bold text-gray-300 mb-3">参加費・支払い方法</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="entryFee" className="block text-sm text-gray-400 mb-1">参加費（円）</label>
            <input
              id="entryFee"
              type="number"
              min="0"
              max="1000000"
              step="1"
              value={values.entryFee}
              onChange={(e) => onChange({ entryFee: e.target.value })}
              className={inputClass}
              placeholder="例: 3000"
            />
            <p className="text-xs text-gray-500 mt-1">無料の場合は 0</p>
          </div>
          <div>
            <label htmlFor="paymentMethod" className="block text-sm text-gray-400 mb-1">支払い方法</label>
            <select
              id="paymentMethod"
              value={values.paymentMethod}
              onChange={(e) => onChange({ paymentMethod: e.target.value as PaymentMethod | '' })}
              className={inputClass}
            >
              <option value="">選択なし</option>
              {PAYMENT_METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="paymentNotes" className="block text-sm text-gray-400 mb-1">支払いの備考</label>
          <textarea
            id="paymentNotes"
            maxLength={500}
            value={values.paymentNotes}
            onChange={(e) => onChange({ paymentNotes: e.target.value })}
            className={inputClass}
            rows={2}
            placeholder="例: 受付にてお支払いください／振込先・振込期限など"
          />
          <p className="text-xs text-gray-500 mt-1">
            イベントページで誰でも見られます。口座番号を書く場合はご注意ください。
          </p>
        </div>
      </div>
    </div>
  );
}
