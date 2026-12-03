/* BVOM Japanese language pack. Training logic must never live here. */
globalThis.BVOM_LOCALES = globalThis.BVOM_LOCALES || {};
globalThis.BVOM_LOCALES.ja = {
  meta:{code:'ja',name:'日本語',htmlLang:'ja',dateLocale:'ja-JP'},
  language:{title:'言語'},
  validation:{wholeReps:'回数は0以上の整数で入力してください。',positiveLoad:'実際に使った重量を0より大きい数値で入力してください。',sets:'セット数は1～20の整数で入力してください。',plannedReps:'目標回数は1～50の整数で入力してください。'},
  balance:{below:'{lift}：{profile}の開始比率より{percent}%低くなっています。見直しを検討してください。',above:'{lift}：{profile}の開始比率より{percent}%高くなっています。見直しを検討してください。',male:'男性',female:'女性'},
  shell:{workout:'ワークアウト',warmup:'ウォームアップ',history:'履歴',info:'情報',settings:'設定',calculator:'計算機',cancel:'キャンセル',finish:'終了',dings:'タイマー 3 · 5 · 10'},
  calculator:{
    title:'筋力バランス計算機',description:'スクワットの重量を基に、各種目の使用重量の目安を計算します。',
    male:'男性',female:'女性',unsure:'わからない — 重量の計算はおまかせ',custom:'カスタム',squat:'スクワットの使用重量',press:'プレス',
    ratio:'{lift}の比率（%）',resetRatios:'比率をリセット',invalidRatio:'0より大きい有効な割合を入力してください。',
    invalid:'0より大きい有効な重量を入力してください。',
    guidance:'筋力バランスの目安です。トレーニングプログラムや使用重量は変更されません。'
  },
  lifts:{Squat:'スクワット','Bench Press':'ベンチプレス','Prone Row':'ロウ','Prone Row HLM':'プローンロウ','Supine Row':'スパインロウ','Overhead Press':'オーバーヘッドプレス',Deadlift:'デッドリフト','Romanian Deadlift':'ルーマニアンデッドリフト'},
  accessoryPresets:{
    'Lat Pulldown':'ラットプルダウン','Incline Bench Press':'インクラインベンチプレス','Dumbbell Bench Press':'ダンベルベンチプレス',
    'Dumbbell Row':'ダンベルロウ','Cable Row':'ケーブルロウ','Biceps Curl':'バイセップスカール','Triceps Pushdown':'トライセプスプッシュダウン',
    'Lateral Raise':'サイドレイズ','Face Pull':'フェイスプル','Romanian Deadlift':'ルーマニアンデッドリフト','Leg Press':'レッグプレス',
    'Leg Curl':'レッグカール','Leg Extension':'レッグエクステンション','Calf Raise':'カーフレイズ','Hip Thrust':'ヒップスラスト',
    'Split Squat':'スプリットスクワット','Lunge':'ランジ','Back Extension':'バックエクステンション'
  },
  bb1:{
    slots:{A1:'胸のプレス種目',A2:'大腿四頭筋の複合種目',A3:'水平方向の引く種目',A4:'レッグカール',A5:'三角筋中部',A6:'上腕三頭筋',B1:'垂直方向の引く種目',B2:'体の後面',B3:'インクライン／胸の補助種目',B4:'大腿四頭筋の補助種目',B5:'三角筋後部／背中上部',B6:'上腕二頭筋'},
    methods:{stable_primary:'安定した主力種目',demanding_primary:'負担の大きい主力種目',double_progression:'回数と重量を段階的に増やす',double_progression_3set:'回数と重量を段階的に増やす',bodyweight_assistance:'自重・補助'},
    labels:{
      smith_bench_press:'スミスマシンベンチプレス',dumbbell_bench_press:'ダンベルベンチプレス',barbell_bench_press:'バーベルベンチプレス',
      smith_squat:'スミスマシンスクワット',heel_elevated_barbell_squat:'かかとを上げたバーベルスクワット',seated_cable_row:'シーテッドケーブルロウ',
      machine_row:'マシンロウ',landmine_row:'ランドマインロウ',chest_supported_dumbbell_row:'チェストサポート・ダンベルロウ',
      seated_leg_curl:'シーテッドレッグカール',band_leg_curl:'バンドレッグカール',band_lateral_raise:'バンドサイドレイズ',
      cable_pushdown:'ケーブルプッシュダウン',cable_overhead_extension:'ケーブル・オーバーヘッドエクステンション',
      lying_dumbbell_triceps_extension:'ライイング・ダンベル・トライセプスエクステンション',band_pushdown:'バンドプッシュダウン',
      machine_vertical_pull:'マシン・プルダウン',machine_hip_hinge:'マシン・ヒップヒンジ',good_morning:'グッドモーニング',
      back_extension_45:'45度バックエクステンション',incline_smith_press:'インクライン・スミスマシンプレス',leg_extension:'レッグエクステンション',
      split_squat:'スプリットスクワット',reverse_pec_deck:'リバースペックデック',cable_rear_delt_fly:'ケーブル・リアデルトフライ',
      dumbbell_rear_delt_raise:'ダンベル・リアレイズ',band_rear_delt_fly:'バンド・リアデルトフライ',rear_delt_row:'リアデルトロウ',
      preacher_machine_curl:'プリーチャーカール／マシンカール'
    }
  },
  bb2:{labels:{
    upper_a:'上半身A',lower_a:'下半身A',upper_b:'上半身B',lower_b:'下半身B',
    flat_press:'水平プレス',bench_press:'ベンチプレス',dumbbell_flat_press:'ダンベル・フラットプレス',machine_chest_press:'マシン・チェストプレス',
    horizontal_row:'水平ロウ',chest_supported_row:'チェストサポート・ロウ',barbell_row:'バーベルロウ',dumbbell_row:'ダンベルロウ',cable_row:'ケーブルロウ',
    shoulder_press:'ショルダープレス',overhead_press:'オーバーヘッドプレス',dumbbell_shoulder_press:'ダンベル・ショルダープレス',machine_shoulder_press:'マシン・ショルダープレス',log_push_press:'ログ・プッシュプレス',
    vertical_pull:'垂直プル',pullup:'プルアップ',chinup:'チンアップ',lat_pulldown:'ラットプルダウン',
    triceps_extension:'上腕三頭筋エクステンション',lying_barbell_triceps_extension:'ライイング・バーベル・トライセプスエクステンション',dumbbell_triceps_extension:'ダンベル・トライセプスエクステンション',cable_triceps_pushdown:'ケーブル・トライセプスプッシュダウン',
    squat:'スクワット',high_bar_squat:'ハイバースクワット',front_squat:'フロントスクワット',goblet_squat:'ゴブレットスクワット',leg_press:'レッグプレス',
    unilateral_quad:'片脚の大腿四頭筋種目',bulgarian_split_squat:'ブルガリアン・スプリットスクワット',walking_lunge:'ウォーキングランジ',supported_split_squat:'サポート付きスプリットスクワット',
    hamstring_curl:'ハムストリングカール',lying_leg_curl:'ライイング・レッグカール',nordic_curl:'ノルディックカール',assisted_nordic_curl:'アシスト・ノルディックカール',slider_leg_curl:'スライダー・レッグカール',
    calf_raise:'カーフレイズ',standing_calf_raise:'スタンディング・カーフレイズ',seated_calf_raise:'シーテッド・カーフレイズ',bodyweight_calf_raise:'自重カーフレイズ',
    abdominal:'腹筋',weighted_crunch:'加重クランチ',hanging_knee_raise:'ハンギング・ニーレイズ',cable_crunch:'ケーブルクランチ',
    incline_press:'インクラインプレス',incline_barbell_press:'インクライン・バーベルプレス',incline_dumbbell_press:'インクライン・ダンベルプレス',incline_machine_press:'インクライン・マシンプレス',
    secondary_chest:'胸部補助種目',dumbbell_fly:'ダンベルフライ',machine_fly:'マシンフライ',pushup:'プッシュアップ',
    lateral_raise:'ラテラルレイズ',dumbbell_lateral_raise:'ダンベル・ラテラルレイズ',cable_lateral_raise:'ケーブル・ラテラルレイズ',machine_lateral_raise:'マシン・ラテラルレイズ',
    biceps_curl:'上腕二頭筋カール',barbell_curl:'バーベルカール',dumbbell_curl:'ダンベルカール',cable_curl:'ケーブルカール',
    hip_hinge:'ヒップヒンジ',romanian_deadlift:'ルーマニアンデッドリフト',conventional_deadlift:'コンベンショナルデッドリフト',quad:'大腿四頭筋',hack_squat:'ハックスクワット'
  }},
  common:{ok:'OK',save:'保存',add:'追加',edit:'編集',remove:'削除',repeat:'同じ重量で再挑戦',progressAnyway:'このまま進む',moveToRpt:'RPTに切り替える',workingTopWeight:'ワーク重量／トップ重量',accessory:'補助種目'},
  setup:{unitsTitle:'使用する重量単位は？',kg:'キログラム (kg)',lb:'ポンド (lb)',startTitle:'開始方法を選んでください',guided:'ガイド付き',manual:'手動',guidedHelp:'無理なくできるスクワット重量を1つ設定すると、選択した比率を基に他の開始重量をBVOMが提案します。',manualHelp:'各リフトの開始重量を自分で入力します。比率から自動設定はしません。',balance:'筋力バランスガイド',balanceHelp:'参考値です。開始時の比率から20%以上離れた場合に知らせます。',startProgram:'プログラム開始',ratioProfile:'比率プロファイル',male:'男性',female:'女性',noIdea:'おまかせで重量を設定',comfortableSquat:'3×5で無理なくできるスクワット開始重量',suggested:'開始重量の提案です。開始前に自由に変更できます。',startingWeights:'開始重量',independent:'各リフトは独立して進みます。'},
  workout:{title:'初心者 ABA',help:'A・B・Aがおすすめです。必要に応じてAまたはBを選べます。',straight:'ストレートセット'},
  warmup:{title:'ウォームアップ',help:'目安です。必要に応じて変更・省略してください。',none:'この重量ではウォームアップ不要です。',firstRpt:'最初のRPTワークセット',workingTop:'ワーク重量／トップ重量',emptyBar:'バーのみ',belowBar:'バー重量未満',notLoadable:'選択中のプレートでは作れません',perSide:'片側'},
  history:{progress:'進捗',local:'この端末に保存されています',title:'ワークアウト履歴',none:'まだワークアウト履歴がありません。',workout:'ワークアウト',incomplete:'未完了',duration:'時間',volume:'ボリューム',sessionNote:'セッションメモ',editNote:'メモを編集',addNote:'メモを追加',share:'ワークアウトを共有'},
  settings:{units:'重量単位',guidance:'ガイド',balance:'筋力バランスガイド',advisory:'(±20%、参考値)',equipment:'器具',standardPlates:'片側の標準プレート',microplates:'片側のマイクロプレート',advanced:'リフト詳細設定',advancedHelp:'通常は閉じています。BVOMは提案しますが、決めるのはあなたです。',backup:'バックアップと復元',backupHelp:'履歴、重量、進行状況、設定を含みます。',exportBackup:'バックアップを書き出す',restoreBackup:'バックアップを復元',rerun:'開始設定をやり直す',erase:'BVOMデータをすべて削除',mode:'モード',straightSets:'ストレートセット',rpt:'RPT',weight:'ワーク重量／トップ重量',increment:'増加幅',rptLevel:'RPTレップレベル',rptDrop:'RPT減量率 %',barWeight:'このリフトのバー重量'},
  bodyweight:{changed:'種目または単位が変更されたため保存されませんでした。閉じてセットを開き直してください。',equipment:'自重',added:'追加する外部重量',assistance:'補助 / バリエーション',approximate:'動かす重量の推定値（任意）',estimateHelp:'1回ごとに動かす体重の量を推定してください。懸垂はおおよそ体重全体、腕立て伏せやノルディックカールは動かす部分を見積もります。不明な場合は空欄のままで構いません。トレーニングボリュームの推定のみに使用し、重量や難易度の進行には影響しません。',estimateShort:'推定負荷',noEstimate:'推定値なし',increment:'追加重量の増分',incrementHelp:'追加したい重量の増加幅を設定します。いつ増やすかは自分で決められます。',recordingOnly:'各セットを記録しましょう',invalid:'追加重量は0以上、増分は正の値、回数/RPEは有効な値、任意の推定重量は正の値を入力してください。',locked:'自重種目の設定を編集する前にワークアウトを終了してください。',legacyHelp:'自重種目を編集する前に他の端末もBVOMを更新してください。旧版はこのデータを誤って解釈する場合があります。',set:'セット',record:'記録'},
  accessories:{rdlOverlap:'ワークアウト B にはルーマニアンデッドリフトが含まれます。補助種目としての実施は任意です。',title:'補助種目',help:'任意 · A / B / 両方 · 筋力バランスには影響しません',add:'+ 追加',upperLower:'上半身または下半身',exercise:'種目',customExercise:'カスタム種目',workout:'ワークアウト',equipment:'器具',barbell:'バーベル',dumbbell:'ダンベル',machine:'マシン',barWeight:'バー重量',barHint:'バーベルはプレート計算を表示します。',dbHint:'重量はダンベル1個あたりです。',machineHint:'マシンに表示される数字を使ってください。',progression:'進行方法',straightSets:'ストレートセット',sets:'セット',reps:'回数',topReps:'トップセット回数',topWeight:'トップ／ワーク重量',increment:'増加幅',save:'保存',addAction:'追加',cancel:'キャンセル',editTitle:'補助種目を編集',addTitle:'補助種目を追加',chooseExercise:'種目を選ぶか入力してください。',duplicate:'同じ補助種目がすでにあります。別プログラムにしたい場合は別名で追加してください。',removeConfirm:'現在のプログラムからこの補助種目を削除しますか？履歴は残ります。',perDumbbell:'ダンベル1個あたり',rpt5:'5セットRPT',rpt3:'3セットRPT',category:{upper:'上半身',lower:'下半身'},assignment:{a:'A',b:'B',both:'両方'}},
  modals:{target:'目標',reps:'回',repsCompleted:'実施した回数',workoutSaved:'ワークアウトを保存しました！',duration:'時間',volume:'ボリューム',exercises:'種目数',incompleteTitle:'ワークアウト未完了',incompleteSub:'まだコア種目のセットが残っています。',finishQuestion:'本当に終了しますか？',goBack:'戻る',finishAnyway:'このまま終了',incompleteSaved:'未完了ワークアウトを保存しました',unfinishedNeutral:'未実施の種目は失敗として数えません。',workingWeight:'ワーク重量',unitsTitle:'重量単位を変更しますか？',unitsBody:'現在のトレーニング重量、バー重量、増加幅を変換します。履歴には記録時の単位が残ります。',plateSet:'プレート設定は標準の{unit}セットに切り替わります。',change:'変更',pounds:'ポンド',kilograms:'キログラム',setupTitle:'開始設定をやり直しますか？',setupBody:'開始設定に戻ります。ワークアウト履歴は残ります。',runSetup:'設定をやり直す',eraseTitle:'BVOMデータをすべて削除しますか？',eraseBody:'この端末の履歴、重量、設定、補助種目、進行状況を完全に削除し、この端末をBVOM Cloudからサインアウトします。BVOM Cloudに保存済みのバックアップは削除されません。',eraseType:'確認のため RESET と入力してください。',eraseEverything:'すべて削除',niceWork:'ナイス！',niceRecovery:'いい立て直し！',dontStress:'気にしない。',strongFinish:'いい締めでした。次回はメインセットの目標達成を目指しましょう。',badWorkout:'調子の悪い日もあります。次回また挑戦しましょう。',roadTitle:'ここまで来たか…！🐝',roadBody:'{lift}はBVOMのシンプルな進行で伸ばせる範囲をほぼ使い切りました。このリフトをリセットして積み直すか、次に進むためのプログラムを確認できます。',resetLift:'このリフトをリセット',learnIntermediate:'プログラムを見る',intermediateTitle:'次はどうする？',intermediateBody:'HLM RPT と 4-Day Split は、ワークアウトごとの進歩が安定しなくなったリフター向けに現在利用できます。筋肥大を優先したい場合は Bodybuilding も選べます。準備ができたら 初期設定から次のプログラムを選んでください。'},
  sharing:{copied:'ワークアウト内容をクリップボードにコピーしました。',copyPrompt:'ワークアウト概要をコピー:',failed:'ワークアウトを共有できませんでした。'},
  backup:{restoreConfirm:'バックアップを復元しますか？\n\nこの端末の現在のBVOMデータは置き換えられます。\n\nOKを押すと復元します。',invalid:'有効なBVOMバックアップではないようです。',settingsSaved:'{lift} の設定を保存しました。'},
  praise:['追加の1回！ナイス！🐝','まだ余力あったね 😏','いいぞ。💪','目標クリア。強い！','Power Beeも満足。🐝','見せつけるね 😂'],
  notes:{title:'セッションメモ',optional:'任意 · このワークアウトと一緒に保存されます',placeholder:'今日のセッションはどうだった？',none:'メモなし',save:'保存'},
  progress:{closeMiss:'{lift}: あと少し',closeBody:'惜しかったです。同じ重量をもう一度やるか、このまま進みますか？',threeStraight:'{lift}: 3回連続で目標未達',threeStraightBody:'もう一度この重量に挑戦するか、このリフトをRPTへ移行しますか？<br><br><b>次のRPT:</b> {preview}',repeatStraight:'同じ重量で再挑戦',movedRpt:'{lift}をRPTへ移行します。',nextTarget:'次の目標: {preview}',threeRpt:'{lift}: RPTで3回連続で目標未達',threeRptBody:'もう一度この重量に挑戦するか、次の低回数ターゲットへ進みますか？<br><br><b>次回の設定:</b> {preview}',keepProgressing:'次の回数設定へ進む',movingOn:'{lift}は次へ進みます。'},
  layoff:{close:'閉じる',title:'おかえり！',week:'前回のワークアウトから1週間以上空いています。',dontJump:'前回の重量にいきなり戻さないでください。',setup:'<b>開始設定</b>でスクワット重量を約<b>10%</b>下げ、他のリフトをBVOMに再計算させる方法もあります。',longer:'もっと長く空いた場合は<b>20%以上</b>下げる必要があるかもしれません。',punch:'軽めから始めて積み直しましょう。',joke:'もちろん無視して筋肉痛になるのも自由です。😂'},
  pb:{newPb:'自己ベスト更新！',backupReminder:'バックアップのお知らせ',backupBody:'そろそろバックアップしてもいい頃です。'},
  infoHtml(ctx){
    const {unit,smallInc,dlInc,exampleWork,exampleDrop}=ctx;
    return `<div class="infoHero"><img src="./icon-192.png" alt="BVOM Power Bee"><h2>BVOM</h2><b>BEST VERSION OF MYSELF</b><div class="tagline">シンプルに進める。必要な時だけ調整する。強くなる。</div></div>
<div class="infoCard"><h3>BVOMを選ぶ理由</h3><p>BVOMは、10年以上にわたり初心者の筋力向上を手伝ってきた経験から生まれました。腰に不安のある職人、上半身と脚の筋力バランスに差のあるサーファー、年齢を重ねても強く動ける身体を保ちたい人、そしてまったくの初心者まで、さまざまな人を対象にしてきました。</p><p>多くの初心者に複雑なトレーニングは必要ありません。基本動作を学び、継続してトレーニングし、少しずつ重量を増やして身体を適応させます。これが<b>漸進性過負荷</b>です。</p><p>レジスタンストレーニングは、筋肉だけでなく腱、結合組織、骨にも段階的な刺激を与えます。軽く始める。動きを学ぶ。少し重量を足す。食べる、寝る、回復する。そして繰り返す。</p><p><b>ロケット科学ではありません。でも、ちゃんと効きます。</b></p></div>
<div class="infoCard"><h3>誰のためのプログラム？</h3><p>BVOMは主に<b>初心者向けの全身筋力プログラム</b>です。中級の筋力トレーニング、パワーリフティング、ボディビルの土台にもなります。筋力が高まれば、筋肉を増やせる可能性も広がります。</p><p>忙しく、筋トレ自体を競技にするつもりがない人なら、仕事、体調不良、旅行、その他の予定に合わせてBVOMを回していくだけで、生涯必要な筋力プログラムとして十分なこともあります。あるリフトだけがストレートセットの線形進行を本当に卒業したら、そのリフトだけを<b>RPT（リバース・ピラミッド・トレーニング）</b>へ移し、他のリフトは通常どおり進められます。さらに必要になれば、Heavy / Light / Medium のような中級プログラムへ進むこともできます。</p></div>
<div class="infoCard"><h3>RPT</h3><p>BVOMはストレートセットで伸ばせる間はその方法を続けます。本当に停滞した時は、重いトップセットと軽めのバックオフを組み合わせるRPTへ移行できます。失敗後のレスキューセットは、その日のトレーニングを有効に終えるためのものです。</p></div>
<div class="infoCard"><h3>BVOMの基本スケジュール</h3><p>まずは<b>毎週 A–B–A</b>。できるだけセッションの間に休養日を入れましょう。</p><div class="programBox"><b>ワークアウト A</b><br>スクワット 3×5<br>ベンチプレス 3×5<br>ロウ 3×5<br><br><b>ワークアウト B</b><br>ルーマニアンデッドリフト 3×8<br>デッドリフト 1×5<br>プレス 5×5</div><p>臀部やハムストリングスなど、体の背面を重点的に鍛える「お尻トレ」なら、<b>第1週 A–B–A</b>、<b>第2週 B–A–B</b>を交互に行えます。いつも通り A または B を選択してください。どちらのスケジュールでも各種目は独立して進行します。</p><p>週2回なら、<b>A と B を1回ずつ</b>行いましょう。</p><a class="resourceBtn" href="#info-first-lift-video">リフトを学ぶ</a></div>
<div class="infoCard"><h3>軽く始める</h3><p>最初から重くしすぎないでください。身体が大きな負荷を受ける前に、動作パターンを覚える時間が必要です。すべてのワークレップは、良いフォームと狙った<b>可動域</b>で行ってください。</p><p>開始重量が重すぎてフォームが崩れているなら、重量を約<b>20%</b>落とし、動きを整えてから再び積み上げます。</p></div>
<div class="infoCard"><h3>漸進性過負荷</h3><p>BVOMは基本的に同じワーク重量で規定セットを行う<b>ストレートセット</b>から始めます。良いフォームで完了できたら、次回そのリフトを進めます。</p><div class="programBox">スクワット +${smallInc} ${unit}<br>ベンチプレス +${smallInc} ${unit}<br>ロウ +${smallInc} ${unit}<br>ルーマニアンデッドリフト +${smallInc} ${unit}<br>プレス +${smallInc} ${unit}<br>デッドリフト +${dlInc} ${unit}</div><p>小さな増加でも、長期間にわたり継続すれば非常に大きな変化になります。</p></div>
<div class="infoCard"><h3>回数を落とした時</h3><p>いずれ線形進行は難しくなります。BVOMは残りの仕事を<b>リバース・ピラミッド方式</b>へ移します。重量を下げるほど、目標回数を増やします。</p><div class="programBox"><b>例 — スクワット ${exampleWork} ${unit}, 3×5</b><br>${exampleWork}×5<br>${exampleWork}×5<br>${exampleWork}×4 ❌<br><br>BVOMが追加:<br><b>${exampleDrop}×5</b></div><p>もっと早いセットで失敗した場合、BVOMはさらに重量を下げて回数目標を増やすことがあります。その日の完了できない重量を何度も無理に繰り返すのではなく、有効なトレーニング量を確保します。</p></div>
<div class="infoCard"><h3>停滞する前に確認</h3><p>まず3つ確認してください。<b>睡眠は足りている？ 食事は足りている？ セット間の休憩は十分？</b></p><p>筋力トレーニングは有酸素運動ではありません。ウォームアップには通常、決められた休憩は不要です。準備できたら進めて構いません。序盤のワークセットなら3分以下で足りることもあります。重量が重くなるにつれて自然と長い休憩が必要になります。5分でも問題ありません。次の重いセットを成功させるために<b>10分</b>必要なら、10分休んでください。</p><p>回復に問題がないのに何度も停滞する場合、BVOMが通常の失敗処理と進行方法を案内します。ストレートセットは機能する限り続け、本当に停滞したリフトは通常RPTへ移行します。手動でデロードするかどうかは、最後まであなたが決めます。</p></div>
<div class="infoCard"><h3>休み明け</h3><p>生活には色々あります。目安として、約<b>1週間</b>トレーニングが空いたならワーク重量を約<b>10%</b>下げるのも良い方法です。もっと長く空いた場合は<b>20%以上</b>下げた方がよいこともあります。その後、また少しずつ進めてください。</p><p>BVOMは「軽めから始めた方がよいかもしれない」と知らせることはありますが、<b>自動でデロードはしません</b>。重量を下げるか、どれだけ下げるかはあなたが決めます。</p></div>
<div class="infoCard"><h3>ウォームアップは準備。疲労させない</h3><p>ウォームアップはワークセットの準備です。BVOMは必要に応じて段階的に重量を上げます。ルーマニアンデッドリフトはバーのみから始めます。完了後は、必要に応じてデッドリフトのウォームアップを短縮します。</p><p><b>準備できるだけ温める。ウォームアップを本番にしない。</b></p></div>
<div class="infoCard"><h3>筋力バランスガイド</h3><p>ベンチプレス、ロウ、プレス、デッドリフトをスクワットと比較します。比率は<b>ルールではなく目安</b>です。体格、年齢、経験、ケガ、得意不得意で変わります。</p></div>
<div class="infoCard"><h3>補助種目</h3><p>コアリフトが土台です。補助種目は弱点補強、筋肥大、好きな動きを追加するために使えます。補助種目は独立して進み、筋力バランスガイドには影響しません。</p></div>
<div class="infoCard"><h3>リフトを学ぶ</h3><p>BVOMはトレーニングを組みます。実際のリフト方法は、質の高い指導から学んでください。以下はおすすめのテクニック解説です。</p><b>スクワット</b><a id="info-first-lift-video" class="resourceBtn" href="https://youtu.be/QhVC_AnZYYM?is=aCm2zqWWT5BD4L00" target="_blank">スクワット技術 — Mark Rippetoe / Art of Manliness ↗</a><a class="resourceBtn" href="https://youtu.be/vmNPOjaGrVE?is=5hZKKEZerlUYil53" target="_blank">スクワット技術 — Alan Thrall ↗</a><b>ベンチプレス</b><a class="resourceBtn" href="https://youtu.be/Bmjr4Q6je8I?is=ApBPJmk7sJLDLQYO" target="_blank">ベンチプレス技術 ↗</a><b>ロウ</b><a class="resourceBtn" href="https://youtu.be/RQU8wZPbioA?is=dUoiEIA7q5S-4tv4" target="_blank">バーベルロウ — 解説1 ↗</a><a class="resourceBtn" href="https://youtu.be/6JVSjte9F-M?is=YkoUH0rQqGTMjFpH" target="_blank">バーベルロウ — Mark Rippetoe ↗</a><a class="resourceBtn" href="https://youtu.be/mdo51_CE4gs?si=HHqP6_UFyb-oQ3gX" target="_blank">代替種目：パワーラックで行うシールロウ — BVOM ↗</a><b>オーバーヘッドプレス</b><a class="resourceBtn" href="https://youtu.be/CnBmiBqp-AI?is=OhMQaFQhKynsbJnJ" target="_blank">プレス技術 — Mark Rippetoe ↗</a><b>ルーマニアンデッドリフト</b><a class="resourceBtn" href="https://www.youtube.com/watch?v=5bJEigM5iVg" target="_blank" rel="noopener noreferrer">ルーマニアンデッドリフトのフォーム — Squat University（英語）↗</a><b>デッドリフト</b><a class="resourceBtn" href="https://youtu.be/MBbyAqvTNkU?is=m_bJi87UI1Eni_sE" target="_blank">デッドリフト技術 — Alan Thrall ↗</a></div>
<div class="infoCard"><h3>種目は絶対ではない</h3><p>BVOMは基本のバーベル種目を勧めますが、コア種目はあなた自身、使える器具、状況に合わせて変更して構いません。<b>スクワット</b>は別のスクワット種目にできます。<b>ロウ</b>はシールロウでも構いません。<b>プレス</b>は適切なマシンプレスに置き換えられます。<b>デッドリフト</b>はラックプルでも構いません。</p><p>筋力バランスの範囲はあくまでガイドです。種目を置き換えると比較自体の意味が薄れることがあります。それでも問題ありません。<b>何をトレーニングしているかを一番よく分かっているのはあなたです。</b></p></div>
<div class="infoCard"><h3>BVOMをインストール</h3><p><b>Android:</b> ChromeでBVOMを開く → ︙メニュー → <b>アプリをインストール</b> → 画面の指示に従う。</p><p><b>iPhone / iPad:</b> SafariでBVOMを開く → 共有 → <b>ホーム画面に追加</b> → <b>Web Appとして開く</b>を有効 → 追加。</p></div>
<div class="infoCard"><h3>バックアップと同期</h3><p>重量、進行状況、補助種目、履歴は<b>この端末／ブラウザ内</b>に保存されます。</p><p>設定からいつでも<b>バックアップを書き出す</b>ことができ、<b>バックアップを復元</b>で手動の復元や端末間の移行ができます。</p><p>自動バックアップや別の端末からデータを使いたい場合は、設定で<b>BVOM Cloud</b>を有効にできます。アカウントやインターネット接続がなくても、BVOMは通常どおり使用できます。</p></div>
<div class="infoCard"><h3>BVOMが考える。あなたは持ち上げる。</h3><p>動作を学ぶ。可動域を守る。軽く始める。継続する。食べる。寝る。回復する。少しずつ重量を足す。</p><p><b>自分のベストバージョンへ。</b> 🐝🏋️</p></div>
<div class="infoCard"><h3>BVOMをより良くするために</h3><p>バグ、アイデア、改善案があれば教えてください。</p><a class="feedbackBtn" href="mailto:bvomstrength@gmail.com?subject=BVOM%20Feedback">✉ フィードバックを送る</a><div class="infoNote">bvomstrength@gmail.com</div></div>
<div class="infoCard infoNote"><b>重要:</b> BVOMは一般的な筋力トレーニングのガイドであり、医療上の診断や治療ではありません。自分の能力の範囲でトレーニングしてください。ケガ、病気、その他の健康上の制限がある場合は、必要に応じて専門家へ相談してください。</div>`;
  }
};
