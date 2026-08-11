@AGENTS.md
## 実装フロー(サブエージェント運用ルール)
1ページ実装するごとに、以下の順で必ずサブエージェントを呼び出すこと:
1. coder が実装
2. design-reviewer がDESIGN.txt準拠を確認
3. security-reviewer が入力/決済/認証まわりを確認(該当ページのみ)
4. 指摘があればcoderが修正 → 2と3を再実行
5. code-reviewer が総合レビューし、次の優先度グループに進んでよいか判定