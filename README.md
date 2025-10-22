# MT4 Mobile UI Clone

MT4 (MetaTrader 4) iOS アプリのポジション管理画面を再現したモバイル向けPWAアプリケーションです。

## 機能

- **ポジション管理画面**: アクティブなポジションをカード形式で表示
  - 通貨ペア、ロット数、損益、開始価格などの情報
  - タップで詳細情報を展開
  - Modify/Close アクションボタン

- **注文管理**: ペンディングオーダーの表示

- **履歴**: 過去の取引履歴の表示

- **アカウントサマリー**: 残高、証拠金、損益などのアカウント情報

- **タブナビゲーション**: Positions / Orders / History の切り替え

## 技術スタック

- **React**: UI フレームワーク
- **Vite**: 高速ビルドツール
- **PWA**: プログレッシブウェブアプリ対応
- **CSS-in-JS**: インラインスタイルによるスタイリング

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてアプリケーションを確認できます。

### ビルド

```bash
npm run build
```

ビルドされたファイルは `dist` ディレクトリに出力されます。

### プレビュー

```bash
npm run preview
```

ビルドされたアプリケーションをローカルでプレビューできます。

## プロジェクト構造

```
src/
├── components/          # 再利用可能なコンポーネント
│   ├── TabNavigation.jsx
│   ├── PositionCard.jsx
│   └── AccountSummary.jsx
├── pages/              # ページコンポーネント
│   └── TradeScreen.jsx
├── styles/             # スタイル関連
│   ├── theme.js
│   └── global.css
├── data/               # モックデータ
│   └── mockData.js
├── App.jsx             # メインアプリコンポーネント
└── main.jsx           # エントリーポイント
```

## カスタマイズ

### テーマの変更

`src/styles/theme.js` でカラー、フォントサイズ、スペーシングなどを変更できます。

### データの変更

`src/data/mockData.js` でポジション、注文、履歴のダミーデータを変更できます。

## モバイル最適化

- iOS Safari の安全領域（Safe Area）に対応
- タッチインタラクションに最適化
- スクロール可能なコンテンツ
- レスポンシブデザイン

## PWA機能

- オフライン対応
- ホーム画面に追加可能
- スタンドアロンモード対応
- Service Worker による自動更新

## ライセンス

MIT
