/* Toi Toi Toi 公式スケジュール（公式サイトより取得）
   出典: https://toitoitoi.asobisystem.com/live_information/schedule/list/ 各公演の詳細ページ
   更新方法: この配列を書き換えるだけ。id は「YYYY-MM-DD-N」（同日内の通し番号）で固定。
   type: LIVE / TV / RADIO / OTHER（特典会・リリースイベントなどは OTHER）
   image: 公式詳細ページのフライヤー画像URL（任意）。公式CDNへの直リンクで、
     画像ファイルはこのリポジトリに置かない。URLが差し替わって404になったら
     アプリ側の onerror で非表示になり、次回の自動更新で拾い直される。
   ※参加率の計算は type:"LIVE" のみが対象。会場は公式詳細ページの
     「開催場所・会場」欄の記載に基づく（東京都以外は末尾に（県名）を付与）。
   ※公式カテゴリの LIVE / EVENT はどちらもライブ出演のため "LIVE" に寄せている。
     MAGAZINE（誌面掲載のみ）は収録しない。
*/
window.TOITOITOI_SCHEDULE_UPDATED = "2026-12-31";
window.TOITOITOI_SCHEDULE = [
  // ===== 2025-04 =====
  { id:"2025-04-04-1", date:"2025-04-04", type:"LIVE",  title:"ッスッゴイライブ", venue:"EX THEATER ROPPONGI" },
  { id:"2025-04-05-1", date:"2025-04-05", type:"LIVE",  title:"Lady Steady Premium", venue:"品川ステラボール" },
  { id:"2025-04-12-1", date:"2025-04-12", type:"LIVE",  title:"ONE AND ONLY Vol.13", venue:"harevutai" },
  { id:"2025-04-13-1", date:"2025-04-13", type:"LIVE",  title:"TOKYO GIRLS GIRLS \"Day2\"", venue:"品川ステラボール" },
  { id:"2025-04-20-1", date:"2025-04-20", type:"LIVE",  title:"Lady Steady", venue:"duo MUSIC EXCHANGE" },
  { id:"2025-04-27-1", date:"2025-04-27", type:"LIVE",  title:"HYPE IDOL! ×アドレナリン DAY2", venue:"お台場特設会場　お台場青海地区P区画 肉フェスメインステージ" },

  // ===== 2025-05 =====
  { id:"2025-05-03-1", date:"2025-05-03", type:"LIVE",  title:"Toi Toi Toi MOMO’s Birthday Party！〜さくらもも生誕祭〜", venue:"表参道GROUND" },
  { id:"2025-05-04-1", date:"2025-05-04", type:"LIVE",  title:"歌舞伎町UP GATE↑↑ 2025", venue:"APEXIA" },
  { id:"2025-05-05-1", date:"2025-05-05", type:"LIVE",  title:"AGE FES!", venue:"Zepp DiverCity" },
  { id:"2025-05-17-1", date:"2025-05-17", type:"LIVE",  title:"ッスッゴイライブ", venue:"有楽町ヒューリックホール" },
  { id:"2025-05-18-1", date:"2025-05-18", type:"LIVE",  title:"MyDearDarlin’ presents『Live Loud! -vol.1-』", venue:"神田明神ホール" },
  { id:"2025-05-19-1", date:"2025-05-19", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"duo MUSIC EXCHANGE" },
  { id:"2025-05-24-1", date:"2025-05-24", type:"LIVE",  title:"ONE AND ONLY Vol.15", venue:"harevutai" },
  { id:"2025-05-30-1", date:"2025-05-30", type:"LIVE",  title:"5月30日『Toi Toi Toi 1stワンマンライブ〜Be Alright〜』", venue:"品川・ステラボール" },
  { id:"2025-05-31-1", date:"2025-05-31", type:"LIVE",  title:"TIF × GMOシブヤエンタメ祭", venue:"O-nest" },

  // ===== 2025-06 =====
  { id:"2025-06-01-1", date:"2025-06-01", type:"LIVE",  title:"TIF × GMOシブヤエンタメ祭", venue:"O-WEST" },
  { id:"2025-06-07-1", date:"2025-06-07", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"EBiS303" },
  { id:"2025-06-14-1", date:"2025-06-14", type:"LIVE",  title:"Toi Toi Toi主催無銭単独公演『lumière』", venue:"Veats SHIBUYA" },
  { id:"2025-06-15-1", date:"2025-06-15", type:"LIVE",  title:"TIF学園祭　2025", venue:"ベルエポック美容専門学校第二校舎" },
  { id:"2025-06-18-1", date:"2025-06-18", type:"LIVE",  title:"GIGA•GIGA SONIC@KT Zepp Yokohama", venue:"KT Zepp Yokohama（神奈川）" },
  { id:"2025-06-21-1", date:"2025-06-21", type:"LIVE",  title:"Toi Toi Toi Tina’s Birthday Party！〜 星野ティナ生誕祭〜", venue:"表参道GROUND" },
  { id:"2025-06-22-1", date:"2025-06-22", type:"LIVE",  title:"YATSUI FESTIVAL! 2025", venue:"WOMB" },
  { id:"2025-06-29-1", date:"2025-06-29", type:"LIVE",  title:"ONE AND ONLY Vol.18", venue:"飛行船シアター" },
  { id:"2025-06-30-1", date:"2025-06-30", type:"LIVE",  title:"JAPAN IDOL SUPER LIVE 2025", venue:"豊洲ピット" },

  // ===== 2025-07 =====
  { id:"2025-07-05-1", date:"2025-07-05", type:"LIVE",  title:"超NATSUZOME 2025", venue:"幕張海浜公園Gブロック特設会場（千葉）" },
  { id:"2025-07-06-1", date:"2025-07-06", type:"LIVE",  title:"超NATSUZOME 2025", venue:"幕張海浜公園Gブロック特設会場（千葉）" },
  { id:"2025-07-10-1", date:"2025-07-10", type:"LIVE",  title:"MARQUEE祭 Vol.161", venue:"O-West" },
  { id:"2025-07-13-1", date:"2025-07-13", type:"LIVE",  title:"SPARK 2025 渋谷納涼祭", venue:"ベルサール渋谷ガーデン/他" },
  { id:"2025-07-15-1", date:"2025-07-15", type:"LIVE",  title:"ONE AND ONLY Vol.20 1st.Anniversary Day1", venue:"Spotify O-WEST" },
  { id:"2025-07-17-1", date:"2025-07-17", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"TOKYO FM HALL" },
  { id:"2025-07-19-1", date:"2025-07-19", type:"LIVE",  title:"Toi Toi Toi Kaori's Birthday Party!〜一条カオリ生誕祭〜", venue:"表参道GROUND" },
  { id:"2025-07-19-2", date:"2025-07-19", type:"LIVE",  title:"Toi Toi Toi Moka's Birthday Party!〜橋本萌花生誕祭〜", venue:"表参道GROUND" },
  { id:"2025-07-21-1", date:"2025-07-21", type:"LIVE",  title:"IDOL ∞ INFINITY SUMMER SP", venue:"竹芝ニューピアホール" },
  { id:"2025-07-22-1", date:"2025-07-22", type:"LIVE",  title:"UTAGE FES Vol.3", venue:"新宿各所" },
  { id:"2025-07-26-1", date:"2025-07-26", type:"LIVE",  title:"TOKYO GIRLS GIRLS ~ 5th Anniversary day2 ~", venue:"品川インターシティホール / 品川グランドホール" },
  { id:"2025-07-27-1", date:"2025-07-27", type:"LIVE",  title:"六本木アイドルフェスティバル2025", venue:"六本木ヒルズアリーナ" },

  // ===== 2025-08 =====
  { id:"2025-08-02-1", date:"2025-08-02", type:"LIVE",  title:"TIF2025", venue:"" },
  { id:"2025-08-05-1", date:"2025-08-05", type:"LIVE",  title:"Muse Music SP", venue:"WOMBLIVE" },
  { id:"2025-08-10-1", date:"2025-08-10", type:"LIVE",  title:"Trio!", venue:"EBISU Viblue" },
  { id:"2025-08-11-1", date:"2025-08-11", type:"LIVE",  title:"IDOL SUMMER JUNGLE", venue:"お台場R地区" },
  { id:"2025-08-13-1", date:"2025-08-13", type:"LIVE",  title:"NEO JAPONISM主催フェス「NEO KASSEN2025」", venue:"club asia" },
  { id:"2025-08-14-1", date:"2025-08-14", type:"LIVE",  title:"shibuya luisant Vol.38", venue:"Spotify O-Crest" },
  { id:"2025-08-16-1", date:"2025-08-16", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"TOKYO FM HALL" },
  { id:"2025-08-17-1", date:"2025-08-17", type:"LIVE",  title:"Toi Toi Toi Kyoka's Birthday Party!〜谷屋杏香生誕祭〜", venue:"表参道GROUND" },
  { id:"2025-08-17-2", date:"2025-08-17", type:"LIVE",  title:"Toi Toi Toi主催「Festa」", venue:"表参道GROUND" },
  { id:"2025-08-22-1", date:"2025-08-22", type:"TV",    title:"【ABEMA】『パーラーカチ盛り ABEMA店』にさくらもも・星野ティナ 出演決定！", venue:"" },
  { id:"2025-08-23-1", date:"2025-08-23", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード町田店", venue:"タワーレコード町田店 イベントスペース" },
  { id:"2025-08-24-1", date:"2025-08-24", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠HMV＆BOOKS SHIBUYA 5F", venue:"HMV＆BOOKS SHIBUYA 5Fイベントスペース" },
  { id:"2025-08-30-1", date:"2025-08-30", type:"LIVE",  title:"@ JAM EXPO 2025 supported by UP-T", venue:"横浜アリーナ（神奈川）" },
  { id:"2025-08-31-1", date:"2025-08-31", type:"LIVE",  title:"@JAM EXPO 2025 アイドル大運動会", venue:"（岩崎学園横浜デジタルアーツ専門学校 体育館（神奈川）" },

  // ===== 2025-09 =====
  { id:"2025-09-07-1", date:"2025-09-07", type:"LIVE",  title:"アイドル学園フェス -2025 Autumn-", venue:"神田スクエアホール" },
  { id:"2025-09-09-1", date:"2025-09-09", type:"LIVE",  title:"衛星とカラテアPresents「超 明星現象 2025」", venue:"WWW" },
  { id:"2025-09-13-1", date:"2025-09-13", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード渋谷店 5F", venue:"タワーレコード渋谷店 5F" },
  { id:"2025-09-14-1", date:"2025-09-14", type:"LIVE",  title:"@JAM PARTY vol.112", venue:"横浜みなとみらいブロンテ（神奈川）" },
  { id:"2025-09-15-1", date:"2025-09-15", type:"LIVE",  title:"SPARK2025 in MAKUHARI", venue:"幕張メッセ 国際展示場 9-11ホール（千葉）" },
  { id:"2025-09-15-2", date:"2025-09-15", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード池袋店", venue:"タワーレコード池袋店" },
  { id:"2025-09-17-1", date:"2025-09-17", type:"LIVE",  title:"Toi Toi Toi主催無銭単独公演「Sortilune」", venue:"表参道GROUND" },
  { id:"2025-09-20-1", date:"2025-09-20", type:"LIVE",  title:"NAKAYOSHI FES.2025", venue:"clubasia" },
  { id:"2025-09-21-1", date:"2025-09-21", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード川崎店", venue:"タワーレコード川崎店内 イベントスペース（神奈川）" },
  { id:"2025-09-23-1", date:"2025-09-23", type:"LIVE",  title:"KAWAII PARTY", venue:"シティホール五反田" },
  { id:"2025-09-23-2", date:"2025-09-23", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード津田沼店", venue:"タワーレコード津田沼店内 イベントスペース（千葉）" },
  { id:"2025-09-26-1", date:"2025-09-26", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠新星堂アスナル金山店内イベントスペース", venue:"新星堂アスナル金山店内イベントスペース（愛知）" },
  { id:"2025-09-27-1", date:"2025-09-27", type:"LIVE",  title:"SHIZUOKA MUSIC GENIC 2025 autumn", venue:"LIVE ROXY SHIZUOKA（静岡）" },
  { id:"2025-09-28-1", date:"2025-09-28", type:"LIVE",  title:"「アイドル甲子園 in TACHIKAWA STAGE GARDEN」-DAY2-", venue:"立川ステージガーデン" },
  { id:"2025-09-29-1", date:"2025-09-29", type:"LIVE",  title:"Pop Nova.", venue:"CLUB CITTA’（神奈川）" },

  // ===== 2025-10 =====
  { id:"2025-10-02-1", date:"2025-10-02", type:"LIVE",  title:"HEROINES FES -渋谷サーキット-", venue:"" },
  { id:"2025-10-04-1", date:"2025-10-04", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコードららぽーと立川立飛店", venue:"タワーレコードららぽーと立川立飛店" },
  { id:"2025-10-05-1", date:"2025-10-05", type:"LIVE",  title:"Toi Toi Toi半周年記念ライブ『Chapitre 0.5』", venue:"duo MUSIC EXCHANGE" },
  { id:"2025-10-10-1", date:"2025-10-10", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"新宿ReNY" },
  { id:"2025-10-11-1", date:"2025-10-11", type:"TV",    title:"新潟テレビ21『まるどりっ！UP』にさくらもも出演🩷", venue:"" },
  { id:"2025-10-12-1", date:"2025-10-12", type:"LIVE",  title:"UP-T presents かがやきフェス2025", venue:"金沢歌劇座（石川）" },
  { id:"2025-10-13-1", date:"2025-10-13", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード町田店", venue:"タワーレコード町田店" },
  { id:"2025-10-14-1", date:"2025-10-14", type:"LIVE",  title:"Idolverse Fes", venue:"Spotify O-EAST" },
  { id:"2025-10-15-1", date:"2025-10-15", type:"TV",    title:"favtoi～全力バカ騒ぎバトルFES～", venue:"" },
  { id:"2025-10-18-1", date:"2025-10-18", type:"LIVE",  title:"GIGA•GIGA SONIC presented by UtaTen / チェキチャ 〜推ししか勝たん！君と僕とのギガ推し祭🏮〜", venue:"幕張メッセ国際展示場ホール7-8（千葉）" },
  { id:"2025-10-18-2", date:"2025-10-18", type:"LIVE",  title:"ideal peco presents『Carat Stage Vol.1』", venue:"SHIBUYA DIVE" },
  { id:"2025-10-19-1", date:"2025-10-19", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコードららぽーと立川立飛店", venue:"タワーレコードららぽーと立川立飛店" },
  { id:"2025-10-21-1", date:"2025-10-21", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠HMV＆BOOKS SHIBUYA 6F", venue:"HMV＆BOOKS SHIBUYA 6F" },
  { id:"2025-10-22-1", date:"2025-10-22", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード錦糸町パルコ店", venue:"タワーレコード錦糸町パルコ店" },
  { id:"2025-10-23-1", date:"2025-10-23", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠HMV＆BOOKS SHIBUYA 6F", venue:"HMV＆BOOKS SHIBUYA 6F" },
  { id:"2025-10-24-1", date:"2025-10-24", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠イオンモール幕張新都心　グランドモール1Fグランドコート", venue:"イオンモール幕張新都心　グランドモール1Fグランドコート（千葉）" },
  { id:"2025-10-25-1", date:"2025-10-25", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード横浜ビブレ店", venue:"タワーレコード横浜ビブレ店（神奈川）" },
  { id:"2025-10-26-1", date:"2025-10-26", type:"LIVE",  title:"TOKYO GIRLS GIRLS Halloween!!", venue:"TFTホール1000 / TFTホール500" },
  { id:"2025-10-26-2", date:"2025-10-26", type:"OTHER", title:"🪄💿1stシングルCD『Toi Toi Toi』発売記念リリースイベント＠タワーレコード錦糸町パルコ店", venue:"タワーレコード錦糸町パルコ店" },
  { id:"2025-10-28-1", date:"2025-10-28", type:"LIVE",  title:"Toi Toi Toi主催単独公演「Charme du sourire」", venue:"表参道GROUND" },
  { id:"2025-10-29-1", date:"2025-10-29", type:"LIVE",  title:"🎃Toi Toi Toi主催単独公演「Trick or Toi Toi Toi」🎃", venue:"表参道GROUND" },
  { id:"2025-10-30-1", date:"2025-10-30", type:"LIVE",  title:"KAWAII PARTY Halloween!!", venue:"TOKYO FM HALL" },

  // ===== 2025-11 =====
  { id:"2025-11-01-1", date:"2025-11-01", type:"LIVE",  title:"POLAROID mini 30 vol.2", venue:"赤羽ReNY alpha" },
  { id:"2025-11-02-1", date:"2025-11-02", type:"LIVE",  title:"shook the SELENE", venue:"白金高輪SELENEb2" },
  { id:"2025-11-03-1", date:"2025-11-03", type:"LIVE",  title:"わーすた主催『にゃんぽこらフェス！』", venue:"ベルサール汐留" },
  { id:"2025-11-09-1", date:"2025-11-09", type:"LIVE",  title:"主催単独公演「Charme du sourire」", venue:"表参道GROUND" },
  { id:"2025-11-10-1", date:"2025-11-10", type:"LIVE",  title:"うるトラすフェスタ vol.39", venue:"渋谷 CLUB QUATTRO" },
  { id:"2025-11-15-1", date:"2025-11-15", type:"LIVE",  title:"PEAK SPOT JOIN Vol.1", venue:"LIQUIDROOM" },
  { id:"2025-11-23-1", date:"2025-11-23", type:"LIVE",  title:"TOKYO GIRLS GIRLS extra!!", venue:"EBiS303" },
  { id:"2025-11-24-1", date:"2025-11-24", type:"LIVE",  title:"IDOL ∞ INFINITY vol.16", venue:"EBiS303" },
  { id:"2025-11-29-1", date:"2025-11-29", type:"LIVE",  title:"SPA!FES 2025", venue:"duo MUSIC EXCHANGE" },
  { id:"2025-11-30-1", date:"2025-11-30", type:"LIVE",  title:"shook the harajuku Day.2", venue:"with harajuku" },

  // ===== 2025-12 =====
  { id:"2025-12-01-1", date:"2025-12-01", type:"LIVE",  title:"JAPAN IDOL SUPER LIVE 2025", venue:"EX THEATER ROPPONGI" },
  { id:"2025-12-07-1", date:"2025-12-07", type:"LIVE",  title:"KOSHER＋ 12月編", venue:"恵比寿CreAto" },
  { id:"2025-12-07-2", date:"2025-12-07", type:"LIVE",  title:"LOVE★RHYTHM", venue:"品川グランドホール" },
  { id:"2025-12-13-1", date:"2025-12-13", type:"LIVE",  title:"KAWAII PARTY CIRCUIT!!", venue:"渋谷" },
  { id:"2025-12-16-1", date:"2025-12-16", type:"TV",    title:"日本テレビ『X秒後の新世界』さくらもも・星野ティナ・前垣さら 出演", venue:"" },
  { id:"2025-12-17-1", date:"2025-12-17", type:"LIVE",  title:"HYPE IDOL！年末大感謝無銭Special", venue:"有楽町ヒューリックホール" },
  { id:"2025-12-20-1", date:"2025-12-20", type:"LIVE",  title:"IDOL ∞ INFINITY CHRISTMAS SP", venue:"EBiS303" },
  { id:"2025-12-20-2", date:"2025-12-20", type:"LIVE",  title:"mini TIF vol.112 Xmas SP!!", venue:"GARDEN新木場FACTORY" },
  { id:"2025-12-21-1", date:"2025-12-21", type:"LIVE",  title:"ONE AND ONLY vol.28 〜 Christmas Special 〜", venue:"白金高輪SELENE b2" },
  { id:"2025-12-21-2", date:"2025-12-21", type:"LIVE",  title:"PEAK SPOT JOIN Vol.2 - Xmas SP -", venue:"白金高輪SELENE b2" },
  { id:"2025-12-24-1", date:"2025-12-24", type:"LIVE",  title:"主催単独公演 Merry Toismas", venue:"表参道GROUND" },
  { id:"2025-12-30-1", date:"2025-12-30", type:"LIVE",  title:"主催単独公演", venue:"表参道GROUND" },

  // ===== 2026-01 =====
  { id:"2026-01-05-1", date:"2026-01-05", type:"LIVE",  title:"PEAK SPOT JOIN Vol.3 - 新春 SP - 〜Toi Toi Toi 新体制お披露目〜", venue:"Spotify O-WEST" },
  { id:"2026-01-11-1", date:"2026-01-11", type:"LIVE",  title:"sound stock Vol.6", venue:"Spotify O-Crest" },
  { id:"2026-01-17-1", date:"2026-01-17", type:"LIVE",  title:"1月主催ライブ〜おまじない〜", venue:"表参道GROUND" },
  { id:"2026-01-18-1", date:"2026-01-18", type:"LIVE",  title:"ッスッゴイライブ", venue:"品川インターシティホール" },
  { id:"2026-01-20-1", date:"2026-01-20", type:"LIVE",  title:"HANIKAMI Vol.1", venue:"Spotify O-EAST" },
  { id:"2026-01-22-1", date:"2026-01-22", type:"LIVE",  title:"ONE AND ONLY Vol.29 SP", venue:"豊洲PIT" },
  { id:"2026-01-24-1", date:"2026-01-24", type:"LIVE",  title:"【名古屋 Day.1】miniちかっぱ祭ver.26.0inNAGOYA", venue:"ZephyrHall（愛知）" },
  { id:"2026-01-25-1", date:"2026-01-25", type:"LIVE",  title:"【名古屋 Day.2】miniちかっぱ祭ver.26.0inNAGOYA", venue:"ZephyrHall（愛知）" },
  { id:"2026-01-27-1", date:"2026-01-27", type:"LIVE",  title:"UTAGE FES Vol.4", venue:"新宿LOFT" },
  { id:"2026-01-28-1", date:"2026-01-28", type:"LIVE",  title:"GIGA•GIGA SONIC presented by UtaTen / チェキチャ", venue:"duo MUSIC EXCHANGE" },
  { id:"2026-01-31-1", date:"2026-01-31", type:"LIVE",  title:"Toi Toi Toi Sara's Birthday Party!〜前垣さら生誕祭〜", venue:"表参道GROUND" },

  // ===== 2026-02 =====
  { id:"2026-02-01-1", date:"2026-02-01", type:"LIVE",  title:"sound stock Vol.7 × iCON DOLL LOUNGE 2026【part.1】", venue:"豊洲PIT" },
  { id:"2026-02-02-1", date:"2026-02-02", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"渋谷WOMB" },
  { id:"2026-02-03-1", date:"2026-02-03", type:"LIVE",  title:"GIGA•GIGA SONIC", venue:"Zepp Shinjuku" },
  { id:"2026-02-06-1", date:"2026-02-06", type:"LIVE",  title:"IDOL ∞ INFINITY PREMIUM vol.5", venue:"Spotify O-nest" },
  { id:"2026-02-07-1", date:"2026-02-07", type:"LIVE",  title:"SAITAMA e-sportsリンクフェス -2026 WINTER-", venue:"エミテラス所沢（埼玉）" },
  { id:"2026-02-08-1", date:"2026-02-08", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"ステラボール" },
  { id:"2026-02-09-1", date:"2026-02-09", type:"LIVE",  title:"MARQUEE祭 Vol,170", venue:"duo MUSIC EXCHANGE" },
  { id:"2026-02-11-1", date:"2026-02-11", type:"LIVE",  title:"❤️萩田こころ❤️生誕祭", venue:"表参道GROUND" },
  { id:"2026-02-14-1", date:"2026-02-14", type:"LIVE",  title:"【大阪】PEAK SPOT JOIN Vol.4", venue:"am HALL（大阪）" },
  { id:"2026-02-15-1", date:"2026-02-15", type:"LIVE",  title:"【大阪】OSAKA GIRLS GIRLS circuit!!", venue:"大阪5会場（大阪）" },
  { id:"2026-02-20-1", date:"2026-03-16", type:"LIVE",  title:"sound stock Vol.8 × iCON DOLL LOUNGE 2026", venue:"Spotify O-EAST" },  // 公式の公演日欄は2/20(チケット先行開始日)だが詳細本文・Eventernoteで3/16。記録保護のためidは据え置き
  { id:"2026-02-22-1", date:"2026-02-22", type:"LIVE",  title:"Merry Made vol.2", venue:"EBiS303" },
  { id:"2026-02-25-1", date:"2026-02-25", type:"LIVE",  title:"HANiKAMi Vol,2", venue:"豊洲PIT" },

  // ===== 2026-03 =====
  { id:"2026-03-01-1", date:"2026-03-01", type:"LIVE",  title:"【名古屋】PEAK SPOT JOIN Vol.5", venue:"名古屋インターナショナルレジェンドホール（愛知）" },
  { id:"2026-03-03-1", date:"2026-03-03", type:"LIVE",  title:"ッスッゴイライブ-ひなまつりSP-", venue:"Zepp Shinjuku" },
  { id:"2026-03-06-1", date:"2026-03-06", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026 前夜祭", venue:"Spotify O-EAST" },
  { id:"2026-03-07-1", date:"2026-03-07", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026", venue:"duo MUSIC EXCHANGE" },
  { id:"2026-03-08-1", date:"2026-03-08", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026", venue:"Spotify O-Crest" },
  { id:"2026-03-12-1", date:"2026-03-12", type:"OTHER", title:"来店イベント『sound stock × iCON DOLL LOUNGE 2026』POP UP SHOP", venue:"ラフォーレ原宿" },
  { id:"2026-03-14-1", date:"2026-03-14", type:"LIVE",  title:"ONE AND ONLY Vol.31", venue:"飛行船シアター" },
  { id:"2026-03-15-1", date:"2026-03-15", type:"OTHER", title:"IDOL RUNWAY COLLECTION 2026", venue:"国立代々木競技場 第一体育館" },
  // ↓公式サイト未掲載・Eventernote等の外部情報（出演可否は要確認）
  { id:"2026-03-17-1", date:"2026-03-17", type:"LIVE",  title:"MAGICAL SPEC Spotify O-nest 定期公演 vol.20 Weekday session", venue:"Spotify O-nest" },  // 公式未掲載（ticketdive・Eventernoteで出演確認、ユーザー確認済み）
  { id:"2026-03-21-1", date:"2026-03-21", type:"LIVE",  title:"Toi Toi Toi 3月主催ライブ", venue:"五反田BLAZE" },
  { id:"2026-03-22-1", date:"2026-03-22", type:"LIVE",  title:"【東京】PEAK SPOT JOIN Vol.6", venue:"池袋 harevutai" },
  // ↓公式サイト未掲載・Eventernote等の外部情報（出演可否は要確認）
  { id:"2026-03-22-2", date:"2026-03-22", type:"LIVE",  title:"PEAK SPOT JOIN Vol.7 -東京公演-", venue:"池袋 harevutai" },  // 公式未掲載（fav me公式X・Eventernoteで出演確認、ユーザー確認済み）
  { id:"2026-03-26-1", date:"2026-03-26", type:"LIVE",  title:"Zipper×NIG FES  –LIVE & FASHION SHOW–", venue:"Kanadevia Hall" },
  { id:"2026-03-29-1", date:"2026-03-29", type:"LIVE",  title:"sound stock Vol.9", venue:"BLAZE GOTANDA" },

  // ===== 2026-04 =====
  { id:"2026-04-01-1", date:"2026-04-01", type:"LIVE",  title:"🩷さくらもも🩷 生誕祭", venue:"五反田BLAZE" },
  { id:"2026-04-04-1", date:"2026-04-04", type:"LIVE",  title:"ONE AND ONLY Vol.32 NAGOYA SP", venue:"DIAMOND HALL（愛知）" },
  { id:"2026-04-09-1", date:"2026-04-09", type:"LIVE",  title:"HANiKAMi Vol,3", venue:"豊洲PIT" },
  { id:"2026-04-12-1", date:"2026-04-12", type:"TV",    title:"【ABEMA】 30時間限界突破フェス 『最強バズりソング歌謡祭』出演決定！", venue:"" },
  { id:"2026-04-15-1", date:"2026-04-15", type:"LIVE",  title:"IDOL ∞ INFINITY PREMIUM vol.8", venue:"ヒューリックホール東京" },
  { id:"2026-04-19-1", date:"2026-04-19", type:"LIVE",  title:"PEAK SPOT JOIN EXTRA", venue:"SHIBUYA PLEASURE PLEASURE" },
  { id:"2026-04-25-1", date:"2026-04-25", type:"LIVE",  title:"ONE AND ONLY Vol.33", venue:"白金高輪SELENE b2" },
  { id:"2026-04-26-1", date:"2026-04-26", type:"LIVE",  title:"4月主催ライブ〜Bloom Anyway〜", venue:"表参道GROUND" },
  { id:"2026-04-27-1", date:"2026-04-27", type:"LIVE",  title:"MARQUEE祭 vol.174", venue:"duo MUSIC EXCHANGE" },
  { id:"2026-04-30-1", date:"2026-04-30", type:"LIVE",  title:"JAPAN IDOL SUPER LIVE 2026 ULTRA FES", venue:"Zepp Shinjuku" },

  // ===== 2026-05 =====
  { id:"2026-05-02-1", date:"2026-05-02", type:"LIVE",  title:"IDOL SUMMER JUNGLE GOLDEN", venue:"お台場R地区" },
  { id:"2026-05-03-1", date:"2026-05-03", type:"LIVE",  title:"PEAK SPOT JOIN Vol.8", venue:"LIQUIDROOM" },
  { id:"2026-05-03-2", date:"2026-05-03", type:"LIVE",  title:"sound stock Vol.11", venue:"恵比寿LIQUIDROOM" },
  { id:"2026-05-05-1", date:"2026-05-05", type:"LIVE",  title:"歌舞伎町UP GATE↑↑2026", venue:"APEXIA" },
  { id:"2026-05-05-2", date:"2026-05-05", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」💙山田せいあ出演", venue:"" },
  { id:"2026-05-09-1", date:"2026-05-09", type:"LIVE",  title:"MAWA LOOP OSAKA 2026", venue:"アメリカ村DROP（大阪）" },
  { id:"2026-05-10-1", date:"2026-05-10", type:"LIVE",  title:"主催 2マンライブ『Toi ×』", venue:"表参道GROUND" },
  { id:"2026-05-13-1", date:"2026-05-13", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」💙山田せいあ出演", venue:"" },
  { id:"2026-05-16-1", date:"2026-05-16", type:"LIVE",  title:"Toi Toi Toi  1st ANNIVERSARY LIVE 〜Re:solution〜", venue:"Spotify O-WEST" },
  { id:"2026-05-20-1", date:"2026-05-20", type:"LIVE",  title:"MARQUEE Fes.-day2-", venue:"Spotify O-EAST" },
  { id:"2026-05-20-2", date:"2026-05-20", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」💙山田せいあ出演", venue:"" },
  { id:"2026-05-23-1", date:"2026-05-23", type:"LIVE",  title:"Merry Made Vol.3", venue:"Zepp Shinjuku" },
  { id:"2026-05-24-1", date:"2026-05-24", type:"LIVE",  title:"ONE AND ONLY Vol.35", venue:"白金高輪SELENE b2" },
  { id:"2026-05-26-1", date:"2026-05-26", type:"TV",    title:"ABEMA「ナオキマンの都市伝説ワイドショー Season3」山田せいあ出演", venue:"" },
  { id:"2026-05-31-1", date:"2026-05-31", type:"LIVE",  title:"６０ＴＲＹ部 × dot yell fes 2026", venue:"SHIBUYA DIVE" },

  // ===== 2026-06 =====
  { id:"2026-06-02-1", date:"2026-06-02", type:"TV",    title:"ABEMA「ナオキマンの都市伝説ワイドショー Season3」 星野ティナ出演", venue:"" },
  { id:"2026-06-03-1", date:"2026-06-03", type:"LIVE",  title:"NEW CARAT WEEKDAY Vol.2", venue:"Spotify O-nest" },
  { id:"2026-06-06-1", date:"2026-06-06", type:"LIVE",  title:"『MARQUEE祭mini Vol.322』", venue:"渋谷Spotify O-nest" },
  { id:"2026-06-10-1", date:"2026-06-10", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」🩵谷屋杏香出演", venue:"" },
  { id:"2026-06-12-1", date:"2026-06-12", type:"OTHER", title:"KAWAII LAB.・PEAK SPOT 大特典会", venue:"有明アリーナ" },
  { id:"2026-06-13-1", date:"2026-06-13", type:"OTHER", title:"KAWAII LAB.・PEAK SPOT 大特典会", venue:"有明アリーナ" },
  { id:"2026-06-14-1", date:"2026-06-14", type:"LIVE",  title:"iCON DOLL LOUNGE 2026 ～ SUMMER COLLECTION ～ -Day1-", venue:"ラフォーレミュージアム原宿" },
  { id:"2026-06-17-1", date:"2026-06-17", type:"LIVE",  title:"うるトラすフェスタvol.44", venue:"渋谷WWWX" },
  { id:"2026-06-17-2", date:"2026-06-17", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」🩵谷屋杏香出演", venue:"" },
  { id:"2026-06-20-1", date:"2026-06-20", type:"LIVE",  title:"YATSUI FESTIVAL! 2026", venue:"渋谷" },
  { id:"2026-06-21-1", date:"2026-06-21", type:"LIVE",  title:"ちゃやまちアイドルパーク2026", venue:"グラングリーン大阪 ロートハートスクエアうめきた" },
  { id:"2026-06-24-1", date:"2026-06-24", type:"RADIO", title:"ラジオ日本『60TRY部』コーナー「永野シネマセッション！」🩵谷屋杏香出演", venue:"" },
  { id:"2026-06-25-1", date:"2026-06-25", type:"LIVE",  title:"ッスッゴイライブ", venue:"Zepp Shinjuku" },
  { id:"2026-06-27-1", date:"2026-06-27", type:"LIVE",  title:"UP-T presents HERO SONIC 2026", venue:"横浜 ⾚レンガパーク（神奈川）" },
  { id:"2026-06-28-1", date:"2026-06-28", type:"LIVE",  title:"主催ライブ〜NON STOP〜", venue:"GARRET udagawa" },
  { id:"2026-06-30-1", date:"2026-06-30", type:"LIVE",  title:"BEEEEM FES Vol.4", venue:"恵比寿LIQUIDROOM" },

  // ===== 2026-07 =====
  { id:"2026-07-05-1", date:"2026-07-05", type:"LIVE",  title:"超NATSUZOME 2026", venue:"幕張海浜公園Gブロック特設会場" },
  { id:"2026-07-10-1", date:"2026-07-10", type:"LIVE",  title:"sound stock Vol.14", venue:"Spotify O-nest" },
  { id:"2026-07-11-1", date:"2026-07-11", type:"LIVE",  title:"GMO 渋谷エンタメ祭 2026", venue:"代々木公園・野外ステージ" },
  // ↓公式サイト未掲載・Eventernote等の外部情報（出演可否は要確認）
  { id:"2026-07-11-2", date:"2026-07-11", type:"LIVE",  title:"SPARK2026 渋谷納涼祭 Day1", venue:"" },  // 公式未掲載（Eventernoteの出演者一覧のみ。一次情報で未確認、ユーザー判断で追加）
  { id:"2026-07-13-1", date:"2026-07-13", type:"LIVE",  title:"BEEEEM FES Vol.6", venue:"白金高輪SELENE b2" },
  { id:"2026-07-14-1", date:"2026-07-14", type:"LIVE",  title:"MARQUEE祭mini Vol.333", venue:"Spotify O-nest" },
  { id:"2026-07-16-1", date:"2026-07-16", type:"LIVE",  title:"ONE AND ONLY 2nd Anniversary day2", venue:"Spotify O-EAST" },
  { id:"2026-07-19-1", date:"2026-07-19", type:"LIVE",  title:"💛星野ティナ 生誕祭2026💛", venue:"SHIBUYA DIVE" },
  { id:"2026-07-19-2", date:"2026-07-19", type:"LIVE",  title:"🧡一条カオリ 生誕祭2026🧡", venue:"SHIBUYA DIVE" },
  { id:"2026-07-22-1", date:"2026-07-22", type:"LIVE",  title:"UTAGE FES Vol.5", venue:"新宿会場" },
  { id:"2026-07-25-1", date:"2026-07-25", type:"LIVE",  title:"PEAK SPOT JOIN Vol.9", venue:"Zepp Shinjuku" },
  { id:"2026-07-26-1", date:"2026-07-26", type:"LIVE",  title:"六本木アイドルフェスティバル2026", venue:"TOKYO DREAM PARK" },
  { id:"2026-07-31-1", date:"2026-07-31", type:"LIVE",  title:"TOKYO IDOL FESTIVAL2026", venue:"東京" },

  // ===== 2026-08 =====
  { id:"2026-08-02-1", date:"2026-08-02", type:"LIVE",  title:"TOKYO IDOL FESTIVAL2026", venue:"東京", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/12652854239dfe0abeac578d6ba1b7c2.png" },
  { id:"2026-08-03-1", date:"2026-08-03", type:"LIVE",  title:"MARQUEE祭 Vol.179", venue:"duo MUSIC EXCHANGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/bf81e0d024a5497b6f816f62c80b27d5.jpg" },
  { id:"2026-08-08-1", date:"2026-08-08", type:"LIVE",  title:"IDOL SUMMER JUNGLE 2026", venue:"お台場R地区", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/37ad7a6e1f39e15ecf6938c42371584a.jpg" },
  { id:"2026-08-10-1", date:"2026-08-10", type:"LIVE",  title:"NEO KASSEN2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/d7f129310fe3b255e39ccced4734b483.png" },
  { id:"2026-08-16-1", date:"2026-08-16", type:"LIVE",  title:"💙山田せいあ 生誕祭2026", venue:"表参道GROUND", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/6735ce3c3fffffbe92c728600a063f68.png" },
  { id:"2026-08-16-2", date:"2026-08-16", type:"LIVE",  title:"💜橋本萌花 生誕祭2026", venue:"表参道GROUND", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/b7afb027e2cc196bdcce985af34a9003.png" },
  { id:"2026-08-18-1", date:"2026-08-18", type:"LIVE",  title:"ASOBIEXPO 2026", venue:"TOYOTA ARENA TOKYO", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/1ada089f37baa75716b6666544831b35.jpg" },
  { id:"2026-08-22-1", date:"2026-08-22", type:"LIVE",  title:"ふぁぼフェス♡", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/b2370e80d83bbe3245cb01931feb3c49.jpg" },
  { id:"2026-08-23-1", date:"2026-08-23", type:"LIVE",  title:"Fruits Showcase Vol.12", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/fe50e84fefedced8a1b645f43b45e637.png" },
  { id:"2026-08-25-1", date:"2026-08-25", type:"LIVE",  title:"エンドレスサマー2026", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/13957c906f44c63562095f535a33f11c.jpg" },
  { id:"2026-08-27-1", date:"2026-08-27", type:"LIVE",  title:"BEEEEM FES Vol.7", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/5f09fb7621ed0abb1d251c70f1af10b9.jpg" },
  { id:"2026-08-28-1", date:"2026-08-28", type:"LIVE",  title:"HANiKAMi vol,5", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/80779974df0a528b459e5218b45bdfe0.jpeg" },
  { id:"2026-08-30-1", date:"2026-08-30", type:"LIVE",  title:"@JAM EXPO 2026 supported by UP-T", venue:"横浜アリーナ（神奈川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/0dbb97465256bd3aea281e804286784e.jpeg" },

  // ===== 2026-09 =====
  { id:"2026-09-05-1", date:"2026-09-05", type:"LIVE",  title:"MARQUEE祭mini Vol.343", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/c4feb2e15f2efbd7aee67e4a0c4ccc3b.jpg" },
  { id:"2026-09-06-1", date:"2026-09-06", type:"LIVE",  title:"🩵谷屋杏香 生誕祭2026", venue:"SHIBUYA DIVE" },
  { id:"2026-09-06-2", date:"2026-09-06", type:"LIVE",  title:"Toi Toi Toi主催LIVE", venue:"SHIBUYA DIVE" },
  { id:"2026-09-15-1", date:"2026-09-15", type:"LIVE",  title:"ONE AND ONLY Vol.40", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/df4425a1cb2e4fbc085d87e970d0ae41.jpg" },
  { id:"2026-09-19-1", date:"2026-09-19", type:"LIVE",  title:"キャラフルアイドルフェス", venue:"1000CLUB（神奈川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/dda67de360dabfc4c3e87a0de51246d8.JPG" },
  { id:"2026-09-20-1", date:"2026-09-20", type:"LIVE",  title:"AGESTOCK2026 in 横浜アリーナ", venue:"横浜アリーナ（神奈川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/776d92ddf762068abe2a427a7539bc2d.png" },
  { id:"2026-09-21-1", date:"2026-09-21", type:"LIVE",  title:"sound stock Vol.17", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/02c57d6727ee72ccd485d66925e53869.jpg" },
  { id:"2026-09-22-1", date:"2026-09-22", type:"LIVE",  title:"PEAK SPOT JOIN Vol.10", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/e118508d8812fa736fc7d5e1ef654f18.jpg" },
  { id:"2026-09-26-1", date:"2026-09-26", type:"LIVE",  title:"Toi Toi Toi無銭単独公演", venue:"飛行船シアター", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/5c682e199de633fc1fb26873e5f3d5e2.png" },
  { id:"2026-09-27-1", date:"2026-09-27", type:"LIVE",  title:"LIVE & PEACE!", venue:"六本木ハリウッドホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/e8110dfc3064e39d8420a551b7d3fe02.jpeg" },
  { id:"2026-09-28-1", date:"2026-09-28", type:"LIVE",  title:"ONE AND ONLY Vol.42 Pickup Edition", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/f86943b1360217199987c1af9e4a99c4.jpg" },

  // ===== 2026-10 =====
  { id:"2026-10-02-1", date:"2026-10-02", type:"LIVE",  title:"sound stock Vol.18", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/8b8f8a1c86460d4b094f3ca0dba33623.jpg" },
  { id:"2026-10-03-1", date:"2026-10-03", type:"LIVE",  title:"かがやきフェス2026", venue:"金沢会場（石川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/062daeef19fc398af490b0876d6f4b42.jpg" },
  { id:"2026-10-04-1", date:"2026-10-04", type:"LIVE",  title:"かがやきフェス2026", venue:"金沢会場（石川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/8ab1699ac9786c88c9a940b818c671a4.jpg" },
  { id:"2026-10-07-1", date:"2026-10-07", type:"LIVE",  title:"MARQUEE祭 Vol.182", venue:"duo MUSIC EXCHANGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/55d0a548ec05ee0ded07d4d614f4d166.png" },
  { id:"2026-10-09-1", date:"2026-10-09", type:"LIVE",  title:"俺フェス！ Vol.3", venue:"白金高輪SELENE b2", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/1d02395c222d1ea49fe99de31b52c986.png" },
  { id:"2026-10-10-1", date:"2026-10-10", type:"LIVE",  title:"ONE AND ONLY Vol.43", venue:"スタァライト劇場", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/a6ab7fa1fa592122412550d0ec517eb7.jpg" },
  { id:"2026-10-16-1", date:"2026-10-16", type:"LIVE",  title:"うるトラすフェスタSP", venue:"豊洲PIT", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/8db94f637b1a6e5c757e6027b63b627b.png" },
  { id:"2026-10-17-1", date:"2026-10-17", type:"LIVE",  title:"sound stock Vol.19", venue:"LIQUIDROOM", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/00dacf2be3cc432317d552bc7f719aa6.jpeg" },
  { id:"2026-10-20-1", date:"2026-10-20", type:"LIVE",  title:"ONE AND ONLY Vol.45 SP", venue:"LIQUIDROOM", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/ae346410cf86b16609f8b66a85decae7.png" },
  { id:"2026-10-25-1", date:"2026-10-25", type:"LIVE",  title:"TOKYO GIRLS GIRLS Halloween!!", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/6593b5cf625f2e01eee9d763b354b7ce.png" },
  { id:"2026-10-30-1", date:"2026-10-30", type:"LIVE",  title:"IDOL HALLOWEEN JAPAN 2026 Supported by Malymoon DAY1", venue:"埼玉スタジアム2002 野外特設ステージ（埼玉）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/5294bdd18addc932b1a49b36107354bb.png" },
  { id:"2026-10-31-1", date:"2026-10-31", type:"LIVE",  title:"PEAK SPOT JOIN Vol.11", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/4e169ee19e552101d50f0d8c22afe0f0.png" },

  // ===== 2026-11 =====
  { id:"2026-11-01-1", date:"2026-11-01", type:"LIVE",  title:"IDOL HALLOWEEN JAPAN 2026 Supported by Malymoon DAY3", venue:"埼玉スタジアム2002 野外特設ステージ（埼玉）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/fe77273250a384d1c24412b5c03633a4.jpg" },
  { id:"2026-11-01-2", date:"2026-11-01", type:"LIVE",  title:"東洋大学 第62回白山祭 特別企画TOYO IDOL FESTIVAL", venue:"東洋大学白山キャンパス 2号館16階スカイホール" },
  { id:"2026-11-03-1", date:"2026-11-03", type:"LIVE",  title:"sound stock Vol.20", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/f81eea602da6b1bb4ddac6de671f03ac.png" },
  { id:"2026-11-15-1", date:"2026-11-15", type:"LIVE",  title:"Toi Toi Toi 主催単独ライブ", venue:"スタァライト劇場（旧飛行船シアター）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/7bea7b9a57722bc11936f2755ea31f1f.png" },
  { id:"2026-11-16-1", date:"2026-11-16", type:"LIVE",  title:"MARQUEE Fes.-day1-", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/394d55f6a8b5ca32133078067752eb63.jpg" },
  { id:"2026-11-17-2", date:"2026-11-17", type:"LIVE",  title:"sound stock Vol.22", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/a8b0f3ed04c398648d054b49be779dcf.jpg" },
  { id:"2026-11-21-1", date:"2026-11-21", type:"LIVE",  title:"わーすたpresents にゃんぽこらフェス！vol.3", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/795c669c6cfe26bca7a5fb74f015c294.png" },
  { id:"2026-11-22-1", date:"2026-11-22", type:"LIVE",  title:"MAGICAL SPEC presents 超天神祭2026", venue:"福岡 DRUM LOGOS／DRUM Be-1／DRUM SON（福岡）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/5fce2c1f6d729c238fc7207174d88484.png" },
  { id:"2026-11-23-1", date:"2026-11-23", type:"LIVE",  title:"MAGICAL SPEC presents 超天神祭2026", venue:"福岡 DRUM LOGOS／DRUM Be-1／DRUM SON（福岡）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/92296dee1aba84f2c98f570799ec4fa5.png" },
  { id:"2026-11-28-1", date:"2026-11-28", type:"LIVE",  title:"GIFT〜Girls Idol Festival Tokyo〜", venue:"SGC ホール有明", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/d9d78001dfa1317a79307575b618dc92.jpg" },

  // ===== 2026-12 =====
  { id:"2026-12-02-1", date:"2026-12-02", type:"LIVE",  title:"MARQUEE祭 Vol.185", venue:"duo MUSIC EXCHANGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/9e959a6cc88307ea95f623a75dfd3a04.png" },
  { id:"2026-12-05-1", date:"2026-12-05", type:"LIVE",  title:"SPARK 2026 -秋葉原冬祭-", venue:"ベルサール秋葉原 / 秋葉原コンベンションホール 含む他複数会場", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/122917b8a55239754afbf846d6aa9a9a.png" },
  { id:"2026-12-06-1", date:"2026-12-06", type:"LIVE",  title:"UP-T FESTIVAL vol.8", venue:"神田スクエアホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/0a53496fcf1ac8960f381a4e2d46be23.jpg" },
  { id:"2026-12-07-1", date:"2026-12-07", type:"LIVE",  title:"sound stock Vol.23", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/7c5173c2e4574be3d5961dd01e1b0b96.png" },
  { id:"2026-12-08-1", date:"2026-12-08", type:"LIVE",  title:"Massive Music Showcase Vol.2", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/3680bd7ac5317fadbc3a38b179a55088.jpg" },
  { id:"2026-12-16-1", date:"2026-12-16", type:"LIVE",  title:"Toi Toi Toi 東名阪ツアー 2026 大阪公演", venue:"Yogibo META VALLEY（大阪）" },
  { id:"2026-12-17-1", date:"2026-12-17", type:"LIVE",  title:"Toi Toi Toi 東名阪ツアー 2026 名古屋公演", venue:"ell.FITS ALL（愛知）" },
  { id:"2026-12-20-1", date:"2026-12-20", type:"LIVE",  title:"mini TIF vol.123,124「X'mas Special!!」", venue:"GARDEN新木場FACTRORY", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/ea8d0c99bc240d8c027a612a6cc3873f.png" },
  { id:"2026-12-22-1", date:"2026-12-22", type:"LIVE",  title:"ONE AND ONLY Vol.48 Xmas SP", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/06783806a1ec084475c335caba8f6d93.png" },
  { id:"2026-12-26-1", date:"2026-12-26", type:"LIVE",  title:"AFTER X'MAS!! JOIN", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/e6d492c14ee6bbc41e90556b8a7ad039.png" },
  { id:"2026-12-29-1", date:"2026-12-29", type:"LIVE",  title:"Toi Toi Toi 東名阪ツアー 2026 東京公演", venue:"品川インターシティホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/de4f89c9ac484eebee374df82137404a.png" },


  // ===== 2027-01 =====
  { id:"2027-01-09-1", date:"2027-01-09", type:"LIVE",  title:"対バン出演予定", venue:"" },
  { id:"2027-01-09-2", date:"2027-01-09", type:"LIVE",  title:"BEAT THE BEAT", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/71e5426b03fcd2f48d739cffeb205915.png" },
  { id:"2027-01-10-1", date:"2027-01-10", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/b1d8ee12657e66049356e4582c2f9d17.jpeg" },
  { id:"2027-01-14-1", date:"2027-01-14", type:"LIVE",  title:"MARQUEE祭 Vol.188", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/d89c8a935198f6cc1500a83f9bd7b54b.jpg" },
  { id:"2027-01-16-1", date:"2027-01-16", type:"LIVE",  title:"iF Vol.1", venue:"duo MUSIC EXCHANGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/d71ad5b56ec1891af796b7b98f9462f2.png" },  // 公式で「対バン出演予定」から公演名が確定（detail/47984）
  { id:"2027-01-23-1", date:"2027-01-23", type:"LIVE",  title:"sound stock Vol.24", venue:"LIQUIDROOM", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/beabc20e3cace007e7eadaedd2ce2a35.png" },  // 公式で「対バン出演予定」から公演名が確定（detail/47983）
  { id:"2027-01-24-1", date:"2027-01-24", type:"LIVE",  title:"前垣さら生誕祭2027", venue:"表参道GROUND", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/a99a5ff6372aa526a7d414b23cf0254a.jpeg" },
  { id:"2027-01-26-1", date:"2027-01-26", type:"LIVE",  title:"KAWAII PARTY CIRCUIT DX", venue:"渋谷周辺サーキット(全12会場)", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/81384b45e8ffa35f1adc2d8069202fbb.png" },


  // ===== 2027-02 =====
  { id:"2027-02-02-1", date:"2027-02-02", type:"LIVE",  title:"ツインテールフェス2027", venue:"渋谷サーキット", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/e579d41e07364aa79f8587833f8d0928.jpeg" },
  { id:"2027-02-06-1", date:"2027-02-06", type:"LIVE",  title:"萩田こころ生誕祭2027", venue:"表参道GROUND" },


  // ===== 2027-03 =====
  { id:"2027-03-13-1", date:"2027-03-13", type:"LIVE",  title:"IDORISE!! FESTIVAL 2027", venue:"渋谷サーキット", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/15a96d7d690499058ae282a35e496612.jpg" },
  { id:"2027-03-14-1", date:"2027-03-14", type:"LIVE",  title:"IDORISE!! FESTIVAL 2027", venue:"渋谷サーキット", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/deaaa75602f6b7df785dec1c135b9883.jpg" },
  { id:"2027-03-27-1", date:"2027-03-27", type:"LIVE",  title:"BERRY IDOL FESTIVAL 2027 supported by NTTドコモ", venue:"ライトキューブ宇都宮 中ホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1582/da9110115cda633e547c0813b510104c.jpg" }
];
