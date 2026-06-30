# 神戸ワーク・ネットカフェマップ

神戸市内の実在するコワーキングスペースとネットカフェだけを表示するWeb地図です。コワーキングスペースは兵庫県公式の一覧表を参照しています。

## 開き方

1. `index.html` をブラウザで開きます。
2. インターネット接続がある状態だと、OpenStreetMapの地図タイルとLeafletのライブラリが読み込まれます。
3. 「全て」「コワーキング」「ネットカフェ」のボタンや検索欄で、表示する施設を絞り込めます。

## 入っているファイル

- `index.html`: 画面の構造
- `styles.css`: デザイン
- `script.js`: 施設データ、地図表示、検索・絞り込み
- `entry-form-text.md`: 応募フォームに貼り付ける説明文案
- `ai-usage-note.txt`: AIを使った場所の説明

## 使用データ

施設名・住所・出典は、次の公開情報を確認して入力しました。

- 兵庫県内コワーキングスペースリスト: https://web.pref.hyogo.lg.jp/sr10/documents/coworkinglist_260311.xlsx
- ANCHOR KOBE: https://anchorkobe.com/
- 120 WORKPLACE KOBE: https://120workplace.jp/
- BIZcomfort兵庫エリア: https://bizcomfort.jp/hyogo/
- plug078アクセス: https://plug078.com/access/
- 快活CLUB店舗ページ: https://www.kaikatsu.jp/shop/
- MINE TIME板宿駅前店: https://www.xn--pckhtyr3f0e1k.jp/kameiten/28_itayado/

コワーキングスペースの緯度経度は、兵庫県公式リストの住所を国土地理院の住所検索で座標化しました。ネットカフェの緯度経度は、公式サイト内のGoogle Map埋め込み地図や国土地理院の住所検索を参考にしました。地図上の位置は実用上の目安として扱ってください。

## AI利用について

この作品は、ChatGPT/Codexを使ってHTML、CSS、JavaScriptの土台作成、文章整理、公開情報の確認を手伝ってもらいました。応募前に、制作者本人がコード・文章・表示内容を確認し、必要な修正や説明を加えてください。
