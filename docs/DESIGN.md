# 設計書：AWS S3連携デスクトップアプリ

## 1. 概要
目的: Electron（main/preload）＋Vue3（renderer）＋TypeScript を electron-vite で統合し、AWS S3 と連携するデスクトップアプリを提供する。範囲: GUIによるファイルのアップロード/ダウンロード、S3連携ロジック、ビルド/配布。前提条件: Node/npm、AWSアカウントとS3バケット、開発環境（VSCode推奨）。

## 2. アーキテクチャ（テキスト表現）
```
[Renderer (Vue3 + Pinia + naive-ui)]
        |
        | (contextBridge API)
        v
[Preload (contextBridge, IPC)]
        |
        | (ipcRenderer <-> ipcMain)
        v
[Main (Electron, S3 client)]
        |
        v
[AWS S3]
```

## 3. コンポーネント設計
- main: Electronライフサイクル、S3クライアント初期化、ipcMain ハンドラ（例: 's3-upload'）。認証情報は main のみで保持。 
- preload: contextBridge を使い最小限の同期/非同期 API を公開（例: window.api.uploadFile）。nodeIntegration=false, contextIsolation=true を遵守。
- renderer: Vue コンポーネント、Pinia ストアで状態管理、UI バリデーションと進捗表示。
- common: 型定義 (.d.ts)、API コントラクト、ユーティリティ。
- s3-client: @aws-sdk/client-s3 を用いた upload/download/list の実装（main 側でのみ利用）。

## 4. IPC とデータフロー
1. renderer が window.api.uploadFile(fileMeta) を呼ぶ。
2. preload が ipcRenderer.invoke('s3-upload', payload) を送信。
3. main のハンドラが S3 へ送信し、進捗は ipcMain -> ipcRenderer 経由で通知。
4. 成功/失敗レスポンスを返却。
- バリデーション: renderer（UI検証）→ preload（スキーマチェック）→ main（最終チェック）。
- エラー: main は構造化エラー { code, message, details } を返す。

## 5. S3 統合設計
- 認証: 環境変数（AWS_ACCESS_KEY_ID 等）か OS キーチェーン／プロファイルを用い main でのみ読み込む。
- バケット/リージョン: 設定ファイルまたはユーザー設定で指定可能。
- アップロード契約: uploadFile(file: FileMeta, bucket: string) => Promise<S3FileMeta>
- 再試行/バックオフ: AWS SDK の retry を利用、必要に応じ指数バックオフを追加。
- 大容量: 10MB 以上は multipart upload を検討（multipart UploadPart / CompleteMultipartUpload）。

## 6. セキュリティ
- contextIsolation=true, nodeIntegration=false を必須化。
- 認証情報は main のみ保持し renderer に露出しない。
- preload は最小APIのみ公開し、不必要な権限を与えない。

## 7. ビルドとデプロイ
- 開発: npm install && npm run dev
- ビルド: npm run build（typecheck を含む）、platform 別に npm run build:mac|win|linux
- CI 推奨: GitHub Actions にて lint → typecheck → build → artifact 配布 → 署名 → リリース、リリース後は autoUpdate 設定で配信。
- 自動更新: electron-updater を用い、リリースサーバ（GitHub Releases 等）にホスト。

## 8. 開発フローとコーディング規約
- TypeScript: strict モード推奨、tsconfig の型チェックを CI に組み込む。
- lint/format: npm run lint (eslint) / npm run format (prettier)。
- IDE: VSCode + Volar + ESLint + Prettier を推奨。

## 9. 運用とモニタリング
- ログ: main/renderer のログはファイルまたは外部サービスへ送信。重要な操作は監査ログ化。
- クラッシュレポート: Electron の crashReporter を設定し、定期的に確認。
- アップデート運用: リリースポリシー（自動/手動）、ロールアウト戦略を定義。

## 10. 拡張案と注意点
- 将来: S3 以外のストレージ対応、OAuth 経由で一時クレデンシャル取得、差分同期。
- 注意点: 大容量ファイルのメモリ扱い、同時アップロード時の CPU/メモリ負荷、AWS レート制限への対応。

---

### 参考コードスニペット
```ts
// src/preload/index.ts
contextBridge.exposeInMainWorld('api', {
  uploadFile: (meta: any) => ipcRenderer.invoke('s3-upload', meta),
  downloadFile: (key: string, bucket: string) => ipcRenderer.invoke('s3-download', { key, bucket }),
});

// src/main/s3Client.ts
import { S3Client } from '@aws-sdk/client-s3';
export const s3 = new S3Client({ region: process.env.AWS_REGION });
```
