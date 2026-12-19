# TRPG-Logs

## 使用技術
* **言語:** TypeScript, SQL, HTML, CSS
* **フロントエンド:** Vite
* **バックエンド / インフラ:** Cloudflare Workers
* **データベース:** Cloudflare D1 (SQLite)
* **開発ツール:** Wrangler, Oxlint

## 使用環境
* **OS:** Windows (WSL2: Ubuntu)
* **エディタ:** Visual Studio Code
* **バージョン管理:** Git

## 動作要件
* **Node.js:** v18.0.0 以上（LTS推奨）
* **npm:** v9.0.0 以上
* **Git**
* **Cloudflare アカウント**（※デプロイや本番DB接続を行う場合のみ）

## 環境構築手順

### 1. リポジトリのクローン
```bash
git clone <リポジトリURL>
cd TRPG-Logs
```

### 2. 依存パッケージのインストール
```bash
npm install
```

### 3. ローカルDBの初期化（※まだできてない）
```bash
npx wrangler d1 execute trpglogs-db --local --file=./memo/ER.SQL
```

### 4. 開発サーバーの起動
```bash
npm run dev
```
ブラウザで `http://localhost:5173` にアクセスして動作を確認します。

