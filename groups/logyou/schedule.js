/* log you 公式スケジュール（公式サイトより取得）
   出典: https://logyou.asobisystem.com/live_information/schedule/list/ 各公演の詳細ページ
   更新方法: この配列を書き換えるだけ。id は「YYYY-MM-DD-N」（同日内の通し番号）で固定。
   type: LIVE / TV / RADIO / OTHER（特典会・お渡し会などは OTHER）
   image: 公式詳細ページのフライヤー画像URL（任意）。公式CDNへの直リンクで、
     画像ファイルはこのリポジトリに置かない。URLが差し替わって404になったら
     アプリ側の onerror で非表示になり、次回の自動更新で拾い直される。
   ※参加率の計算は type:"LIVE" のみが対象。会場は公式詳細ページの記載に基づく。
   ※公式は過去分を落とすため、行末に「公式未掲載（要確認）」がある項目は
     Eventernote（非公式のイベントDB）由来。出演可否は一次情報で未確認。
*/
window.LOGYOU_SCHEDULE_UPDATED = "2026-12-31";
window.LOGYOU_SCHEDULE = [
  // ===== 2025-11（デビュー） =====
  { id:"2025-11-15-1", date:"2025-11-15", type:"LIVE",  title:"PEAK SPOT JOIN Vol.1（デビュー公演）", venue:"恵比寿LIQUIDROOM" },
  { id:"2025-11-15-2", date:"2025-11-15", type:"LIVE",  title:"sound stock Vol.5", venue:"恵比寿LIQUIDROOM" },  // 公式未掲載（本人確認済み）

  { id:"2025-11-18-1", date:"2025-11-18", type:"LIVE",   title:"MARQUEE Fes. Day2", venue:"Spotify O-EAST" },  // 公式未掲載（要確認）
  { id:"2025-11-24-1", date:"2025-11-24", type:"LIVE",   title:"マスカレイド・アイドル vol.14", venue:"神田スクエアホール" },  // 公式未掲載（要確認）
  { id:"2025-11-25-1", date:"2025-11-25", type:"LIVE",   title:"iCON DOLL LOUNGE 2025 ～ WINTER COLLECTION ～", venue:"Spotify O-WEST" },  // 公式未掲載（要確認）
  { id:"2025-11-27-1", date:"2025-11-27", type:"LIVE",   title:"MARQUEE祭 Vol.165", venue:"Spotify O-WEST" },  // 公式未掲載（要確認）
  { id:"2025-11-29-1", date:"2025-11-29", type:"LIVE",   title:"SPA!FES 2025", venue:"東京都内各所（サーキット）" },  // 公式未掲載（要確認）

  // ===== 2025-12 =====
  { id:"2025-12-09-1", date:"2025-12-09", type:"LIVE",  title:"MARQUEE祭 Vol.166", venue:"Spotify O-EAST" },
  { id:"2025-12-10-1", date:"2025-12-10", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"品川ステラボール" },
  { id:"2025-12-12-1", date:"2025-12-12", type:"RADIO", title:"ybsラジオ『髭男爵 山田ルイ53世のキックス』", venue:"" },
  { id:"2025-12-13-1", date:"2025-12-13", type:"TV",    title:"1DAY PASS めざせ満点サポーター（さとふる編）", venue:"" },
  { id:"2025-12-15-1", date:"2025-12-15", type:"LIVE",  title:"うるトラすフェスタ vol.40", venue:"SHIBUYA CLUB QUATTRO" },
  { id:"2025-12-17-1", date:"2025-12-17", type:"LIVE",  title:"HYPE IDOL！年末大感謝無銭Special", venue:"有楽町ヒューリックホール" },
  { id:"2025-12-18-1", date:"2025-12-18", type:"LIVE",  title:"ふぉにコレ!vol.2 X'mas Special", venue:"豊洲PIT" },
  { id:"2025-12-21-1", date:"2025-12-21", type:"LIVE",  title:"PEAK SPOT JOIN Vol.2 -Xmas SP-", venue:"白金高輪SELENE b2" },
  { id:"2025-12-21-2", date:"2025-12-21", type:"LIVE",  title:"ONE AND ONLY Vol.28", venue:"白金高輪SELENE b2" },
  { id:"2025-12-24-1", date:"2025-12-24", type:"LIVE",  title:"Appare!クリスマス2025", venue:"品川インターシティホール" },
  { id:"2025-12-26-1", date:"2025-12-26", type:"OTHER", title:"2ショットチャット会", venue:"オンライン" },
  { id:"2025-12-28-1", date:"2025-12-28", type:"LIVE",  title:"LEADING PREMIUM 年末感謝祭'25", venue:"duo MUSIC EXCHANGE（渋谷）" },
  { id:"2025-12-29-1", date:"2025-12-29", type:"TV",    title:"1DAY PASS めざせ満点サポーター", venue:"" },


  // ===== 2026-01 =====
  { id:"2026-01-05-1", date:"2026-01-05", type:"LIVE",  title:"PEAK SPOT JOIN Vol.3", venue:"Spotify O-WEST" },
  { id:"2026-01-07-1", date:"2026-01-07", type:"LIVE",  title:"フクフェス番外編", venue:"Spotify O-WEST" },
  { id:"2026-01-11-1", date:"2026-01-11", type:"LIVE",  title:"sound stock Vol.6", venue:"Spotify O-Crest" },
  { id:"2026-01-12-1", date:"2026-01-12", type:"OTHER", title:"VDC Magazine 037 お渡し会&サイン会", venue:"タワーレコード錦糸町パルコ店" },
  { id:"2026-01-15-1", date:"2026-01-15", type:"LIVE",  title:"MARQUEE祭 vol.168", venue:"Spotify O-WEST" },
  { id:"2026-01-17-1", date:"2026-01-17", type:"OTHER", title:"振袖2ショットチャット会", venue:"オンライン" },
  { id:"2026-01-17-2", date:"2026-01-17", type:"OTHER", title:"振袖オンライン特典会", venue:"オンライン" },
  { id:"2026-01-18-1", date:"2026-01-18", type:"LIVE",  title:"ッスッゴイライブ", venue:"品川インターシティホール" },
  { id:"2026-01-20-1", date:"2026-01-20", type:"LIVE",  title:"HANIKAMI Vol.1", venue:"Spotify O-EAST" },
  { id:"2026-01-20-2", date:"2026-01-20", type:"LIVE",  title:"PEAK SPOT JOIN vol.4", venue:"am HALL（大阪）" },
  { id:"2026-01-22-1", date:"2026-01-22", type:"LIVE",  title:"ONE AND ONLY Vol.29 SP", venue:"豊洲PIT" },
  { id:"2026-01-24-1", date:"2026-01-24", type:"LIVE",  title:"miniちかっぱ祭ver.26.0 in NAGOYA", venue:"ZephyrHall（名古屋）" },
  { id:"2026-01-25-1", date:"2026-01-25", type:"LIVE",  title:"EVOLUTION POP！ Vol.81", venue:"Spotify O-WEST" },
  { id:"2026-01-25-2", date:"2026-01-25", type:"LIVE",   title:"miniちかっぱ祭ver.26.0 in NAGOYA【DAY2】", venue:"ZephyrHall（名古屋）" },  // 公式未掲載（要確認）
  { id:"2026-01-27-1", date:"2026-01-27", type:"LIVE",  title:"UTAGE FES Vol.4", venue:"Zepp Shinjuku" },


  // ===== 2026-02 =====
  { id:"2026-02-01-1", date:"2026-02-01", type:"LIVE",  title:"sound stock Vol.7 × iCON DOLL LOUNGE 2026", venue:"豊洲PIT" },
  { id:"2026-02-02-1", date:"2026-02-02", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"Spotify O-EAST" },
  { id:"2026-02-03-1", date:"2026-02-03", type:"LIVE",  title:"EVOLUTION POP! Vol.81", venue:"Spotify O-WEST" },
  { id:"2026-02-11-1", date:"2026-02-11", type:"LIVE",  title:"小浜菜摘生誕祭2026〜なちゃんにろぐいん！", venue:"表参道GROUND" },
  { id:"2026-02-12-1", date:"2026-02-12", type:"LIVE",  title:"MARQUEE祭 vol.169", venue:"Spotify O-WEST" },
  { id:"2026-02-14-1", date:"2026-02-14", type:"LIVE",   title:"PEAK SPOT JOIN Vol.4 -東名阪 PEAK SPOT TOUR- 大阪公演", venue:"梅田am HALL（大阪）" },  // 公式未掲載（要確認）
  { id:"2026-02-18-1", date:"2026-02-18", type:"RADIO", title:"YBSラジオ『うるさごぜん』", venue:"" },
  { id:"2026-02-22-1", date:"2026-02-22", type:"LIVE",  title:"Merry Made vol.2 Happy Valentine!!", venue:"EBiSU 303" },
  { id:"2026-02-24-1", date:"2026-02-24", type:"LIVE",   title:"DRIVE to 2nd YEAR ANNIVERSARY LIVE「もしもの世界 Vol.6」", venue:"ヒューリックホール東京" },  // 公式未掲載（要確認）
  { id:"2026-02-25-1", date:"2026-02-25", type:"LIVE",  title:"HANIKAMI Vol.2", venue:"豊洲PIT" },


  // ===== 2026-03 =====
  { id:"2026-03-01-1", date:"2026-03-01", type:"LIVE",   title:"PEAK SPOT JOIN Vol.5 -東名阪 PEAK SPOT TOUR- 名古屋公演", venue:"名古屋 LEGEND HALL" },  // 公式未掲載（要確認）
  { id:"2026-03-03-1", date:"2026-03-03", type:"LIVE",  title:"ッスッゴイライブ -ひなまつりSP-", venue:"Zepp Shinjuku" },
  { id:"2026-03-05-1", date:"2026-03-05", type:"LIVE",  title:"MARQUEE祭 vol.171", venue:"Spotify O-EAST" },
  { id:"2026-03-06-1", date:"2026-03-06", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026 前夜祭", venue:"Spotify O-EAST" },
  { id:"2026-03-07-1", date:"2026-03-07", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026", venue:"Spotify O-WEST" },
  { id:"2026-03-08-1", date:"2026-03-08", type:"LIVE",  title:"IDORISE!! FESTIVAL 2026", venue:"WOMB" },
  { id:"2026-03-13-1", date:"2026-03-13", type:"OTHER", title:"POP UP SHOP BY iCON DOLL LOUNGE 2026 〜SPRING COLLECTION〜", venue:"ラフォーレ原宿 MAKE THE STAGE" },
  { id:"2026-03-13-2", date:"2026-03-13", type:"OTHER", title:"sound stock × iCON DOLL LOUNGE 2026", venue:"ラフォーレ原宿 MAKE THE STAGE" },
  { id:"2026-03-14-1", date:"2026-03-14", type:"LIVE",  title:"ONE AND ONLY Vol.31", venue:"飛行船シアター" },
  { id:"2026-03-15-1", date:"2026-03-15", type:"OTHER", title:"IDOL RUNWAY COLLECTION 2026", venue:"国立代々木競技場第一体育館" },
  { id:"2026-03-16-1", date:"2026-03-16", type:"LIVE",   title:"sound stock Vol.8 × iCON DOLL LOUNGE 2026", venue:"Spotify O-EAST" },  // 公式未掲載（要確認）
  { id:"2026-03-21-1", date:"2026-03-21", type:"LIVE",  title:"BEEEEM FES Vol.2", venue:"BLAZE GOTANDA" },
  { id:"2026-03-22-1", date:"2026-03-22", type:"LIVE",  title:"PEAK SPOT JOIN Vol.6 -東名阪 PEAK SPOT TOUR- 東京公演", venue:"池袋harevutai" },
  { id:"2026-03-22-2", date:"2026-03-22", type:"LIVE",  title:"PEAK SPOT JOIN Vol.7 -東京公演-", venue:"池袋harevutai" },  // 公式未掲載（本人確認済み）
  { id:"2026-03-26-1", date:"2026-03-26", type:"LIVE",  title:"MARQUEE祭 Vol.172", venue:"Spotify O-WEST" },
  { id:"2026-03-29-1", date:"2026-03-29", type:"LIVE",  title:"sound stock Vol.9", venue:"BLAZE GOTANDA" },
  { id:"2026-03-31-1", date:"2026-03-31", type:"LIVE",  title:"LadySteady Premium 1周年SP", venue:"EX THEATER ROPPONGI" },


  // ===== 2026-04 =====
  { id:"2026-04-01-1", date:"2026-04-01", type:"LIVE",  title:"超iLiVE! supported by refrear", venue:"国立代々木競技場第一体育館" },
  { id:"2026-04-04-1", date:"2026-04-04", type:"LIVE",  title:"ONE AND ONLY Vol.32 NAGOYA SP", venue:"DIAMOND HALL（名古屋）" },
  { id:"2026-04-05-1", date:"2026-04-05", type:"LIVE",  title:"ろぐゆーにろぐいん！〜でっかい奇跡巻き起こそ！〜", venue:"飛行船シアター" },
  { id:"2026-04-09-1", date:"2026-04-09", type:"LIVE",  title:"HANiKAMi Vol.3", venue:"豊洲PIT" },
  { id:"2026-04-12-1", date:"2026-04-12", type:"TV",     title:"ABEMA 最強バズりソング歌謡祭【30時間限界突破フェス】", venue:"ぴあアリーナMM" },  // 公式未掲載（要確認）
  { id:"2026-04-13-1", date:"2026-04-13", type:"LIVE",  title:"sound stock Vol.10", venue:"LIQUIDROOM" },
  { id:"2026-04-19-1", date:"2026-04-19", type:"LIVE",  title:"PEAK SPOT JOIN EXTRA", venue:"SHIBUYA PLEASURE PLEASURE" },
  { id:"2026-04-23-1", date:"2026-04-23", type:"OTHER",  title:"log you ×『BEEEEM』vol.2 発売記念 特典会", venue:"書泉ブックタワー" },  // 公式未掲載（要確認）
  { id:"2026-04-25-1", date:"2026-04-25", type:"LIVE",   title:"ONE AND ONLY Vol.33", venue:"白金高輪SELENE b2" },  // 公式未掲載（要確認）
  { id:"2026-04-26-1", date:"2026-04-26", type:"LIVE",  title:"福本れみ生誕祭2026〜Welcome to Remiland〜", venue:"表参道GROUND" },
  { id:"2026-04-27-1", date:"2026-04-27", type:"LIVE",  title:"MARQUEE祭 vol.174", venue:"duo MUSIC EXCHANGE" },
  { id:"2026-04-28-1", date:"2026-04-28", type:"LIVE",   title:"fav me 川岸瑠那 生誕祭2026", venue:"Spotify O-WEST" },  // 公式未掲載（要確認）
  { id:"2026-04-30-1", date:"2026-04-30", type:"LIVE",  title:"JAPAN IDOL SUPER LIVE 2026", venue:"Zepp Shinjuku" },


  // ===== 2026-05 =====
  { id:"2026-05-02-1", date:"2026-05-02", type:"LIVE",   title:"IDOL SUMMER JUNGLE GOLDEN", venue:"お台場・青海特設会場" },  // 公式未掲載（要確認）
  { id:"2026-05-03-1", date:"2026-05-03", type:"LIVE",  title:"PEAK SPOT JOIN Vol.8", venue:"恵比寿LIQUIDROOM" },
  { id:"2026-05-03-2", date:"2026-05-03", type:"LIVE",  title:"sound stock Vol.11", venue:"恵比寿LIQUIDROOM" },  // 公式未掲載（本人確認済み）
  { id:"2026-05-05-1", date:"2026-05-05", type:"LIVE",  title:"歌舞伎町UP GATE↑↑2026", venue:"新宿サーキット" },
  { id:"2026-05-10-1", date:"2026-05-10", type:"LIVE",  title:"MAWA LOOP OSAKA 2026", venue:"心斎橋エリア8会場（大阪）" },
  { id:"2026-05-13-1", date:"2026-05-13", type:"LIVE",   title:"ONE AND ONLY Vol.34", venue:"Veats Shibuya" },  // 公式未掲載（要確認）
  { id:"2026-05-16-1", date:"2026-05-16", type:"LIVE",  title:"TIF ASIA TOUR 2026 in TOKYO", venue:"白金高輪SELENE b2" },
  { id:"2026-05-17-1", date:"2026-05-17", type:"LIVE",  title:"マリアージュ vol.1 ＜Lunch Time＞", venue:"Spotify O-WEST" },
  { id:"2026-05-20-1", date:"2026-05-20", type:"LIVE",  title:"MARQUEE Fes day2", venue:"Spotify O-EAST" },
  { id:"2026-05-23-1", date:"2026-05-23", type:"LIVE",  title:"Merry Made Vol.3", venue:"Zepp Shinjuku" },
  { id:"2026-05-28-1", date:"2026-05-28", type:"LIVE",  title:"MARQUEE祭 vol.175", venue:"Spotify O-WEST" },


  // ===== 2026-06 =====
  { id:"2026-06-01-1", date:"2026-06-01", type:"LIVE",  title:"sound stock Vol.12", venue:"Spotify O-EAST" },
  { id:"2026-06-04-1", date:"2026-06-04", type:"LIVE",  title:"THE ORCHESTRA TOKYO主催公演『楠ろあ生誕祭2026』", venue:"渋谷Spotify O-WEST" },
  { id:"2026-06-10-1", date:"2026-06-10", type:"LIVE",  title:"log you 1stワンマンライブ〜call you log〜", venue:"Spotify O-EAST" },
  { id:"2026-06-11-1", date:"2026-06-11", type:"RADIO", title:"FM NACK5『FAV FOUR』", venue:"" },
  { id:"2026-06-14-1", date:"2026-06-14", type:"OTHER", title:"KAWAII LAB.&PEAK SPOT 大特典会", venue:"有明アリーナ" },
  { id:"2026-06-15-1", date:"2026-06-15", type:"LIVE",   title:"iCON DOLL LOUNGE 2026 ～ SUMMER COLLECTION ～ -Day2-", venue:"Spotify O-EAST" },  // 公式未掲載（要確認）
  { id:"2026-06-18-1", date:"2026-06-18", type:"LIVE",  title:"MARQUEE祭 vol.176", venue:"Spotify O-WEST" },
  { id:"2026-06-20-1", date:"2026-06-20", type:"LIVE",   title:"YATSUI FESTIVAL! 2026 DAY1", venue:"東京都内各所（サーキット）" },  // 公式未掲載（要確認）
  { id:"2026-06-21-1", date:"2026-06-21", type:"LIVE",  title:"ちゃやまちアイドルパーク2026", venue:"グラングリーン大阪 うめきた（大阪）" },
  { id:"2026-06-21-2", date:"2026-06-21", type:"RADIO", title:"PEAK SPOT RADIO in ちゃいぱ", venue:"" },
  { id:"2026-06-26-1", date:"2026-06-26", type:"LIVE",   title:"sound stock Vol.13", venue:"Veats Shibuya" },  // 公式未掲載（要確認）
  { id:"2026-06-27-1", date:"2026-06-27", type:"LIVE",  title:"UP-T presents HERO SONIC 2026", venue:"赤レンガパーク（横浜）" },
  { id:"2026-06-27-2", date:"2026-06-27", type:"TV",    title:"まるどりっ！UP", venue:"" },

  { id:"2026-06-30-1", date:"2026-06-30", type:"LIVE",   title:"BEEEEM FES Vol.4", venue:"恵比寿LIQUIDROOM" },  // 公式未掲載（要確認）

  // ===== 2026-07 =====
  { id:"2026-07-05-1", date:"2026-07-05", type:"LIVE",   title:"超NATSUZOME 2026【DAY 2】", venue:"幕張海浜公園" },  // 公式未掲載（要確認）
  { id:"2026-07-09-1", date:"2026-07-09", type:"LIVE",  title:"MARQUEE祭 Vol.178", venue:"Spotify O-WEST" },
  { id:"2026-07-11-1", date:"2026-07-11", type:"LIVE",  title:"SPARK 2026 渋谷納涼祭", venue:"渋谷ベルサールガーデン" },
  { id:"2026-07-11-2", date:"2026-07-11", type:"LIVE",  title:"GMO 渋谷エンタメ祭2026 JAMEエンタメステージ", venue:"代々木公園 野外ステージ" },
  { id:"2026-07-12-1", date:"2026-07-12", type:"TV",    title:"カバン持ちさせてください★アイドル【log you】のお手伝い！", venue:"" },
  { id:"2026-07-12-2", date:"2026-07-12", type:"RADIO", title:"原口あきまさとlog youのそれ！頂きっ", venue:"" },
  { id:"2026-07-14-1", date:"2026-07-14", type:"LIVE",  title:"うるトラすフェスタ vol.45", venue:"渋谷CLUB QUATTRO" },
  { id:"2026-07-15-1", date:"2026-07-15", type:"LIVE",  title:"ONE AND ONLY 2nd Anniversary day1", venue:"Spotify O-EAST" },
  { id:"2026-07-18-1", date:"2026-07-18", type:"LIVE",  title:"ッスッゴイライブ", venue:"新宿 KABUKICHO TOWER STAGE" },
  { id:"2026-07-19-1", date:"2026-07-19", type:"LIVE",  title:"OMUTA BIG FESTIVAL 2026", venue:"イオンモール大牟田 野外特設ステージ（福岡）" },
  { id:"2026-07-19-2", date:"2026-07-19", type:"RADIO", title:"原口あきまさとlog youのそれ！頂きっ", venue:"" },
  { id:"2026-07-20-1", date:"2026-07-20", type:"LIVE",  title:"Fuku Kawa Gig", venue:"DRUM Be-1（福岡）" },
  { id:"2026-07-20-2", date:"2026-07-20", type:"OTHER", title:"推しサマDAYS 配信スタート", venue:"" },
  { id:"2026-07-22-1", date:"2026-07-22", type:"LIVE",  title:"UTAGE FES Vol.5", venue:"品川インターシティホール" },
  { id:"2026-07-25-1", date:"2026-07-25", type:"LIVE",  title:"PEAK SPOT JOIN Vol.9 -summer special-", venue:"Zepp Shinjuku" },
  { id:"2026-07-26-1", date:"2026-07-26", type:"LIVE",  title:"六本木アイドルフェスティバル2026", venue:"TFTホール" },
  { id:"2026-07-26-2", date:"2026-07-26", type:"RADIO", title:"原口あきまさとlog youのそれ！頂きっ", venue:"" },
  { id:"2026-07-29-1", date:"2026-07-29", type:"LIVE",  title:"もしもの世界 -夏-", venue:"有楽町ヒューリックホール" },
  { id:"2026-07-31-1", date:"2026-07-31", type:"LIVE",  title:"TOKYO IDOL FESTIVAL 2026 (Day1)", venue:"お台場" },


  // ===== 2026-08 =====
  { id:"2026-08-02-1", date:"2026-08-02", type:"LIVE",  title:"TOKYO IDOL FESTIVAL 2026 (Day3)", venue:"お台場", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/c5d98d905cba1088df7756ffab758467.jpeg" },
  { id:"2026-08-02-2", date:"2026-08-02", type:"RADIO", title:"原口あきまさとlog youのそれ！頂きっ", venue:"" },
  { id:"2026-08-08-1", date:"2026-08-08", type:"LIVE",  title:"IDOL SUMMER JUNGLE 2026", venue:"お台場R地区", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/5e0f6347031b2a7bf18f82271feb69ed.jpeg" },
  { id:"2026-08-08-2", date:"2026-08-08", type:"OTHER", title:"#8 fav meの今日もふぁぼっちゃう？", venue:"", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/information/1955/98e35e3d135649758ea3da0ce48c4eb2.png" },
  { id:"2026-08-09-1", date:"2026-08-09", type:"LIVE",  title:"月代来実生誕祭2026〜月代学園〜", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/31b1627e34e2605a7d9dfeda4a59c42f.jpeg" },
  { id:"2026-08-09-2", date:"2026-08-09", type:"OTHER", title:"💙月代来実 BIRTHDAY💙", venue:"" },
  { id:"2026-08-10-1", date:"2026-08-10", type:"LIVE",  title:"NEO KASSEN 2026", venue:"Spotify O-EAST（他全12会場）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/7cf55f12609fcab003f3b5fecfe2adfc.jpeg" },
  { id:"2026-08-11-1", date:"2026-08-11", type:"LIVE",  title:"STARNOTE★デビュー祭", venue:"神田明神ホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/60f2efa395b19036c59bd2cc758a2fac.jpeg" },
  { id:"2026-08-15-1", date:"2026-08-15", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/ee1667abb5b5ee1b77063191c792f451.jpeg" },
  { id:"2026-08-16-1", date:"2026-08-16", type:"LIVE",  title:"超宴祭！", venue:"Spotify O-WEST／duo／WOMB／SHIBUYA RING", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/349db525185a5a308a32a87fe585c63a.JPG" },
  { id:"2026-08-18-1", date:"2026-08-18", type:"LIVE",  title:"ASOBIEXPO 2026", venue:"TOYOTA ARENA TOKYO", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/9fa80430714f0cce6b2bcdda79119c78.jpeg" },
  { id:"2026-08-19-1", date:"2026-08-19", type:"LIVE",  title:"ONE AND ONLY vol.39 SP", venue:"LIQUIDROOM", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/3259a80901773cf39ee77ecfbb2d5967.jpeg" },
  { id:"2026-08-21-1", date:"2026-08-21", type:"LIVE",  title:"俺フェス！ Vol.2", venue:"白金高輪SELENE b2", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a1e898f36fa4136f1b52f28308f27ff4.jpeg" },
  { id:"2026-08-22-1", date:"2026-08-22", type:"LIVE",  title:"ふぁぼフェス♡", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/cb9f0960bbc00eae22fe0f31650b1ecb.jpeg" },
  { id:"2026-08-23-1", date:"2026-08-23", type:"LIVE",  title:"Fruits Showcase Vol.12", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/4254708b3b179935aa150d39a37271e6.jpeg" },
  { id:"2026-08-25-1", date:"2026-08-25", type:"LIVE",  title:"エンドレスサマー2026", venue:"Spotify O-EAST／O-WEST（他8会場）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/c5300ae4d18179f5eef35c6d3f357c31.jpeg" },
  { id:"2026-08-28-1", date:"2026-08-28", type:"LIVE",  title:"HANiKAMi vol.5", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/114f83842c1ff7ea85d3962e9051eb74.jpeg" },
  { id:"2026-08-30-1", date:"2026-08-30", type:"LIVE",  title:"@JAM EXPO 2026 supported by UP-T Day2", venue:"横浜アリーナ", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/ede6f18665b6e2e0520318b9d4258d60.jpeg" },


  // ===== 2026-09 =====
  { id:"2026-09-01-1", date:"2026-09-01", type:"LIVE",  title:"ONE AND ONLY Vol.41 Pickup Edition", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/0c6501ad2880abacc189a6483a9cb106.jpeg" },
  { id:"2026-09-05-1", date:"2026-09-05", type:"LIVE",  title:"ナナフェス2026 supported by「SUNTORY オールフリー」", venue:"なんばHatch（大阪）" },
  { id:"2026-09-07-1", date:"2026-09-07", type:"LIVE",  title:"LadySteady supported by BUZZチケ", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/eb7cbe79ce9118970ff18cb053ce3733.jpg" },
  { id:"2026-09-09-1", date:"2026-09-09", type:"LIVE",  title:"赤レンガスプラッシュ祭-Day2-", venue:"横浜赤レンガ倉庫イベント広場B（横浜）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/2d019c989bcf84affd988cd85eaa80c7.jpeg" },
  { id:"2026-09-10-1", date:"2026-09-10", type:"LIVE",  title:"BEEEEM FES Vol.8 Supported by michellMacaron", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/4d602a20b977b83a601e3059eaf1cfd4.jpeg" },
  { id:"2026-09-12-1", date:"2026-09-12", type:"OTHER", title:"POP UP SHOP BY iCON DOLL LOUNGE 2026 ～ AUTUMN COLLECTION ～ 来店イベント", venue:"ラフォーレ原宿5F MAKE THE STAGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a6647bb2ed86e4f8895a9895771f0209.jpeg" },
  { id:"2026-09-15-1", date:"2026-09-15", type:"LIVE",  title:"ONE AND ONLY Vol.40", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/6f4ea6b068d9bb9ec91700683c3ae3fa.jpeg" },
  { id:"2026-09-16-1", date:"2026-09-16", type:"LIVE",  title:"MARQUEE Fes day2", venue:"渋谷O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/00d917a89fbc79ac8a9a8bf74f0f931d.jpeg" },
  { id:"2026-09-19-1", date:"2026-09-19", type:"LIVE",  title:"sound stock Vol.16", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/dfe9f77b13700253175c44a4ca96547e.jpeg" },
  { id:"2026-09-19-2", date:"2026-09-19", type:"LIVE",  title:"log you単独公演『ろぐゆーふぉーゆー 〜 幸せは無限大 〜』", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a774cc27fa2730010a01fd6a97916b5b.jpg" },
  { id:"2026-09-20-1", date:"2026-09-20", type:"LIVE",  title:"IDOL RUNWAY COLLECTION 2026 A/W", venue:"横浜アリーナ", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/3c8829f5e1cff8e401aa8b0d108ec3a2.jpeg" },
  { id:"2026-09-22-1", date:"2026-09-22", type:"LIVE",  title:"PEAK SPOT JOIN Vol.10", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a451b6c4720475aef86f3472bc5f3628.jpeg" },
  { id:"2026-09-26-1", date:"2026-09-26", type:"LIVE",  title:"LadyPOP", venue:"Spotify O-NEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/9363d2e69c4565e47237babbb15a8c36.jpeg" },
  { id:"2026-09-26-2", date:"2026-09-26", type:"TV",    title:"わっきゃいのゴールデンかまし魂- CHARITY TELEVISION-", venue:"", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/information/1955/6f6b9ea890ca70a02b8a7c6cdaeb0bc1.jpeg" },
  { id:"2026-09-28-1", date:"2026-09-28", type:"LIVE",  title:"iCON DOLL LOUNGE 2026 ～ AUTUMN COLLECTION ～", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/583e1dc605ee946e1b02451831b8c258.jpeg" },


  // ===== 2026-10 =====
  { id:"2026-10-03-1", date:"2026-10-03", type:"LIVE",  title:"かがやきフェス2026", venue:"Eight Hall他 金沢市内7会場（石川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/8054c5875045a8d220489606e9e1428f.jpeg" },
  { id:"2026-10-04-1", date:"2026-10-04", type:"LIVE",  title:"かがやきフェス2026", venue:"Eight Hall他 金沢市内7会場（石川）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/1ee044fceff64d04e60b86556e6dd0e7.jpeg" },
  { id:"2026-10-05-1", date:"2026-10-05", type:"LIVE",  title:"松本玲奈 生誕祭2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/97c9f25c561a582c5fb2e2a45af728f4.jpeg" },
  { id:"2026-10-05-2", date:"2026-10-05", type:"OTHER", title:"💜松本玲奈 BIRTHDAY💜", venue:"" },
  { id:"2026-10-07-1", date:"2026-10-07", type:"LIVE",  title:"超 明星現象 2026", venue:"渋谷14会場（Shibuya LOVEZ／Spotify O-EAST ほか）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/dfc514b995f9bbfc54d0c8b4d2592196.jpg" },
  { id:"2026-10-10-1", date:"2026-10-10", type:"LIVE",  title:"@JAM the Field vol.30＜1部＞", venue:"GARDEN 新木場 FACTORY", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/9e4724601d895fc23a70b40d165a9954.jpg" },
  { id:"2026-10-10-2", date:"2026-10-11", type:"LIVE",  title:"LadySteady×WEGO", venue:"イオンレイクタウン店（KAZE内）（埼玉）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/e891df4ddac7336d68e0c7cdc4cc17af.png" },  // 公式一覧は10/10表記だが詳細本文・本人確認で10/11。記録保護のためidは据え置き
  { id:"2026-10-12-1", date:"2026-10-12", type:"LIVE",  title:"ぐんまちゃんアイドルフェスティバル 2026", venue:"群馬県庁県民広場・群馬会館ほか（群馬）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/f78b097a8e31c5b22d1ebc72e82ebbf0.png" },
  { id:"2026-10-16-1", date:"2026-10-16", type:"LIVE",  title:"うるトラすフェスタSP", venue:"豊洲PIT", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/b26010f7ca99ec338603d8434f010e77.png" },
  { id:"2026-10-18-1", date:"2026-10-18", type:"LIVE",  title:"きゅあかわ！えぼりゅーしょん！！inアニメイトシアター", venue:"アニメイトシアター", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/81388c3bcc218bb5c727c8d70768ef64.jpg" },
  { id:"2026-10-21-1", date:"2026-10-21", type:"LIVE",  title:"MAGICAL SPEC「Weekday session 〜超天神祭2026SP〜」", venue:"Spotify O-nest", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/7ddc37720e2399c38d15b2b89f9d0ec9.jpg" },
  { id:"2026-10-22-1", date:"2026-10-22", type:"OTHER", title:"アイふた vol.79", venue:"", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/information/1955/743ef0eb66c053cef791fac430c9a5ac.jpeg" },
  { id:"2026-10-24-1", date:"2026-10-24", type:"LIVE",  title:"井出叶 生誕祭2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/5ab29ca18a07a3b8e5494eaf62147e72.jpg" },
  { id:"2026-10-24-2", date:"2026-10-24", type:"LIVE",  title:"山下うみ 生誕祭2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/7be78d807fdb5ab3666e29aa485712c3.jpg" },
  { id:"2026-10-25-1", date:"2026-10-25", type:"LIVE",  title:"TOKYO GIRLS GIRLS Halloween!!", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/fbacc8f73e71bb0e0171f78267428cac.png" },
  { id:"2026-10-30-1", date:"2026-10-30", type:"LIVE",  title:"IDOL HALLOWEEN JAPAN 2026 Supported by Malymoon DAY1", venue:"埼玉スタジアム2002 野外特設ステージ（埼玉）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/f87f3a544610dde2ea38620e1bf1b76b.jpg" },
  { id:"2026-10-31-1", date:"2026-10-31", type:"LIVE",  title:"PEAK SPOT JOIN Vol.11", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/024c5a88c0a15f27ff93dc16d067bf71.jpeg" },


  // ===== 2026-11 =====
  { id:"2026-11-01-1", date:"2026-11-01", type:"LIVE",  title:"千葉開府900年記念 千葉日報アイドルフェス", venue:"千葉県文化会館 大ホール（千葉）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/5ed1ad6d7b677ea8b33b24bf531d0eee.jpeg" },
  { id:"2026-11-02-1", date:"2026-11-02", type:"OTHER", title:"💚井出叶 BIRTHDAY💚", venue:"" },
  { id:"2026-11-05-1", date:"2026-11-05", type:"OTHER", title:"🧡山下うみ BIRTHDAY🧡", venue:"" },
  { id:"2026-11-11-1", date:"2026-11-11", type:"LIVE",  title:"【🧡山下うみゲスト出演】楠ろあデビュー10周年記念公演 『TRACE -10 Years of Gratitude-』", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/c71cd5ec4118db9d895fb6f388cbe727.jpg" },
  { id:"2026-11-17-1", date:"2026-11-17", type:"LIVE",  title:"MARQUEE Fes.-day2-", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/33f22bd1ce019df905cc5baa7b70c497.jpg" },
  { id:"2026-11-19-1", date:"2026-11-19", type:"OTHER", title:"🩵竹内月音 BIRTHDAY🩵", venue:"" },
  { id:"2026-11-20-1", date:"2026-11-20", type:"LIVE",  title:"log you 1st ANNIVERSARY LIVE 〜 Beyond the log 〜", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/672769f0eebc35ee0a0221948dcfe285.jpg" },
  { id:"2026-11-20-2", date:"2026-11-20", type:"OTHER", title:"❤️久保怜音 BIRTHDAY❤️", venue:"" },
  { id:"2026-11-21-1", date:"2026-11-21", type:"LIVE",  title:"にゃんぽこらフェス", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/8fcca77d3b23f6d70a247021f38a19c7.jpeg" },
  { id:"2026-11-22-1", date:"2026-11-22", type:"LIVE",  title:"MAGICAL SPEC presents 超天神祭2026", venue:"福岡 DRUM LOGOS／DRUM Be-1／DRUM SON（福岡）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a8e3c4888029333d0fd3005da1120ce4.jpg" },
  { id:"2026-11-23-1", date:"2026-11-23", type:"LIVE",  title:"MAGICAL SPEC presents 超天神祭2026", venue:"福岡 DRUM LOGOS／DRUM Be-1／DRUM SON（福岡）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/d33a0c902e9c9e5864b5cf647d9a570d.jpg" },
  { id:"2026-11-26-1", date:"2026-11-26", type:"LIVE",  title:"MARQUEE祭 Vol.184", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/bc10e043f9d854e02fa4f4b15f6c98b9.jpg" },
  { id:"2026-11-29-1", date:"2026-11-29", type:"LIVE",  title:"久保怜音 生誕祭2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/2ae34936998daa2b25c86f814f174d00.jpeg" },
  { id:"2026-11-29-2", date:"2026-11-29", type:"LIVE",  title:"竹内月音 生誕祭2026", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/12d4e6c89c97c301a6f28bed26fda127.jpeg" },


  // ===== 2026-12 =====
  { id:"2026-12-01-1", date:"2026-12-01", type:"LIVE",  title:"BEEEEM FES Vol.12", venue:"Veats Shibuya", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/80065d04ad1ecb6ed496518c4fc44576.jpg" },
  { id:"2026-12-03-1", date:"2026-12-03", type:"RADIO", title:"公開収録『原口あきまさとlog you のそれ！頂きっ～大公録フェスティバル～Vol.1』", venue:"", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/information/1955/1f3f80b53f57bc0d98e020fe3288e1b5.jpg" },
  { id:"2026-12-05-1", date:"2026-12-05", type:"LIVE",  title:"SPARK 2026 -秋葉原冬祭-", venue:"ベルサール秋葉原 / 秋葉原コンベンションホール 含む他複数会場", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/3763093604fd593fbc1ebf052350094d.png" },
  { id:"2026-12-06-1", date:"2026-12-06", type:"LIVE",  title:"UP-T FESTIVAL vol.8", venue:"神田スクエアホール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/35061ede6c7259676e8cd928003ba36e.jpeg" },
  { id:"2026-12-07-1", date:"2026-12-07", type:"LIVE",  title:"MARQUEE祭 Vol.186", venue:"Spotify O-EAST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/0c1ab9ade5264af784008296fe4f1510.jpg" },
  { id:"2026-12-17-1", date:"2026-12-17", type:"LIVE",  title:"MARQUEE祭 Vol.187", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/bb6d49391553c0625b4d0e3b0d2068b8.jpg" },
  { id:"2026-12-20-1", date:"2026-12-20", type:"LIVE",  title:"X'mas Special!!", venue:"GARDEN新木場FACTRORY", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/9b6ebeb4bb2a44834cf5a885079b2097.jpg" },
  { id:"2026-12-21-1", date:"2026-12-21", type:"LIVE",  title:"ふぉにコレ!Vol.7 X’mas SP", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/cd6f2083a134af4a501b6d6fdde60325.png" },
  { id:"2026-12-24-1", date:"2026-12-24", type:"LIVE",  title:"Appare!CHRISTMAS 2026", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/fac2b3eb15ec992d7c81582f88b18abe.JPG" },
  { id:"2026-12-26-1", date:"2026-12-26", type:"LIVE",  title:"AFTER X'MAS!! JOIN", venue:"Zepp Shinjuku", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/1cf940e2b77824a3e7b1bf4d6c4aa598.jpg" },


  // ===== 2027-01 =====
  { id:"2027-01-09-1", date:"2027-01-09", type:"LIVE",  title:"SDGs推進 TGC しずおか 2027", venue:"ツインメッセ静岡 北館大展示場（静岡）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/acb0da784cec72f94d7a6a4836c7974f.png" },
  { id:"2027-01-10-1", date:"2027-01-10", type:"LIVE",  title:"TOKYO GIRLS GIRLS", venue:"ステラボール", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/a622dae48e609957eba90dfe61d355cd.png" },
  { id:"2027-01-12-1", date:"2027-01-12", type:"LIVE",  title:"log Days Vol.1〜 新しいが始まるよ〜", venue:"SHIBUYA PLEASURE PLEASURE" },
  { id:"2027-01-23-1", date:"2027-01-23", type:"LIVE",  title:"sound stock Vol.24", venue:"LIQUIDROOM", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/0d24c6a5665b65a0641b0da9c346202d.jpg" },
  { id:"2027-01-24-1", date:"2027-01-24", type:"LIVE",  title:"TOKYO HYPE GIRLS!!", venue:"新宿住友ホール/ Music Restaurant APEXIA 含む他複数会場" },
  { id:"2027-01-26-1", date:"2027-01-26", type:"LIVE",  title:"KAWAII PARTY CIRCUIT DX", venue:"渋谷周辺サーキット(全12会場)", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/b38195e52029a6766c36190c8ec57427.jpeg" },


  // ===== 2027-02 =====
  { id:"2027-02-01-1", date:"2027-02-01", type:"LIVE",  title:"log Days Vol.2", venue:"代官山UNIT" },
  { id:"2027-02-09-1", date:"2027-02-09", type:"LIVE",  title:"MARQUEE祭 Vol.190", venue:"duo MUSIC EXCHANGE", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/f48fc7947127c1569984d8cdd1299d01.jpg" },
  { id:"2027-02-12-1", date:"2027-02-12", type:"OTHER", title:"🩷小浜菜摘 BIRTHDAY🩷", venue:"" },
  { id:"2027-02-12-2", date:"2027-02-12", type:"LIVE",  title:"log you 小浜菜摘 生誕祭 2027", venue:"Spotify O-WEST", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/4639f73338300d86412f4133bd6cb090.png" },


  // ===== 2027-03 =====
  { id:"2027-03-13-1", date:"2027-03-13", type:"LIVE",  title:"IDORISE!! FESTIVAL 2027", venue:"Spotify O-EAST、Spotify O-WEST、Spotify O-nest、Spotify O-Crest、duo MUSIC EXCHANGE、Veats Shibuya、WOMB、club asia、LOFT9 Shibuya、SHIBUYA RING (※10会場連動)", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/6fa02a1937a9d073d136fb50fee2cb61.jpg" },
  { id:"2027-03-14-1", date:"2027-03-14", type:"LIVE",  title:"IDORISE!! FESTIVAL 2027", venue:"Spotify O-EAST、Spotify O-WEST、Spotify O-nest、Spotify O-Crest、duo MUSIC EXCHANGE、Veats Shibuya、WOMB、club asia、LOFT9 Shibuya、SHIBUYA RING (※10会場連動)", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/6fa02a1937a9d073d136fb50fee2cb61.jpg" },
  { id:"2027-03-21-1", date:"2027-03-21", type:"LIVE",  title:"log Days Vol.3", venue:"渋谷DIVE" },
  { id:"2027-03-28-1", date:"2027-03-28", type:"LIVE",  title:"BERRY IDOL FESTIVAL 2027 supported by NTTドコモ", venue:"ライトキューブ宇都宮 中ホール（栃木）", image:"https://d1rjcmiyngzjnh.cloudfront.net/prod/public/fcopen/contents/live_information/1955/1b5140a07a8482447eac1d764cd4f8b9.jpg" },


  // ===== 2027-04 =====
  { id:"2027-04-26-1", date:"2027-04-26", type:"OTHER", title:"💛福本れみ BIRTHDAY💛", venue:"" }
];
