-- ============================================================
-- Migration 003: events テーブルに参加費・支払い方法のカラムを追加
-- ============================================================
-- 適用手順:
--   Supabase ダッシュボード > SQL Editor に貼り付けて実行
--   （アプリの新しい版を公開する前に実行する。先に実行しても今の版は動く）
-- ============================================================

-- entry_fee / payment_method は NULL = 未設定。entry_fee の 0 は「無料」
ALTER TABLE events
  ADD COLUMN IF NOT EXISTS entry_fee INTEGER
    CHECK (entry_fee >= 0),
  ADD COLUMN IF NOT EXISTS payment_method TEXT
    CHECK (payment_method IN ('当日現金', '事前振込', 'オンライン決済')),
  ADD COLUMN IF NOT EXISTS payment_notes TEXT NOT NULL DEFAULT '';
