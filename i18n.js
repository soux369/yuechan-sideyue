(function () {
  "use strict";

  var SUPPORTED = ["ja", "en", "zh", "ko"];
  var STORAGE_KEY = "sideyue-lang";

  var DICT = {
    ja: {
      "lang.label": "言語切替",
      "common.back": "← Side Yue",
      "common.firmware": "基板ファームウェア",
      "common.home": "Side Yueトップ",
      "common.privacy": "プライバシーポリシー",
      "common.licenses": "ライセンス",
      "common.contact": "お問い合わせ",
      "common.copyright": "© 2026 Side Yue",

      "index.title": "Side Yue - 声で話しかけて、AIがスマホを操作",
      "index.description": "Side Yueは、サイドボタン長押しで話しかけ、返答をDynamic Islandに表示するアプリです。対応Bluetooth基板と組み合わせると、AIが声の指示でiPhoneを操作できます。",
      "index.lead": "サイドボタンを長押しして話しかけるだけ。<br>返答はDynamic Islandに。対応基板があれば、AIがiPhoneの操作までしてくれます。",
      "index.badge": "iOS 26.2以降 / Dynamic Island搭載モデル / 無料",
      "index.features.title": "できること",
      "index.features.c1.title": "AIがスマホを操作（任意）",
      "index.features.c1.body": "対応するBluetooth基板と組み合わせると、「アラームつけて」「検索して」のような声の指示をAIがiPhone上で実行します。送信・支払い・削除の前には確認が入ります。基板がなくても会話はそのまま使えます。",
      "index.features.c2.title": "画面を移動せずに会話",
      "index.features.c2.body": "今開いているアプリのまま、サイドボタン長押しで話しかけて、返答をDynamic Islandで読めます。",
      "index.features.c3.title": "自分のMuseと話す",
      "index.features.c3.body": "自分のSide Bridgeエンドポイントを設定すると、自分のMuseと直接会話できます。接続先とキーは各自のものを使います。",
      "index.features.c4.title": "各AIアプリへすぐ渡す",
      "index.features.c4.body": "Claude / ChatGPT / Gemini / Grok のプリセットでは、認識したテキストを渡して各アプリを開きます。設定は不要です。",
      "index.features.c5.title": "文脈も一緒に",
      "index.features.c5.body": "有効にすれば、コピーした内容や直近のスクリーンショットを文脈として添えて質問できます。",
      "index.features.c6.title": "録音なし待機",
      "index.features.c6.body": "待機中は録音していません。マイクを使うのは、長押しして話しかけたときだけです。",
      "index.features.c7.title": "履歴と文字返信",
      "index.features.c7.body": "会話はエージェントごとに履歴で読めます。返答には文字でも返信できます。",
      "index.howto.title": "使い方",
      "index.howto.s1": "Side Yueを開いて、話しかける相手を選びます（自分のMuse、または各AIプリセット）。",
      "index.howto.s2": "待機をONにします。",
      "index.howto.s3": "iPhoneの設定で、サイドボタン長押しの割り当てをSide Yueにします。",
      "index.howto.s4": "どの画面からでもサイドボタンを長押しして、話しかけてください。",
      "index.fw.title": "基板ファームウェア",
      "index.fw.body": "スマホ操作に使う対応基板（ESP32）のファームウェア書き込み手順は<a href=\"firmware.html\">こちら</a>をご覧ください。",
      "index.privacy.title": "プライバシー",
      "index.privacy.body": "音声認識は端末上で行われ、音声データが外部へ送信されることはありません。送信されるのは認識されたテキストで、送信先は利用者自身が設定した接続先です。スマホ操作を使う場合、画面共有を開始したときだけ共有中の画面が設定した接続先へ送られ、いつでも停止できます。広告・トラッキングはありません。詳しくは<a href=\"privacy.html\">プライバシーポリシー</a> <a href=\"licenses.html\">ライセンス</a>をご覧ください。",
      "index.faq.title": "よくある質問",
      "index.faq.q1": "対応機種は？",
      "index.faq.a1": "iOS 26.2以降で、Dynamic Islandを搭載したiPhoneです。サイドボタン長押しの割り当ては、日本リージョンのiOS 26.2で利用できるSide Button Accessを使用します。",
      "index.faq.q2": "自分のMuseと話すには何が必要ですか？",
      "index.faq.a2": "自分のSide BridgeエンドポイントURLとキーです。アプリ内のセットアップ案内に従って、自分のMuseに接続設定を依頼できます。",
      "index.faq.q3": "待機中、ずっと録音していますか？",
      "index.faq.a3": "いいえ。待機中は録音しておらず、マイクは長押しして会話を開始したときにのみ使います。",
      "index.support.title": "サポート",
      "index.support.body": "ご質問・不具合のご連絡は <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a> までどうぞ。",

      "firmware.title": "基板ファームウェア - Side Yue",
      "firmware.description": "Side Yueのスマホ操作に使うESP32基板（Seeed XIAO ESP32S3）向けファームウェアの書き込み手順です。",
      "firmware.heading": "基板ファームウェア",
      "firmware.lead": "Side YueでMuseがiPhoneを操作するには、対応基板に専用ファームウェアを書き込む必要があります。<br>書き込みはPCのブラウザから数分で終わります。",
      "firmware.req.title": "必要なもの",
      "firmware.req.i1": "対応基板：Seeed Studio XIAO ESP32S3（アンテナ付き）",
      "firmware.req.i2": "USB-Cケーブル（データ転送対応のもの）",
      "firmware.req.i3": "PC（ChromeまたはEdgeが使えるもの）",
      "firmware.req.i4": "iPhone（Side Yueインストール済み）",
      "firmware.flash.title": "ファームウェアの書き込み",
      "firmware.btn.flash": "ブラウザから書き込む",
      "firmware.btn.stable": "安定版ファームウェアをダウンロード",
      "firmware.btn.beta": "β版 v0.2.0-beta.1（GitHub Releases）",
      "firmware.beta.note": "β版は開発中の先行版です。自己責任でご利用ください。うまく動かない場合は下記のUSB復旧手順で安定版に戻せます。",
      "firmware.flash.s1": "基板にアンテナを取り付け、USB-CケーブルでPCにつなぎます。",
      "firmware.flash.s2": "PCのChromeまたはEdgeで書き込みページを開き、ダウンロードしたファームウェアファイル（<code>.bin</code>）を選択します。",
      "firmware.flash.s3": "シリアルポートの選択画面で基板（USB JTAG/serial debug unitなど）を選び、「書き込み」を実行します。",
      "firmware.flash.s4": "書き込み完了の表示が出たら、基板をPCから外して電源（モバイルバッテリーなど）につなぎ直します。",
      "firmware.esptool.lead": "ブラウザ書き込みがうまくいかない場合は、esptoolでも書き込めます。",
      "firmware.esptool.note": "ポート名は環境に合わせて読み替えてください（Windowsは<code>COM3</code>など、Macは<code>/dev/tty.usbmodem*</code>など）。",
      "firmware.pair.title": "書き込み後のペアリング",
      "firmware.pair.s1": "iPhoneの「設定 → アクセシビリティ → タッチ → AssistiveTouch」をオンにします。",
      "firmware.pair.s2": "「設定 → アクセシビリティ → ズーム」をオンにし、最大ズームレベルを最小（1.2倍）に、表示は等倍（フルスクリーンズーム）にします。タップ操作に必要です。",
      "firmware.pair.s3": "Side Yueを開き、使い方で「基板あり（ESP32）」を選びます。",
      "firmware.pair.s4": "セットアップの案内に従って基板と接続し、自分のMuseとのペアリングを進めます。",
      "firmware.pair.s5": "画面共有を開始してテストし、声の指示で操作できることを確認します。",
      "firmware.recovery.title": "USB復旧手順",
      "firmware.recovery.s1": "基板をUSB-CケーブルでPCにつなぎます。",
      "firmware.recovery.s2": "安定版ファームウェア（<code>firmware.bin</code>）をダウンロードします。",
      "firmware.recovery.s3": "PCのChromeまたはEdgeでこのページの「ブラウザから書き込む」を押すか、esptoolで <code>write-flash 0x0 firmware.bin</code> を実行します。",
      "firmware.recovery.s4": "書き込み完了後、基板を電源につなぎ直し、iPhoneのBluetooth設定で古い基板の登録を削除してから再ペアリングします。",
      "firmware.notes.title": "注意点",
      "firmware.notes.i1": "ファームウェアを更新した後は、iPhoneのBluetooth設定で古い基板の登録を削除してから再ペアリングが必要な場合があります。",
      "firmware.notes.i2": "操作中は基板をiPhoneの近くに置いてください。離れるとBluetooth接続が切れることがあります。",
      "firmware.notes.i3": "送信・支払い・削除などの操作の前には、Side Yueが確認を挟みます。",
      "firmware.notes.i4": "うまくいかない場合は <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a> までご連絡ください。",

      "privacy.title": "プライバシーポリシー - Side Yue",
      "privacy.description": "Side Yueのプライバシーポリシー。音声認識のオンデバイス処理、接続先への送信情報、権限の利用目的について説明します。",
      "privacy.heading": "プライバシーポリシー",
      "privacy.date": "最終更新日: 2026年12月25日",
      "privacy.intro": "Side Yue（以下「本アプリ」）は、iPhoneのサイドボタン長押しから音声で話しかけ、返答をDynamic Islandに表示するアプリです。本ポリシーは、本アプリが扱う情報とその取り扱いを説明します。",
      "privacy.s1.title": "1. 基本方針",
      "privacy.s1.i1": "本アプリ自体は、開発者のサーバーへ個人情報を収集・送信しません。アカウント登録もありません。",
      "privacy.s1.i2": "広告・トラッキング・解析SDKは含まれていません。",
      "privacy.s1.i3": "会話の送信先は、利用者自身が設定した接続先（各自のSide Bridgeエンドポイント等）です。送信される情報は、その接続先の運営者のポリシーに従います。",
      "privacy.s2.title": "2. 音声と音声認識",
      "privacy.s2.i1": "マイクは、利用者がサイドボタン長押し等で会話を開始したときにのみ使用します。待機中は録音していません。",
      "privacy.s2.i2": "音声認識はAppleのSpeechAnalyzer / DictationTranscriberにより端末上で行われ、音声データが本アプリから外部へ送信されることはありません。",
      "privacy.s2.i3": "認識されたテキストは、利用者が設定した接続先へ送信されます。",
      "privacy.s3.title": "3. 接続先へ送信される情報",
      "privacy.s3.lead": "利用者が設定した接続先（Side Bridgeエンドポイント）へは、会話のために次の情報が送信されます。",
      "privacy.s3.i1": "認識されたテキスト（および文字入力したテキスト）",
      "privacy.s3.i2": "会話を区別するためのランダムなID（端末内で生成）",
      "privacy.s3.i3": "利用者が有効にした場合のみ: クリップボードの内容、直近のスクリーンショット画像（文脈として添付する場合）",
      "privacy.s3.tail": "接続用のAPIキーは端末のKeychainに保存され、設定した接続先への認証にのみ使用されます。",
      "privacy.s4.title": "4. 他のAIアプリを開く機能",
      "privacy.s4.p1": "Claude / ChatGPT / Gemini / Grok などのプリセットを選んだ場合、本アプリは認識したテキストを渡して各社のアプリまたはWebサイトを開きます。その後の取り扱いは各社のプライバシーポリシーに従います。",
      "privacy.s4.p2": "Claude API / Gemini API / OpenAI API の宛先を選んだ場合、認識したテキスト（および有効化した場合の文脈）は、利用者が入力した各自のAPIキーを使って各社のAPIへ直接送信されます。開発者のサーバーを経由することはありません。その後の取り扱いは各社のプライバシーポリシーに従います。",
      "privacy.s5.title": "5. スマホ操作機能（任意）",
      "privacy.s5.i1": "対応するBluetooth基板と組み合わせた場合のみ利用できる任意機能です。基板がなくても会話機能はそのまま使えます。",
      "privacy.s5.i2": "利用者が画面共有を開始した場合のみ、共有中の画面が利用者の設定した接続先（自分のMuse等）へ送信されます。開発者のサーバーへ送信されることはありません。",
      "privacy.s5.i3": "画面共有は利用者の操作でいつでも停止でき、操作も「ストップ」やボタンで止められます。送信・支払い・削除などの重要な操作は、実行前に確認が入ります。",
      "privacy.s6.title": "6. 端末内に保存される情報",
      "privacy.s6.i1": "会話履歴、設定、接続先URL、ランダムな会話IDは端末内に保存されます。",
      "privacy.s6.i2": "APIキーはKeychainに保存されます。",
      "privacy.s6.i3": "アプリを削除すると、これらの情報も削除されます。",
      "privacy.s7.title": "7. 権限の利用目的",
      "privacy.s7.i1": "マイク・音声認識: 音声入力のため",
      "privacy.s7.i2": "写真: 直近のスクリーンショットについて質問する機能のため（有効化した場合のみ）",
      "privacy.s7.i3": "カレンダー・リマインダー: Dynamic Islandから予定・リマインダーを登録するため",
      "privacy.s7.i4": "通知: 返答への文字返信のため",
      "privacy.s8.title": "8. お問い合わせ",
      "privacy.s8.body": "本ポリシーまたは本アプリに関するご質問は <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a> までご連絡ください。",

      "licenses.title": "オープンソースライセンス - Side Yue",
      "licenses.description": "Side Yueのスマホ操作機能で使用・参照しているオープンソースソフトウェアのライセンスと著作権表示です。",
      "licenses.heading": "オープンソースライセンス",
      "licenses.date": "最終更新日: 2026年12月26日",
      "licenses.intro": "Side Yue のスマホ操作機能には、以下のオープンソースソフトウェア由来の設計・移植コードが含まれています。各ライセンスの条件に従い、著作権表示とライセンスへのリンクをここに記載します。移植・改変箇所はアプリ内およびソースコードの各ファイル冒頭にも明記しています。",
      "licenses.repo": "リポジトリ: <a href=\"https://github.com/facebookincubator/muse-gadget-sdk\">facebookincubator/muse-gadget-sdk</a>",
      "licenses.full.apache": "ライセンス全文: <a href=\"https://www.apache.org/licenses/LICENSE-2.0\">Apache License, Version 2.0</a>",
      "licenses.full.mit": "ライセンス全文: <a href=\"https://opensource.org/licenses/MIT\">MIT License</a>",
      "licenses.musedive.note": "画面操作・BLE HID・OCR座標抽出などの一部を参考に移植・改変しています。",
      "licenses.esp32.note": "ESP32基板とのBLEプロトコル互換のために参照しています。",
      "licenses.disclaimer": "なお、本アプリは上記プロジェクトの公式アプリではありません。名称・商標は各権利者に帰属します。"
    },

    en: {
      "lang.label": "Language",
      "common.back": "← Side Yue",
      "common.firmware": "Board Firmware",
      "common.home": "Side Yue Home",
      "common.privacy": "Privacy Policy",
      "common.licenses": "Licenses",
      "common.contact": "Contact",
      "common.copyright": "© 2026 Side Yue",

      "index.title": "Side Yue - Talk with your voice, let AI operate your iPhone",
      "index.description": "Side Yue lets you long-press the side button to speak and shows replies in the Dynamic Island. Paired with a compatible Bluetooth board, AI can operate your iPhone by voice.",
      "index.lead": "Just long-press the side button and speak.<br>Replies appear in the Dynamic Island. With a compatible board, AI can even operate your iPhone.",
      "index.badge": "iOS 26.2 or later / Dynamic Island models / Free",
      "index.features.title": "What it can do",
      "index.features.c1.title": "AI operates your phone (optional)",
      "index.features.c1.body": "Paired with a compatible Bluetooth board, AI carries out voice instructions like \"set an alarm\" or \"search\" right on your iPhone. It asks for confirmation before sending, paying, or deleting. Chat works as usual without the board.",
      "index.features.c2.title": "Chat without leaving your screen",
      "index.features.c2.body": "Stay in the app you are using, long-press the side button to speak, and read the reply in the Dynamic Island.",
      "index.features.c3.title": "Talk to your own Muse",
      "index.features.c3.body": "Configure your own Side Bridge endpoint to talk directly with your Muse. You use your own endpoint and key.",
      "index.features.c4.title": "Hand off straight to AI apps",
      "index.features.c4.body": "Presets for Claude / ChatGPT / Gemini / Grok open each app with the recognized text ready to go. No setup required.",
      "index.features.c5.title": "Include context",
      "index.features.c5.body": "When enabled, you can attach copied text or your most recent screenshot as context for your question.",
      "index.features.c6.title": "No recording while standing by",
      "index.features.c6.body": "The app does not record while waiting. The microphone is used only when you long-press to speak.",
      "index.features.c7.title": "History and text replies",
      "index.features.c7.body": "Read past conversations per agent, and reply to responses by typing as well.",
      "index.howto.title": "How to use",
      "index.howto.s1": "Open Side Yue and choose who to talk to (your own Muse or an AI preset).",
      "index.howto.s2": "Turn standby ON.",
      "index.howto.s3": "In iPhone Settings, assign the side button long-press to Side Yue.",
      "index.howto.s4": "Long-press the side button from any screen and start speaking.",
      "index.fw.title": "Board Firmware",
      "index.fw.body": "For flashing instructions for the compatible ESP32 board used for phone operation, see <a href=\"firmware.html\">here</a>.",
      "index.privacy.title": "Privacy",
      "index.privacy.body": "Speech recognition runs on device, so audio data is never sent externally. Only the recognized text is sent to the endpoint you configured. When using phone operation, the shared screen is sent to your configured endpoint only while screen sharing is active, and you can stop it at any time. No ads or tracking. See the <a href=\"privacy.html\">Privacy Policy</a> and <a href=\"licenses.html\">Licenses</a> for details.",
      "index.faq.title": "FAQ",
      "index.faq.q1": "Which devices are supported?",
      "index.faq.a1": "iPhones with a Dynamic Island running iOS 26.2 or later. Side button long-press assignment uses Side Button Access, available on iOS 26.2 in the Japan region.",
      "index.faq.q2": "What do I need to talk to my own Muse?",
      "index.faq.a2": "Your own Side Bridge endpoint URL and key. You can ask your Muse to configure the connection by following the in-app setup guide.",
      "index.faq.q3": "Does it record continuously while standing by?",
      "index.faq.a3": "No. It does not record while standing by; the microphone is used only when you long-press to start a conversation.",
      "index.support.title": "Support",
      "index.support.body": "For questions or bug reports, please contact <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>.",

      "firmware.title": "Board Firmware - Side Yue",
      "firmware.description": "Flashing instructions for the ESP32 board (Seeed XIAO ESP32S3) firmware used for phone operation in Side Yue.",
      "firmware.heading": "Board Firmware",
      "firmware.lead": "To let Muse operate your iPhone with Side Yue, you need to flash dedicated firmware onto a compatible board.<br>Flashing takes only a few minutes from a desktop browser.",
      "firmware.req.title": "What you need",
      "firmware.req.i1": "Compatible board: Seeed Studio XIAO ESP32S3 (with antenna)",
      "firmware.req.i2": "USB-C cable (data-capable)",
      "firmware.req.i3": "PC (with Chrome or Edge)",
      "firmware.req.i4": "iPhone (with Side Yue installed)",
      "firmware.flash.title": "Flash the firmware",
      "firmware.btn.flash": "Flash from browser",
      "firmware.btn.stable": "Download stable firmware",
      "firmware.btn.beta": "Beta v0.2.0-beta.1 (GitHub Releases)",
      "firmware.beta.note": "The beta is an early development build. Use at your own risk. If it does not work properly, you can return to the stable version using the USB recovery steps below.",
      "firmware.flash.s1": "Attach the antenna to the board and connect it to your PC with a USB-C cable.",
      "firmware.flash.s2": "Open the flashing page in Chrome or Edge on your PC and select the downloaded firmware file (<code>.bin</code>).",
      "firmware.flash.s3": "In the serial port picker, choose the board (e.g., USB JTAG/serial debug unit) and start flashing.",
      "firmware.flash.s4": "Once flashing is complete, unplug the board from your PC and connect it to a power source (such as a power bank).",
      "firmware.esptool.lead": "If browser flashing does not work, you can flash with esptool instead.",
      "firmware.esptool.note": "Replace the port name to match your environment (e.g., <code>COM3</code> on Windows, <code>/dev/tty.usbmodem*</code> on Mac).",
      "firmware.pair.title": "Pairing after flashing",
      "firmware.pair.s1": "On your iPhone, turn on Settings → Accessibility → Touch → AssistiveTouch.",
      "firmware.pair.s2": "Turn on Settings → Accessibility → Zoom, set Maximum Zoom Level to minimum (1.2x), and set Zoom Region to Full Screen Zoom. This is required for tap actions.",
      "firmware.pair.s3": "Open Side Yue and choose \"With board (ESP32)\" as the mode.",
      "firmware.pair.s4": "Follow the setup guide to connect the board and pair it with your Muse.",
      "firmware.pair.s5": "Start screen sharing to test and confirm that voice instructions operate the phone.",
      "firmware.recovery.title": "USB recovery steps",
      "firmware.recovery.s1": "Connect the board to your PC with a USB-C cable.",
      "firmware.recovery.s2": "Download the stable firmware (<code>firmware.bin</code>).",
      "firmware.recovery.s3": "Click \"Flash from browser\" on this page in Chrome or Edge on your PC, or run <code>write-flash 0x0 firmware.bin</code> with esptool.",
      "firmware.recovery.s4": "After flashing completes, reconnect the board to power, remove the old board entry in iPhone Bluetooth settings, and pair again.",
      "firmware.notes.title": "Notes",
      "firmware.notes.i1": "After updating the firmware, you may need to forget the old board in iPhone Bluetooth settings and pair again.",
      "firmware.notes.i2": "Keep the board close to your iPhone while in use. Moving too far away may drop the Bluetooth connection.",
      "firmware.notes.i3": "Side Yue asks for confirmation before actions such as sending, paying, or deleting.",
      "firmware.notes.i4": "If you run into trouble, please contact <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>.",

      "privacy.title": "Privacy Policy - Side Yue",
      "privacy.description": "Side Yue Privacy Policy explaining on-device speech recognition, data sent to configured endpoints, and permission usage.",
      "privacy.heading": "Privacy Policy",
      "privacy.date": "Last updated: December 25, 2026",
      "privacy.intro": "Side Yue (the \"App\") lets you speak by long-pressing the iPhone side button and displays the reply in the Dynamic Island. This policy explains what information the App handles and how it is treated.",
      "privacy.s1.title": "1. Overview",
      "privacy.s1.i1": "The App itself does not collect or send personal information to the developer's servers. There is no account registration.",
      "privacy.s1.i2": "The App contains no advertising, tracking, or analytics SDKs.",
      "privacy.s1.i3": "Conversations are sent to an endpoint configured by the user (such as their own Side Bridge endpoint). Data sent there is governed by that operator's policy.",
      "privacy.s2.title": "2. Voice and speech recognition",
      "privacy.s2.i1": "The microphone is used only when the user starts a conversation (e.g., by long-pressing the side button). The App does not record while standing by.",
      "privacy.s2.i2": "Speech recognition runs on device using Apple's SpeechAnalyzer / DictationTranscriber. Audio data is never sent out of the App.",
      "privacy.s2.i3": "The recognized text is sent to the endpoint configured by the user.",
      "privacy.s3.title": "3. Data sent to the configured endpoint",
      "privacy.s3.lead": "The following information is sent to the user's configured endpoint (Side Bridge endpoint) for conversations:",
      "privacy.s3.i1": "Recognized text (and typed text)",
      "privacy.s3.i2": "A random conversation ID generated on device",
      "privacy.s3.i3": "Only if enabled by the user: clipboard contents and/or the most recent screenshot image (attached as context)",
      "privacy.s3.tail": "The API key is stored in the device Keychain and used only to authenticate to the configured endpoint.",
      "privacy.s4.title": "4. Opening other AI apps",
      "privacy.s4.p1": "When a preset such as Claude, ChatGPT, Gemini, or Grok is selected, the App opens that provider's app or website with the recognized text. Further handling follows each provider's privacy policy.",
      "privacy.s4.p2": "When a Claude API, Gemini API, or OpenAI API destination is selected, the recognized text (and context, if enabled) is sent directly to that provider's API using the user's own API key. It never passes through the developer's servers. Further handling follows each provider's privacy policy.",
      "privacy.s5.title": "5. Phone operation (optional)",
      "privacy.s5.i1": "An optional feature available only when paired with a compatible Bluetooth board. Without the board, chat features work as before.",
      "privacy.s5.i2": "Only when the user starts screen sharing, the shared screen is sent to the endpoint the user configured (such as their own Muse). It is never sent to the developer's servers.",
      "privacy.s5.i3": "Screen sharing can be stopped at any time, and operation stops on the user's \"stop\" command or button. Important actions such as sending, paying, or deleting ask for confirmation first.",
      "privacy.s6.title": "6. Data stored on device",
      "privacy.s6.i1": "Conversation history, settings, endpoint URL, and the random conversation ID are stored on device.",
      "privacy.s6.i2": "The API key is stored in the Keychain.",
      "privacy.s6.i3": "Deleting the App deletes this data.",
      "privacy.s7.title": "7. Permissions",
      "privacy.s7.i1": "Microphone / Speech Recognition: voice input",
      "privacy.s7.i2": "Photos: asking about the most recent screenshot (only when enabled)",
      "privacy.s7.i3": "Calendars / Reminders: creating events and reminders from the Dynamic Island",
      "privacy.s7.i4": "Notifications: replying to a response by text",
      "privacy.s8.title": "8. Contact",
      "privacy.s8.body": "For questions about this policy or the App, contact <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>.",

      "licenses.title": "Open Source Licenses - Side Yue",
      "licenses.description": "Open source software licenses and copyright notices referenced or ported in Side Yue's phone operation features.",
      "licenses.heading": "Open Source Licenses",
      "licenses.date": "Last updated: December 26, 2026",
      "licenses.intro": "Side Yue's phone operation features include designs and ported code derived from the following open source software. In accordance with each license, copyright notices and license links are listed below. Ported and modified sections are also noted in the app and at the top of each source file.",
      "licenses.repo": "Repository: <a href=\"https://github.com/facebookincubator/muse-gadget-sdk\">facebookincubator/muse-gadget-sdk</a>",
      "licenses.full.apache": "Full license: <a href=\"https://www.apache.org/licenses/LICENSE-2.0\">Apache License, Version 2.0</a>",
      "licenses.full.mit": "Full license: <a href=\"https://opensource.org/licenses/MIT\">MIT License</a>",
      "licenses.musedive.note": "Portions such as screen operation, BLE HID, and OCR coordinate extraction were ported and adapted with reference to this project.",
      "licenses.esp32.note": "Referenced for BLE protocol compatibility with ESP32 boards.",
      "licenses.disclaimer": "This app is not an official app of any of the projects above. Names and trademarks belong to their respective owners."
    },

    zh: {
      "lang.label": "切换语言",
      "common.back": "← Side Yue",
      "common.firmware": "开发板固件",
      "common.home": "Side Yue 首页",
      "common.privacy": "隐私政策",
      "common.licenses": "开源许可",
      "common.contact": "联系我们",
      "common.copyright": "© 2026 Side Yue",

      "index.title": "Side Yue - 语音对话，让 AI 操作你的 iPhone",
      "index.description": "Side Yue 是一款长按侧边按钮即可语音对话、并在灵动岛显示回复的应用。搭配兼容的蓝牙开发板，AI 还可以通过语音指令操作 iPhone。",
      "index.lead": "长按侧边按钮，开口说话即可。<br>回复显示在灵动岛中。搭配兼容开发板，AI 还能替你操作 iPhone。",
      "index.badge": "iOS 26.2 及以上 / 支持灵动岛机型 / 免费",
      "index.features.title": "功能亮点",
      "index.features.c1.title": "AI 操作手机（可选）",
      "index.features.c1.body": "搭配兼容的蓝牙开发板后，AI 可在 iPhone 上执行「定闹钟」「搜索」等语音指令。发送、支付、删除等操作前会先征求确认。即使没有开发板，对话功能也可正常使用。",
      "index.features.c2.title": "无需切换界面即可对话",
      "index.features.c2.body": "停留在当前打开的应用中，长按侧边按钮即可说话，并在灵动岛上阅读回复。",
      "index.features.c3.title": "与你的 Muse 对话",
      "index.features.c3.body": "设置你自己的 Side Bridge 端点，即可直接与自己的 Muse 对话。连接地址和密钥均使用你个人的配置。",
      "index.features.c4.title": "一键传递给各 AI 应用",
      "index.features.c4.body": "使用 Claude / ChatGPT / Gemini / Grok 预设时，会将识别的文本传递给对应应用并直接打开，无需额外配置。",
      "index.features.c5.title": "附带上下文提问",
      "index.features.c5.body": "开启后，可以将复制的内容或最近的截图作为上下文一并发送提问。",
      "index.features.c6.title": "待机不录音",
      "index.features.c6.body": "待机状态下不会录音。只有在长按并开口说话时才会使用麦克风。",
      "index.features.c7.title": "对话记录与文字回复",
      "index.features.c7.body": "可按不同智能体查看对话历史记录，也支持使用文字回复。",
      "index.howto.title": "使用方法",
      "index.howto.s1": "打开 Side Yue，选择对话对象（自己的 Muse，或各 AI 预设）。",
      "index.howto.s2": "开启待机。",
      "index.howto.s3": "在 iPhone 设置中，将侧边按钮长按操作分配给 Side Yue。",
      "index.howto.s4": "在任意界面长按侧边按钮，即可开始说话。",
      "index.fw.title": "开发板固件",
      "index.fw.body": "用于手机操作的兼容开发板（ESP32）固件烧录步骤，请查看<a href=\"firmware.html\">这里</a>。",
      "index.privacy.title": "隐私",
      "index.privacy.body": "语音识别在设备本地完成，音频数据不会发送到外部。发送的仅为识别后的文本，目标地址为用户自行配置的端点。使用手机操作功能时，仅在用户开始屏幕共享后，共享画面才会发送至所配置的端点，且可随时停止。无广告、无追踪。详情请参阅<a href=\"privacy.html\">隐私政策</a>与<a href=\"licenses.html\">开源许可</a>。",
      "index.faq.title": "常见问题",
      "index.faq.q1": "支持哪些机型？",
      "index.faq.a1": "支持运行 iOS 26.2 及以上版本且配备灵动岛的 iPhone。侧边按钮长按分配使用日本地区 iOS 26.2 提供的 Side Button Access。",
      "index.faq.q2": "与自己的 Muse 对话需要什么？",
      "index.faq.a2": "需要你自己的 Side Bridge 端点 URL 和密钥。按照应用内的设置指引，即可让你的 Muse 完成连接配置。",
      "index.faq.q3": "待机时会一直录音吗？",
      "index.faq.a3": "不会。待机时不会录音，仅在长按开始对话时才会使用麦克风。",
      "index.support.title": "支持",
      "index.support.body": "如有疑问或故障反馈，请联系 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>。",

      "firmware.title": "开发板固件 - Side Yue",
      "firmware.description": "Side Yue 手机操作功能所用 ESP32 开发板（Seeed XIAO ESP32S3）的固件烧录步骤。",
      "firmware.heading": "开发板固件",
      "firmware.lead": "要在 Side Yue 中让 Muse 操作 iPhone，需要为兼容开发板烧录专用固件。<br>通过电脑浏览器几分钟即可完成烧录。",
      "firmware.req.title": "准备工作",
      "firmware.req.i1": "兼容开发板：Seeed Studio XIAO ESP32S3（带天线）",
      "firmware.req.i2": "USB-C 数据线（支持数据传输）",
      "firmware.req.i3": "电脑（可使用 Chrome 或 Edge 浏览器）",
      "firmware.req.i4": "iPhone（已安装 Side Yue）",
      "firmware.flash.title": "烧录固件",
      "firmware.btn.flash": "通过浏览器烧录",
      "firmware.btn.stable": "下载稳定版固件",
      "firmware.btn.beta": "测试版 v0.2.0-beta.1（GitHub Releases）",
      "firmware.beta.note": "测试版为开发中的先行版本，请自行承担风险使用。若运行异常，可按下方 USB 恢复步骤刷回稳定版。",
      "firmware.flash.s1": "将天线安装到开发板上，并用 USB-C 数据线连接至电脑。",
      "firmware.flash.s2": "在电脑的 Chrome 或 Edge 中打开烧录页面，选择下载好的固件文件（<code>.bin</code>）。",
      "firmware.flash.s3": "在串口选择界面选中开发板（如 USB JTAG/serial debug unit），执行烧录。",
      "firmware.flash.s4": "显示烧录完成后，将开发板从电脑拔下，重新接通电源（如移动电源）。",
      "firmware.esptool.lead": "如果浏览器烧录不成功，也可以使用 esptool 进行烧录。",
      "firmware.esptool.note": "请根据实际环境替换端口名称（Windows 如 <code>COM3</code>，Mac 如 <code>/dev/tty.usbmodem*</code>）。",
      "firmware.pair.title": "烧录后配对",
      "firmware.pair.s1": "在 iPhone 上开启「设置 → 辅助功能 → 触控 → 辅助触控（AssistiveTouch）」。",
      "firmware.pair.s2": "开启「设置 → 辅助功能 → 缩放」，将最大缩放级别设为最小（1.2x），缩放区域设为全屏幕缩放。点击操作需要此设置。",
      "firmware.pair.s3": "打开 Side Yue，在使用方式中选择「有开发板（ESP32）」。",
      "firmware.pair.s4": "按照设置指引连接开发板，并完成与自己 Muse 的配对。",
      "firmware.pair.s5": "开始屏幕共享进行测试，确认可以通过语音指令操作手机。",
      "firmware.recovery.title": "USB 恢复步骤",
      "firmware.recovery.s1": "使用 USB-C 数据线将开发板连接到电脑。",
      "firmware.recovery.s2": "下载稳定版固件（<code>firmware.bin</code>）。",
      "firmware.recovery.s3": "在电脑的 Chrome 或 Edge 中点击本页的「通过浏览器烧录」，或使用 esptool 执行 <code>write-flash 0x0 firmware.bin</code>。",
      "firmware.recovery.s4": "烧录完成后，将开发板重新接通电源，在 iPhone 蓝牙设置中删除旧开发板的配对记录后重新配对。",
      "firmware.notes.title": "注意事项",
      "firmware.notes.i1": "更新固件后，可能需要在 iPhone 的蓝牙设置中删除旧开发板的配对记录并重新配对。",
      "firmware.notes.i2": "操作期间请将开发板放在 iPhone 附近，距离过远可能导致蓝牙断开。",
      "firmware.notes.i3": "在发送、支付、删除等操作前，Side Yue 会进行确认。",
      "firmware.notes.i4": "如遇问题，请联系 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>。",

      "privacy.title": "隐私政策 - Side Yue",
      "privacy.description": "Side Yue 隐私政策，说明设备端语音识别、发送至用户配置端点的信息以及权限用途。",
      "privacy.heading": "隐私政策",
      "privacy.date": "最后更新日期：2026年12月25日",
      "privacy.intro": "Side Yue（以下简称「本应用」）是一款通过长按 iPhone 侧边按钮进行语音对话、并在灵动岛显示回复的应用。本政策说明本应用处理的信息及其处理方式。",
      "privacy.s1.title": "1. 基本方针",
      "privacy.s1.i1": "本应用本身不会向开发者服务器收集或发送个人信息，也不需要注册账号。",
      "privacy.s1.i2": "本应用不包含任何广告、追踪或统计分析 SDK。",
      "privacy.s1.i3": "对话内容会发送至用户自行配置的端点（如各自的 Side Bridge 端点）。所发送的信息适用该端点运营者的隐私政策。",
      "privacy.s2.title": "2. 语音与语音识别",
      "privacy.s2.i1": "仅在用户通过长按侧边按钮等方式发起对话时才会使用麦克风。待机时不会录音。",
      "privacy.s2.i2": "语音识别通过 Apple 的 SpeechAnalyzer / DictationTranscriber 在设备本地进行，音频数据不会从本应用发送到外部。",
      "privacy.s2.i3": "识别后的文本会发送至用户配置的端点。",
      "privacy.s3.title": "3. 发送至所配置端点的信息",
      "privacy.s3.lead": "为了进行对话，以下信息会发送至用户配置的端点（Side Bridge 端点）：",
      "privacy.s3.i1": "识别后的文本（以及手动输入的文本）",
      "privacy.s3.i2": "用于区分对话的随机 ID（在设备内生成）",
      "privacy.s3.i3": "仅在用户开启时：剪贴板内容、最近的截图（作为上下文附件）",
      "privacy.s3.tail": "用于连接的 API 密钥保存在设备的 Keychain 中，仅用于向所配置端点进行身份验证。",
      "privacy.s4.title": "4. 打开其他 AI 应用的功能",
      "privacy.s4.p1": "选择 Claude / ChatGPT / Gemini / Grok 等预设时，本应用会将识别的文本传递给对应厂商的应用或网站并打开。后续处理适用各厂商的隐私政策。",
      "privacy.s4.p2": "选择 Claude API / Gemini API / OpenAI API 目标时，识别的文本（以及已开启的上下文）将使用用户输入的各自 API 密钥直接发送至对应厂商的 API，不会经过开发者服务器。后续处理适用各厂商的隐私政策。",
      "privacy.s5.title": "5. 手机操作功能（可选）",
      "privacy.s5.i1": "此为仅在搭配兼容蓝牙开发板时可用的可选功能。没有开发板时，对话功能仍可正常使用。",
      "privacy.s5.i2": "仅在用户开始屏幕共享时，共享中的画面会发送至用户配置的端点（如自己的 Muse），不会发送至开发者服务器。",
      "privacy.s5.i3": "用户可随时停止屏幕共享，也可通过「停止」指令或按钮中止操作。发送、支付、删除等重要操作在执行前会先进行确认。",
      "privacy.s6.title": "6. 保存在设备内的信息",
      "privacy.s6.i1": "对话历史、设置、端点 URL 及随机对话 ID 保存在设备内。",
      "privacy.s6.i2": "API 密钥保存在 Keychain 中。",
      "privacy.s6.i3": "删除本应用后，这些信息也会一并删除。",
      "privacy.s7.title": "7. 权限使用目的",
      "privacy.s7.i1": "麦克风 / 语音识别：用于语音输入",
      "privacy.s7.i2": "照片：用于针对最近截图提问的功能（仅在开启时）",
      "privacy.s7.i3": "日历 / 提醒事项：用于从灵动岛添加日程和提醒",
      "privacy.s7.i4": "通知：用于对回复进行文字回复",
      "privacy.s8.title": "8. 联系方式",
      "privacy.s8.body": "如对本政策或本应用有疑问，请联系 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>。",

      "licenses.title": "开源许可 - Side Yue",
      "licenses.description": "Side Yue 手机操作功能中使用或参考的开源软件许可证与版权声明。",
      "licenses.heading": "开源许可",
      "licenses.date": "最后更新日期：2026年12月26日",
      "licenses.intro": "Side Yue 的手机操作功能包含源自以下开源软件的设计与移植代码。按照各许可证的要求，此处列出版权声明与许可证链接。移植与修改部分也在应用内及各源文件开头注明。",
      "licenses.repo": "仓库：<a href=\"https://github.com/facebookincubator/muse-gadget-sdk\">facebookincubator/muse-gadget-sdk</a>",
      "licenses.full.apache": "许可证全文：<a href=\"https://www.apache.org/licenses/LICENSE-2.0\">Apache License, Version 2.0</a>",
      "licenses.full.mit": "许可证全文：<a href=\"https://opensource.org/licenses/MIT\">MIT License</a>",
      "licenses.musedive.note": "参考并移植、修改了屏幕操作、BLE HID、OCR 坐标提取等部分内容。",
      "licenses.esp32.note": "为与 ESP32 开发板的 BLE 协议兼容而参考。",
      "licenses.disclaimer": "此外，本应用并非上述项目的官方应用。相关名称与商标归各自权利人所有。"
    },

    ko: {
      "lang.label": "언어 선택",
      "common.back": "← Side Yue",
      "common.firmware": "보드 펌웨어",
      "common.home": "Side Yue 홈",
      "common.privacy": "개인정보 처리방침",
      "common.licenses": "라이선스",
      "common.contact": "문의하기",
      "common.copyright": "© 2026 Side Yue",

      "index.title": "Side Yue - 음성으로 말하고 AI가 iPhone을 조작",
      "index.description": "Side Yue는 측면 버튼을 길게 눌러 말하면 Dynamic Island에 답변을 표시하는 앱입니다. 호환 Bluetooth 보드와 연결하면 AI가 음성 지시로 iPhone을 조작할 수 있습니다.",
      "index.lead": "측면 버튼을 길게 누르고 말하기만 하세요.<br>답변은 Dynamic Island에 표시됩니다. 호환 보드가 있으면 AI가 iPhone 조작까지 도와줍니다.",
      "index.badge": "iOS 26.2 이상 / Dynamic Island 탑재 모델 / 무료",
      "index.features.title": "주요 기능",
      "index.features.c1.title": "AI가 스마트폰 조작(선택)",
      "index.features.c1.body": "호환되는 Bluetooth 보드와 함께 사용하면 \"알람 맞춰줘\", \"검색해줘\" 같은 음성 지시를 AI가 iPhone에서 실행합니다. 전송·결제·삭제 전에는 확인을 거칩니다. 보드가 없어도 대화 기능은 그대로 사용할 수 있습니다.",
      "index.features.c2.title": "화면 이동 없이 대화",
      "index.features.c2.body": "열려 있는 앱 그대로 측면 버튼을 길게 눌러 말하고 Dynamic Island에서 답변을 읽을 수 있습니다.",
      "index.features.c3.title": "나만의 Muse와 대화",
      "index.features.c3.body": "자신의 Side Bridge 엔드포인트를 설정하면 자신의 Muse와 직접 대화할 수 있습니다. 연결 주소와 키는 각자의 것을 사용합니다.",
      "index.features.c4.title": "각 AI 앱으로 바로 전달",
      "index.features.c4.body": "Claude / ChatGPT / Gemini / Grok 프리셋에서는 인식된 텍스트를 전달해 각 앱을 바로 엽니다. 별도 설정은 필요 없습니다.",
      "index.features.c5.title": "문맥도 함께",
      "index.features.c5.body": "활성화하면 복사한 내용이나 최근 스크린샷을 문맥으로 첨부해 질문할 수 있습니다.",
      "index.features.c6.title": "대기 중 녹음 없음",
      "index.features.c6.body": "대기 중에는 녹음하지 않습니다. 마이크는 길게 눌러 말할 때만 사용합니다.",
      "index.features.c7.title": "대화 기록과 문자 답장",
      "index.features.c7.body": "에이전트별로 대화 기록을 확인할 수 있으며, 답변에 문자로도 답장할 수 있습니다.",
      "index.howto.title": "사용 방법",
      "index.howto.s1": "Side Yue를 열고 대화할 대상을 선택합니다(자신의 Muse 또는 각 AI 프리셋).",
      "index.howto.s2": "대기를 ON으로 켭니다.",
      "index.howto.s3": "iPhone 설정에서 측면 버튼 길게 누르기 할당을 Side Yue로 지정합니다.",
      "index.howto.s4": "어느 화면에서나 측면 버튼을 길게 누르고 말해보세요.",
      "index.fw.title": "보드 펌웨어",
      "index.fw.body": "스마트폰 조작에 사용하는 호환 보드(ESP32)의 펌웨어 플래싱 방법은 <a href=\"firmware.html\">여기</a>에서 확인하세요.",
      "index.privacy.title": "개인정보 보호",
      "index.privacy.body": "음성 인식은 기기에서 처리되며 음성 데이터는 외부로 전송되지 않습니다. 전송되는 것은 인식된 텍스트뿐이며, 대상은 사용자가 직접 설정한 엔드포인트입니다. 스마트폰 조작을 사용할 때도 화면 공유를 시작한 동안에만 공유 화면이 설정된 엔드포인트로 전송되며 언제든 중지할 수 있습니다. 광고 및 추적은 없습니다. 자세한 내용은 <a href=\"privacy.html\">개인정보 처리방침</a>과 <a href=\"licenses.html\">라이선스</a>를 확인하세요.",
      "index.faq.title": "자주 묻는 질문",
      "index.faq.q1": "지원 기종은?",
      "index.faq.a1": "iOS 26.2 이상이며 Dynamic Island가 탑재된 iPhone입니다. 측면 버튼 길게 누르기 할당은 일본 지역 iOS 26.2에서 사용할 수 있는 Side Button Access를 이용합니다.",
      "index.faq.q2": "자신의 Muse와 대화하려면 무엇이 필요한가요?",
      "index.faq.a2": "자신의 Side Bridge 엔드포인트 URL과 키가 필요합니다. 앱 내 설정 안내에 따라 자신의 Muse에 연결 설정을 요청할 수 있습니다.",
      "index.faq.q3": "대기 중 계속 녹음하나요?",
      "index.faq.a3": "아니요. 대기 중에는 녹음하지 않으며, 마이크는 길게 눌러 대화를 시작할 때만 사용합니다.",
      "index.support.title": "지원",
      "index.support.body": "문의 및 오류 제보는 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>로 연락해 주세요.",

      "firmware.title": "보드 펌웨어 - Side Yue",
      "firmware.description": "Side Yue의 스마트폰 조작에 사용하는 ESP32 보드(Seeed XIAO ESP32S3)용 펌웨어 플래싱 안내입니다.",
      "firmware.heading": "보드 펌웨어",
      "firmware.lead": "Side Yue에서 Muse가 iPhone을 조작하려면 호환 보드에 전용 펌웨어를 기록해야 합니다.<br>기록은 PC 브라우저에서 몇 분이면 완료됩니다.",
      "firmware.req.title": "준비물",
      "firmware.req.i1": "호환 보드: Seeed Studio XIAO ESP32S3(안테나 포함)",
      "firmware.req.i2": "USB-C 케이블(데이터 전송 지원)",
      "firmware.req.i3": "PC(Chrome 또는 Edge 사용 가능)",
      "firmware.req.i4": "iPhone(Side Yue 설치됨)",
      "firmware.flash.title": "펌웨어 기록",
      "firmware.btn.flash": "브라우저에서 기록",
      "firmware.btn.stable": "안정판 펌웨어 다운로드",
      "firmware.btn.beta": "베타 v0.2.0-beta.1(GitHub Releases)",
      "firmware.beta.note": "베타 버전은 개발 중인 선행 버전입니다. 본인 책임하에 이용해 주세요. 정상 작동하지 않으면 아래 USB 복구 절차로 안정판으로 되돌릴 수 있습니다.",
      "firmware.flash.s1": "보드에 안테나를 장착하고 USB-C 케이블로 PC에 연결합니다.",
      "firmware.flash.s2": "PC의 Chrome 또는 Edge에서 기록 페이지를 열고 다운로드한 펌웨어 파일(<code>.bin</code>)을 선택합니다.",
      "firmware.flash.s3": "시리얼 포트 선택 화면에서 보드(USB JTAG/serial debug unit 등)를 선택하고 기록을 실행합니다.",
      "firmware.flash.s4": "기록 완료 표시가 나오면 보드를 PC에서 분리하고 전원(보조 배터리 등)에 다시 연결합니다.",
      "firmware.esptool.lead": "브라우저 기록이 잘 되지 않으면 esptool로도 기록할 수 있습니다.",
      "firmware.esptool.note": "포트 이름은 환경에 맞게 바꿔 입력하세요(Windows는 <code>COM3</code> 등, Mac은 <code>/dev/tty.usbmodem*</code> 등).",
      "firmware.pair.title": "기록 후 페어링",
      "firmware.pair.s1": "iPhone의 「설정 → 손쉬운 사용 → 터치 → AssistiveTouch」를 켭니다.",
      "firmware.pair.s2": "「설정 → 손쉬운 사용 → 확대/축소」를 켜고 최대 확대 수준을 최소(1.2x)로, 표시는 전체 화면 확대/축소로 설정합니다. 탭 조작에 필요합니다.",
      "firmware.pair.s3": "Side Yue를 열고 사용 방법에서 「보드 있음(ESP32)」을 선택합니다.",
      "firmware.pair.s4": "설정 안내에 따라 보드를 연결하고 자신의 Muse와 페어링합니다.",
      "firmware.pair.s5": "화면 공유를 시작해 테스트하고 음성 지시로 조작되는지 확인합니다.",
      "firmware.recovery.title": "USB 복구 절차",
      "firmware.recovery.s1": "보드를 USB-C 케이블로 PC에 연결합니다.",
      "firmware.recovery.s2": "안정판 펌웨어(<code>firmware.bin</code>)를 다운로드합니다.",
      "firmware.recovery.s3": "PC의 Chrome 또는 Edge에서 이 페이지의 「브라우저에서 기록」을 누르거나 esptool로 <code>write-flash 0x0 firmware.bin</code>을 실행합니다.",
      "firmware.recovery.s4": "기록 완료 후 보드를 전원에 다시 연결하고 iPhone의 Bluetooth 설정에서 기존 보드 등록을 삭제한 뒤 다시 페어링합니다.",
      "firmware.notes.title": "주의 사항",
      "firmware.notes.i1": "펌웨어를 업데이트한 후에는 iPhone의 Bluetooth 설정에서 기존 보드 등록을 삭제하고 다시 페어링해야 할 수 있습니다.",
      "firmware.notes.i2": "조작 중에는 보드를 iPhone 가까이에 두세요. 멀어지면 Bluetooth 연결이 끊길 수 있습니다.",
      "firmware.notes.i3": "전송·결제·삭제 등의 작업 전에는 Side Yue가 확인을 거칩니다.",
      "firmware.notes.i4": "문제가 발생하면 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>로 연락해 주세요.",

      "privacy.title": "개인정보 처리방침 - Side Yue",
      "privacy.description": "Side Yue 개인정보 처리방침. 기기 내 음성 인식, 설정된 엔드포인트로 전송되는 정보, 권한 사용 목적을 설명합니다.",
      "privacy.heading": "개인정보 처리방침",
      "privacy.date": "최종 업데이트: 2026년 12월 25일",
      "privacy.intro": "Side Yue(이하 \"본 앱\")는 iPhone의 측면 버튼을 길게 눌러 음성으로 말하고 답변을 Dynamic Island에 표시하는 앱입니다. 본 방침은 본 앱이 다루는 정보와 그 처리 방식을 설명합니다.",
      "privacy.s1.title": "1. 기본 방침",
      "privacy.s1.i1": "본 앱 자체는 개발자 서버로 개인정보를 수집하거나 전송하지 않으며, 계정 등록도 없습니다.",
      "privacy.s1.i2": "광고·추적·분석 SDK가 포함되어 있지 않습니다.",
      "privacy.s1.i3": "대화는 사용자가 직접 설정한 엔드포인트(각자의 Side Bridge 엔드포인트 등)로 전송됩니다. 전송되는 정보는 해당 엔드포인트 운영자의 정책을 따릅니다.",
      "privacy.s2.title": "2. 음성과 음성 인식",
      "privacy.s2.i1": "마이크는 사용자가 측면 버튼 길게 누르기 등으로 대화를 시작할 때만 사용합니다. 대기 중에는 녹음하지 않습니다.",
      "privacy.s2.i2": "음성 인식은 Apple의 SpeechAnalyzer / DictationTranscriber를 통해 기기에서 이루어지며 음성 데이터는 본 앱에서 외부로 전송되지 않습니다.",
      "privacy.s2.i3": "인식된 텍스트는 사용자가 설정한 엔드포인트로 전송됩니다.",
      "privacy.s3.title": "3. 설정된 엔드포인트로 전송되는 정보",
      "privacy.s3.lead": "대화를 위해 사용자가 설정한 엔드포인트(Side Bridge 엔드포인트)로 다음 정보가 전송됩니다.",
      "privacy.s3.i1": "인식된 텍스트(및 직접 입력한 텍스트)",
      "privacy.s3.i2": "대화를 구분하기 위한 임의 ID(기기 내 생성)",
      "privacy.s3.i3": "사용자가 활성화한 경우에만: 클립보드 내용, 최근 스크린샷 이미지(문맥으로 첨부하는 경우)",
      "privacy.s3.tail": "연결용 API 키는 기기의 Keychain에 저장되며 설정된 엔드포인트 인증에만 사용됩니다.",
      "privacy.s4.title": "4. 다른 AI 앱 열기 기능",
      "privacy.s4.p1": "Claude / ChatGPT / Gemini / Grok 등의 프리셋을 선택한 경우 본 앱은 인식된 텍스트를 전달해 각 회사의 앱 또는 웹사이트를 엽니다. 이후 처리는 각 회사의 개인정보 처리방침을 따릅니다.",
      "privacy.s4.p2": "Claude API / Gemini API / OpenAI API 대상을 선택한 경우 인식된 텍스트(및 활성화한 문맥)는 사용자가 입력한 각 API 키를 이용해 각 회사의 API로 직접 전송되며 개발자 서버를 거치지 않습니다. 이후 처리는 각 회사의 개인정보 처리방침을 따릅니다.",
      "privacy.s5.title": "5. 스마트폰 조작 기능(선택)",
      "privacy.s5.i1": "호환되는 Bluetooth 보드와 연결한 경우에만 사용할 수 있는 선택 기능입니다. 보드가 없어도 대화 기능은 그대로 사용할 수 있습니다.",
      "privacy.s5.i2": "사용자가 화면 공유를 시작한 경우에만 공유 중인 화면이 사용자가 설정한 엔드포인트(자신의 Muse 등)로 전송되며 개발자 서버로 전송되지 않습니다.",
      "privacy.s5.i3": "화면 공유는 언제든 중지할 수 있으며 조작도 「중지」 명령이나 버튼으로 멈출 수 있습니다. 전송·결제·삭제 등 중요한 작업은 실행 전에 확인을 거칩니다.",
      "privacy.s6.title": "6. 기기 내에 저장되는 정보",
      "privacy.s6.i1": "대화 기록, 설정, 엔드포인트 URL, 임의 대화 ID는 기기 내에 저장됩니다.",
      "privacy.s6.i2": "API 키는 Keychain에 저장됩니다.",
      "privacy.s6.i3": "앱을 삭제하면 이 정보도 함께 삭제됩니다.",
      "privacy.s7.title": "7. 권한 사용 목적",
      "privacy.s7.i1": "마이크 / 음성 인식: 음성 입력용",
      "privacy.s7.i2": "사진: 최근 스크린샷에 대해 질문하는 기능용(활성화한 경우에만)",
      "privacy.s7.i3": "캘린더 / 미리 알림: Dynamic Island에서 일정 및 미리 알림을 등록하기 위함",
      "privacy.s7.i4": "알림: 답변에 문자로 답장하기 위함",
      "privacy.s8.title": "8. 문의",
      "privacy.s8.body": "본 방침 또는 본 앱에 관한 문의는 <a href=\"mailto:support@yuechan.moe\">support@yuechan.moe</a>로 연락해 주세요.",

      "licenses.title": "오픈소스 라이선스 - Side Yue",
      "licenses.description": "Side Yue의 스마트폰 조작 기능에서 사용하거나 참조한 오픈소스 소프트웨어 라이선스 및 저작권 고지입니다.",
      "licenses.heading": "오픈소스 라이선스",
      "licenses.date": "최종 업데이트: 2026년 12월 26일",
      "licenses.intro": "Side Yue의 스마트폰 조작 기능에는 아래 오픈소스 소프트웨어에서 유래한 설계 및 이식 코드가 포함되어 있습니다. 각 라이선스 조건에 따라 저작권 표시와 라이선스 링크를 기재합니다. 이식 및 수정 부분은 앱 내와 각 소스 파일 상단에도 명시되어 있습니다.",
      "licenses.repo": "저장소: <a href=\"https://github.com/facebookincubator/muse-gadget-sdk\">facebookincubator/muse-gadget-sdk</a>",
      "licenses.full.apache": "라이선스 전문: <a href=\"https://www.apache.org/licenses/LICENSE-2.0\">Apache License, Version 2.0</a>",
      "licenses.full.mit": "라이선스 전문: <a href=\"https://opensource.org/licenses/MIT\">MIT License</a>",
      "licenses.musedive.note": "화면 조작, BLE HID, OCR 좌표 추출 등의 일부를 참고하여 이식·수정했습니다.",
      "licenses.esp32.note": "ESP32 보드와의 BLE 프로토콜 호환성을 위해 참조했습니다.",
      "licenses.disclaimer": "또한 본 앱은 위 프로젝트의 공식 앱이 아닙니다. 명칭 및 상표는 각 권리자에게 귀속됩니다."
    }
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== "string") return null;
    var code = raw.toLowerCase().trim().split(/[-_]/)[0];
    return SUPPORTED.indexOf(code) !== -1 ? code : null;
  }

  function detectLang() {
    try {
      var saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}

    var candidates = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ""];
    for (var i = 0; i < candidates.length; i++) {
      var matched = normalizeLang(candidates[i]);
      if (matched) return matched;
    }
    return "en";
  }

  function applyLang(lang, persist) {
    var target = normalizeLang(lang) || "en";
    var dict = DICT[target];
    if (!dict) return;

    document.documentElement.lang = target === "zh" ? "zh-Hans" : target;

    var page = document.body ? document.body.getAttribute("data-page") : "";
    if (page && dict[page + ".title"]) {
      document.title = dict[page + ".title"];
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (page && metaDesc && dict[page + ".description"]) {
      metaDesc.setAttribute("content", dict[page + ".description"]);
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j++) {
      var hel = htmlNodes[j];
      var hkey = hel.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, hkey)) {
        hel.innerHTML = dict[hkey];
      }
    }

    var navs = document.querySelectorAll(".lang-switch");
    for (var k = 0; k < navs.length; k++) {
      if (dict["lang.label"]) {
        navs[k].setAttribute("aria-label", dict["lang.label"]);
      }
    }

    var btns = document.querySelectorAll(".lang-btn");
    for (var m = 0; m < btns.length; m++) {
      var b = btns[m];
      var isActive = b.getAttribute("data-lang") === target;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch (e) {}
    }
  }

  function init() {
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-lang"), true);
      });
    }
    applyLang(detectLang(), false);
  }

  window.SideYueI18n = {
    SUPPORTED: SUPPORTED,
    STORAGE_KEY: STORAGE_KEY,
    DICT: DICT,
    detectLang: detectLang,
    applyLang: applyLang
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
