# ToDo 最小画面

このリポジトリは、**ToDo を1件追加できる最小画面**です。

## 起動方法

### 方法1: Node.js がある場合（おすすめ）

```bash
npx serve .
```

表示されたURL（例: `http://localhost:3000`）をブラウザで開きます。

### 方法2: Python がある場合

```bash
python3 -m http.server 3000
```

`http://localhost:3000` をブラウザで開きます。

## できること

- 入力欄にテキストを入れる
- 「追加」を押す
- 一覧にToDoが1件追加される

## ファイル

- `index.html`: 最小画面
- `styles.css`: 最小スタイル
- `app.js`: 追加処理（最小ロジック）
- `LEARNING_GUIDE.ja.md`: 学習用メモ
