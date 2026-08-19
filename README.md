# MBTI LAB v0.2.1 — CACHE FIX

Safari / PWA の旧版居座り対策版です。

## キャッシュ撲滅対策
- `style.css?v=021` / `app.js?v=021` とURL自体を更新
- Service Workerを **network-first** に変更
- `skipWaiting()` で新Service Workerを待機させない
- `clients.claim()` で早めに新Service Workerへ切り替え
- activate時に旧キャッシュを削除
- `updateViaCache: "none"` を指定
- アプリ起動時に `registration.update()` を実行

## アップロード後
GitHub Pagesのデプロイが緑になったら、最初の1回だけ公開URL末尾に
`?v=021`
を付けて開いてください。

例:
`https://cheerystal-stack.github.io/mbti-LAB/?v=021`

その後は通常URLへ戻してOKです。
