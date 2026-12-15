# IS-EASY · Information System 複習 App

A Threads-style revision app for **CB2500 / GE2263 Information Management** (City University of Hong Kong), built as an offline Progressive Web App (PWA) for iPhone.

**👉 Open the app:** https://ichbinsyliva.github.io/IS-EASY/
(In Safari: Share → Add to Home Screen, then open it once on Wi-Fi so everything downloads for offline use.)

---

## 設計原理 Design principles

This app is designed for a learner who has **ADHD, finds long English text hard, and forgets quickly**. Every feature follows one of these ideas:

| 原理 | 點樣做 |
|---|---|
| **細份、易入口**(像刷 Threads) | 每個知識點拆成一條短 thread:英文定義 → 中文大白話 → 生活比喻 → 長題怎樣考。一次只睇一小段,唔會被長文嚇親。 |
| **先明白,再背英文** | 先用廣東話/中文理解概念,再將英文關鍵字(黃色 highlight)掛上去,最後用英文默寫。 |
| **圖像記憶** | 每個概念同清單都有一張自製「圖像記憶卡」(emoji 圖 + 一句口訣);複雜概念再加講義投影片。清單一定係「先睇圖認識有邊幾點 → 逐點認識 → 遮住默寫」。 |
| **主動回想 Active recall** | 「遮字眼」挖空關鍵字、清單默寫、中→英(只顯示每個字頭一個字母做提示)、寫答案後自動數你寫中幾多個字眼。 |
| **舉一反三** | 「錢 快 準 客 控 人」六個角度,幫你由一個概念自己諗出好處同風險,唔使死記每一點。 |
| **考試格式練習** | 模擬卷(4 × 25 分)、抽題機、25 分鐘計時器、長題參考答案。 |
| **AI 批改 + 錯題重練** | (可選)用自己嘅 DeepSeek / OpenRouter API key,AI 根據參考答案幫你改答案、指出漏咗嘅字眼、俾改進版;低過 60% 自動入錯題本,撳「出新題」就用新情境再考同類題型,可以不斷刷。 |
| **影片** | 每章一條直向廣東話卡通講解影片(老師 + 學生問答,中文字幕 + 英文術語)。 |
| **離線 + 進度留喺手機** | Service worker 預先下載所有內容,飛航模式都用得;進度存喺手機 localStorage,更新 app 唔會冇。 |

## 技術 Tech

- Plain HTML / CSS / JavaScript, no framework, no build step
- PWA: `manifest.webmanifest` + `sw.js` (cache-first, video range requests for iOS Safari)
- Videos: drawn frame-by-frame with Cairo, Cantonese TTS voice, encoded with FFmpeg
- Emoji graphics in the memory cards: [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0)
- Hosted on GitHub Pages

## Content note

Course notes are summarised and paraphrased for personal revision. Lecture slide images and reading summaries belong to their original authors and City University of Hong Kong; they are included only for the owner's personal study.

## Copyright

© 2026 Sylvia Cheung. All rights reserved.
App design, explanations, memory cards and videos were created for Sylvia Cheung's personal use. No part of this repository may be copied, redistributed or used commercially without permission.
