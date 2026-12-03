/* 五大路線：只放路線名稱、主題、顏色、DM 圖。
   站點、順序、站號、轉彎點、折返點一律讀熊熊綜合系統試算表「元宵路線」；有元宵活動的廟宇自動排進路線，這裡不寫站序。 */
const ROUTES = [
 {
  "key": "north",
  "name": "北環島",
  "theme": "北環尋龜趣・跨海迎燈映漁火",
  "color": "#1F5FA8",
  "dm": "assets/dm_north.jpg",
  "secs": []
 },
 {
  "key": "east",
  "name": "湖西東環島",
  "theme": "湖西祈福遊・熱鬧廟埕乞米龜",
  "color": "#2E7348",
  "dm": "assets/dm_east.jpg",
  "secs": []
 },
 {
  "key": "south",
  "name": "澎南南環島",
  "theme": "澎南奪金夜・鎖港山水搏金龜",
  "color": "#B4520F",
  "dm": "assets/dm_south.jpg",
  "secs": []
 },
 {
  "key": "city",
  "name": "馬公市區",
  "theme": "媽宮祈福遊・老街燈海迎武轎",
  "color": "#6E3A99",
  "dm": "assets/dm_city.jpg",
  "secs": []
 },
 {
  "key": "suburb",
  "name": "馬公郊區",
  "theme": "廟埕鬧元宵・老小擲筊祈平安",
  "color": "#A8231B",
  "dm": "assets/dm_suburb.jpg",
  "secs": []
 }
];
const EXTRA_TEMPLES = [];
