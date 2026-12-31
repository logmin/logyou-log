/* toitoitoi チケット受付（自動生成: tools/build_tickets.py。手で書き換えない）
   出典: 公式サイトの公演詳細に載っているチケットURL → 各チケットサイトの受付情報。
   ev は schedule.js の id。from/to/announce は "YYYY-MM-DDTHH:MM"（不明は空文字。推測しない）。
   how: lottery=抽選 / first=先着 / ""=不明。status: open / soon / closed / ""=不明（statusText はサイトの表記そのまま）。
   id は受付ごとに固定（アプリ側のチェック状態がこれに紐づく）。
*/
window.TOITOITOI_TICKETS_UPDATED = "2026-12-31";
window.TOITOITOI_TICKETS = [
  {"id": "2027-01-14-1|e|先行予約", "ev": "2027-01-14-1", "name": "先行予約", "how": "lottery", "site": "e+", "url": "http://eplus.jp/marquee-matsuri/", "from": "2026-12-04T12:00", "to": "2026-12-13T23:59", "announce": "", "status": "closed", "statusText": "", "price": ""},
  {"id": "2027-01-14-1|e|marquee祭vol188一般発売", "ev": "2027-01-14-1", "name": "MARQUEE祭Vol.188/一般発売", "how": "first", "site": "e+", "url": "https://eplus.jp/sf/detail/2029630001-P0030592P021001", "from": "2026-12-19T10:00", "to": "2027-01-13T18:00", "announce": "", "status": "open", "statusText": "先着", "price": ""},
  {"id": "2027-01-16-1|ぴあ|チケット", "ev": "2027-01-16-1", "name": "チケット", "how": "", "site": "ぴあ", "url": "https://w.pia.jp/t/if/", "from": "", "to": "", "announce": "", "status": "", "statusText": "", "price": ""},
  {"id": "2027-01-23-1|ticketdive|公式告知の受付", "ev": "2027-01-23-1", "name": "公式告知の受付", "how": "", "site": "TicketDive", "url": "https://ticketdive.com/event/soundstock24", "from": "2026-12-29T21:00", "to": "2027-01-04T23:59", "announce": "", "status": "open", "statusText": "", "price": ""},
  {"id": "2027-03-27-1|ぴあ|先行berryidolfestival2027supportedbyプレリザーブ", "ev": "2027-03-27-1", "name": "先行 / 「BERRY IDOL FESTIVAL2027 supported by...」プレリザーブ", "how": "lottery", "site": "ぴあ", "url": "https://t.pia.jp/pia/ticketInformation.do?lotRlsCd=37101", "from": "2026-11-05T22:00", "to": "2027-01-11T23:59", "announce": "2027-01-15T18:00", "status": "open", "statusText": "抽選受付中", "price": ""}
];
