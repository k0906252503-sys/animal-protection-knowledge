"use strict";
/* ============================================================
   守護牠們｜動物保護知識網
   純靜態示範站：資料保存在 localStorage，後台數據為種子亂數模擬
   ============================================================ */

/* ---------- 真實圖片（遠端 URL，皆已驗證可載入） ---------- */
var IMG = {
  hero:      "https://images.squarespace-cdn.com/content/v1/67f9597d406768757fda02a9/2cc7caec-2577-4160-9e69-52e2305c8b92/unsplash-image-Ivzo69e18nk.jpg?format=1600w",
  strayDog:  "https://images.ctfassets.net/scac5p2hkp4h/2m9JuMcDoVWn0E6xQ1gXKP/f4c937b702dba3163efdb3c9cef344dc/aap-hero-stray-dog-in-neighborhood.jpg",
  catAdopt:  "https://storage.catster.com/uploads/2023/12/Girl-and-woman-owners-holding-cats-in-shelter-to-adopt_BearFotos_Shutterstock-scaled-1.jpg",
  turtle:    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg/1280px-Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg",
  turtle2:   "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Green_Sea_Turtle_swimming.jpg/1280px-Green_Sea_Turtle_swimming.jpg",
  elephant:  "https://images.pexels.com/photos/25911360/pexels-photo-25911360.jpeg?auto=compress&cs=tinysrgb&w=1200",
  panda:     "https://www.animalsaroundtheglobe.com/wp-content/uploads/2023/08/giant-panda-765691_1280-edited.jpg",
  owl:       "https://www.animalsaroundtheglobe.com/wp-content/uploads/2024/06/barn-owl-7751379_1280-768x464.jpg",
  bear:      "https://mountainfieldguide.com/wp-content/uploads/2025/02/Formosan-Black-Bear.jpg",
  pangolin:  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Pangolin_%2851837575293%29.jpg/1280px-Pangolin_%2851837575293%29.jpg",
  redPanda:  "https://www.wildlifefaq.com/wp-content/uploads/2022/03/Red-Panda-1024x683.jpg",
  whaleShark:"https://bucketlistjourney.net/wp-content/uploads/2023/01/Whale-Shark-RF-1.jpg",
  magpie:    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Taiwan_blue_magpie_%28Urocissa_caerulea%29_Xindian.jpg/500px-Taiwan_blue_magpie_%28Urocissa_caerulea%29_Xindian.jpg",
  volunteer: "https://www.dogster.com/wp-content/uploads/2024/03/man-in-volunteer-shirt-petting-a-dog-in-a-shelter_Max-kegfire_Shutterstock.jpg",
  vet:       "https://outwardhound.com/furtropolis/wp-content/uploads/2021/11/dog-a-vet-1024x536.jpg",
  coral:     "https://enb.iisd.org/sites/default/files/styles/max_2600x2600/public/2024-03/ocean-fishes.jpg?itok=D72al3If",
  leopardCat:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Leopard_cat_India.jpg/960px-Leopard_cat_India.jpg",
  cat:       "https://images.pexels.com/photos/731637/pexels-photo-731637.jpeg?auto=compress&cs=tinysrgb&w=1200",
  dog:       "https://images.squarespace-cdn.com/content/v1/5a8d0301ace864f0d75a9095/1589515383558-024ZPB6K8ZOI41QSGRG0/jamie-street-UtrE5DcgEyg-unsplash.jpg?format=1200w",
  rescueFeed:"https://kamdhenusevasamithi.netlify.app/assets/feed_dog_4.jpg",
  chameleon: "https://upload.wikimedia.org/wikipedia/commons/4/42/Chameleon_Wroclaw_ZOO.jpg",
  dolphin:   "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Perdido_Bay_Dolphin_2007.jpg/1280px-Perdido_Bay_Dolphin_2007.jpg"
};
var FALLBACK_IMG = IMG.dog;

var CREDITS = [
  ["首頁犬貓合影（Alec Favale / Unsplash）", "https://envt.fr/services-cliniques/page/14/"],
  ["街頭浪犬（Adopt a Pet）", "https://www.adoptapet.com/blog/rehome/what-do-i-do-with-a-stray-dog"],
  ["收容所領養貓咪（Catster）", "https://www.catster.com/cat-health-care/how-to-take-care-of-a-cat/"],
  ["綠蠵龜（Wikimedia Commons）", "https://www.wikidata.org/wiki/Q199458"],
  ["非洲象（Pexels）", "https://www.pexels.com/uk-ua/photo/27574518/"],
  ["大貓熊（Animals Around The Globe）", "https://www.animalsaroundtheglobe.com/whats-being-done-to-protect-the-giant-panda-today-6-342194/"],
  ["倉鴞（Animals Around The Globe）", "https://www.animalsaroundtheglobe.com/the-role-of-owls-in-native-american-spiritual-traditions-2-359016/"],
  ["臺灣黑熊（Mountain Field Guide）", "https://mountainfieldguide.com/dongxiaonan-mountain/"],
  ["穿山甲（Wikimedia Commons）", "https://commons.wikimedia.org/wiki/File:Pangolin_%2851837575293%29.jpg"],
  ["小貓熊（WildlifeFAQ）", "https://www.wildlifefaq.com/red-pandas-survive/"],
  ["鯨鯊（Bucket List Journey）", "https://bucketlistjourney.net/random-animal-name-list/"],
  ["臺灣藍鵲（Wikimedia Commons）", "https://commons.wikimedia.org/wiki/File:Taiwan_blue_magpie_(Urocissa_caerulea)_Xindian.jpg"],
  ["收容所志工（Dogster）", "https://www.dogster.com/"],
  ["獸醫檢查（Outward Hound）", "https://outwardhound.com/furtropolis/dogs/can-dogs-eat-avocado"],
  ["珊瑚礁魚群（IISD ENB）", "https://enb.iisd.org/media/fishes-ocean"],
  ["石虎／豹貓（Wikimedia Commons）", "https://en.wikipedia.org/wiki/Leopard_cat"],
  ["貓咪特寫（Pexels）", "https://www.pexels.com/photo/731637/"],
  ["狗狗特寫（Jamie Street / Unsplash）", "https://dogsoutsf.com/"],
  ["志工餵食浪犬（Kamdhenu Seva Samithi）", "https://kamdhenusevasamithi.netlify.app"],
  ["變色龍（Wikimedia Commons）", "https://es.wiktionary.org/wiki/camale%C3%B3n"],
  ["海豚（Wikimedia Commons）", "https://it.wikiquote.org/wiki/Delfino"]
];

/* ---------- 預設文章 ---------- */
var ARTICLE_CATS = ["浪浪救援", "野生保育", "海洋保育", "寵物照護", "法規教育"];
var DEFAULT_ARTICLES = [
  { id:"a1", title:"街頭相遇：浪浪救援的正確第一步", cat:"浪浪救援", date:"2026-12-18", views:18420, readMins:6,
    img:IMG.strayDog, alt:"一隻流浪狗在社區街道上望向鏡頭",
    excerpt:"蹲下、側身、不直視——先讓牠覺得安全，救援才有下一步。",
    body:"在街頭遇見流浪犬貓時，許多人的第一反應是立刻靠近餵食，但對受過驚嚇的動物來說，快速接近反而會讓牠逃向車道，增加危險。正確的第一步是保持距離、蹲下降低身形、側身避免直視，讓牠有時間判斷你沒有威脅。\n\n接著觀察牠的狀態：是否受傷、是否有項圈與晶片吊牌、是否正在哺乳（附近可能有幼崽）。若牠願意親近，可以用食物引導到安全角落，並拍照記錄位置與特徵。\n\n最後，聯繫當地動物保護處、收容所或民間救援團體通報。記住：救援不是一個人的英雄行為，而是「觀察—通報—配合專業人員」的團隊合作。你的冷靜，就是牠最大的安全感。" },
  { id:"a2", title:"TNR 是什麼？認識人道減量流浪動物的方法", cat:"浪浪救援", date:"2026-12-10", views:15230, readMins:7,
    img:IMG.cat, alt:"一隻貓咪的特寫照片，眼睛注視鏡頭",
    excerpt:"捕捉、絕育、回置（TNR）如何同時兼顧動物福利與社區安寧？",
    body:"TNR 是 Trap（捕捉）、Neuter（絕育）、Return（回置）的縮寫。志工以誘捕籠捕捉流浪貓犬，送交獸醫院絕育並剪耳標記，術後原地回置。已絕育的個體不會再繁殖，還能守住地盤、阻止外來未絕育個體進入。\n\n研究顯示，持續執行 TNR 的社區，流浪動物數量與叫春、打架、亂尿等困擾都會逐年下降，效果比撲殺或任意移除更持久，也更人道。\n\n剪耳是國際通用的「已絕育」標記：左耳或右耳尖端平剪一小角。看到剪耳貓，代表牠已被照顧過，不需要再通報捕捉。你也可以加入社區志工，協助餵食管理與通報未絕育個體。" },
  { id:"a3", title:"臺灣黑熊的回家路：人熊和平共處守則", cat:"野生保育", date:"2026-12-05", views:21040, readMins:8,
    img:IMG.bear, alt:"臺灣黑熊在山林中的照片",
    excerpt:"胸前白色 V 字是牠的招牌。當黑熊走進人類生活圈，我們該怎麼做？",
    body:"臺灣黑熊是臺灣唯一原生熊類，胸前白色 V 字形斑紋是牠最醒目的標誌。牠們主要棲息於中央山脈海拔 1,000 至 3,500 公尺的森林，雜食性，嗅覺極為靈敏。\n\n近年黑熊活動範圍逐漸擴大，偶爾出現在山區部落與農園附近。專家提醒：食物與垃圾是吸引黑熊的主因。妥善收納食物、使用防熊垃圾桶、夜間避免獨自進入林道，都是有效的預防方式。\n\n若真的遇見黑熊，請保持冷靜、不要奔跑、不要直視，緩慢後退並製造聲響讓牠離開。切勿餵食——被餵食過的熊會把人類與食物連結，最終往往付出生命代價。通報林業及自然保育署，讓專業團隊處理，才是對人與熊都好的選擇。" },
  { id:"a4", title:"穿山甲為什麼被稱為「森林守護者」？", cat:"野生保育", date:"2026-11-28", views:13870, readMins:5,
    img:IMG.pangolin, alt:"一隻穿山甲在自然環境中的照片",
    excerpt:"一隻穿山甲一年能吃掉數百萬隻白蟻，牠的鱗片卻讓牠成為盜獵目標。",
    body:"穿山甲全身覆蓋角質鱗片，受驚時會蜷成球狀。牠們是夜行性食蟻動物，長舌可伸入蟻窩，一年能吃掉數百萬隻白蟻與螞蟻，是森林與農地天然的害蟲管理員。\n\n然而，鱗片被誤信有藥效、肉被視為野味，使穿山甲成為全球走私量最大的哺乳動物之一。臺灣的中華穿山甲曾因獵捕幾乎消失，近年在保育與救傷努力下族群逐漸回升。\n\n遇到穿山甲請勿觸摸或帶回家，拍照記錄後通報保育單位。若在野外看到受傷個體，也不要自行餵食，交給野生動物救傷中心才能得到正確照護。" },
  { id:"a5", title:"海龜的眼淚：塑膠與漁網的海洋危機", cat:"海洋保育", date:"2026-11-20", views:19650, readMins:7,
    img:IMG.turtle, alt:"一隻綠蠵龜在清澈海水中游泳",
    excerpt:"漂浮的塑膠袋在海龜眼中像水母。減塑，是每個人都能做的海洋保育。",
    body:"海龜在地球上生活了超過一億年，卻在短短幾十年內面臨前所未有的威脅：塑膠垃圾、廢棄漁網、光害與棲地開發。漂浮的塑膠袋外型酷似水母，海龜誤食後可能腸道阻塞而死亡。\n\n臺灣周邊海域是綠蠵龜等海龜的重要覓食與產卵地。母龜上岸產卵時，沙灘的人造光源會讓幼龜迷失方向，爬向馬路而非大海。\n\n我們能做的事很多：自備購物袋與水壺、參加淨灘、潛水時不觸摸不追逐、發現擱淺海龜立即通報海巡署 118。海洋保育不需要英雄，需要的是每個人少用一個塑膠袋的日常選擇。" },
  { id:"a6", title:"鯨鯊：溫柔的海洋巨人需要我們的禮貌", cat:"海洋保育", date:"2026-11-12", views:11240, readMins:5,
    img:IMG.whaleShark, alt:"一隻鯨鯊在海中悠游的照片",
    excerpt:"全世界最大的魚，卻只吃浮游生物。與牠相遇時，請保持距離。",
    body:"鯨鯊是全世界最大的魚類，體長可達 12 公尺以上，卻是性情溫和的濾食者，以浮游生物與小魚蝦為食。牠們身上的斑點圖案獨一無二，就像人類的指紋。\n\n鯨鯊成長緩慢、繁殖率低，加上漁業混獲與船隻撞擊，族群數量持續下降，已被列為瀕危物種。臺灣已全面禁止捕撈與販售鯨鯊。\n\n若在海上與鯨鯊相遇，請保持至少 3 公尺距離、不觸摸、不使用閃光燈、不要擋在牠前進路線上。把相遇的驚喜留在心裡，把安靜的海還給牠。" },
  { id:"a7", title:"新手飼主必修課：領養前的五個準備", cat:"寵物照護", date:"2026-12-15", views:24310, readMins:6,
    img:IMG.catAdopt, alt:"領養人在收容所抱著貓咪的照片",
    excerpt:"領養不是一時的感動，而是十幾年的承諾。先準備好，再帶牠回家。",
    body:"領養前請先誠實評估：每天能陪伴牠多久？住處是否允許飼養？預算能否負擔食物、疫苗、結紮與突發醫療？犬貓壽命可達 15 年以上，這是一段長期的家人關係。\n\n環境準備同樣重要：貓需要貓砂盆、抓板與垂直空間；狗需要牽繩、胸背與每日散步。家中電線、清潔劑、某些植物（如百合對貓有劇毒）都要收好。\n\n最後，帶牠回家前先安排獸醫檢查、晶片登記與絕育計畫。給牠一到兩週適應期，不強迫互動。領養代替購買，你給的不只是一個家，更是一個重新開始的機會。" },
  { id:"a8", title:"毛孩健康檢查：一年一次，安心一整年", cat:"寵物照護", date:"2026-11-05", views:9870, readMins:5,
    img:IMG.vet, alt:"獸醫師正在為狗狗做健康檢查",
    excerpt:"動物不會說哪裡痛，定期健檢是飼主能給的最實際的愛。",
    body:"犬貓天生會隱藏不適，等到明顯生病時往往已拖了一段時間。年度健康檢查包含理學檢查、血液檢查、口腔與體重評估，能早期發現腎臟、心臟與牙周疾病。\n\n七歲以上的毛孩建議每半年檢查一次，並依獸醫建議施打疫苗與寄生蟲預防。平時也要留意食慾、飲水、排泄與活動力的變化，這些都是健康訊號。\n\n把健檢日期寫進行事曆，就像記得家人的生日一樣自然。預防永遠比治療便宜，也更不痛苦——對牠和對你都是。" },
  { id:"a9", title:"動物保護法懶人包：虐待、棄養的法律責任", cat:"法規教育", date:"2026-10-26", views:16780, readMins:8,
    img:IMG.volunteer, alt:"志工在收容所溫柔撫摸狗狗的照片",
    excerpt:"棄養與虐待不只是道德問題，更是法律問題。認識法規，才能真正保護牠們。",
    body:"臺灣《動物保護法》規定，飼主應提供適當食物、飲水、活動空間與醫療照顧，不得棄養。棄養動物可處新臺幣 3 萬至 15 萬元罰鍰；虐待致重傷或死亡者，面臨刑責與更高罰金。\n\n發現疑似虐待或不當飼養時，請先拍照、錄影記錄時間地點（注意自身安全、不要擅闖民宅），再向當地動物保護處或 1999 通報。清楚的證據能讓稽查更有效率。\n\n法律是最後一道防線，教育才是根本。從自己做起：不棄養、不虐待、領養代替購買，並把正確觀念分享給身邊的人。" },
  { id:"a10", title:"石虎的夜行日記：淺山生態的守護者", cat:"野生保育", date:"2026-10-18", views:12960, readMins:6,
    img:IMG.leopardCat, alt:"一隻石虎（豹貓）在自然環境中的照片",
    excerpt:"耳朵背後的白斑是牠的身分證。路殺與棲地破碎化是牠最大的敵人。",
    body:"石虎是臺灣唯一的原生野生貓科動物，體型與家貓相近，耳背有醒目白斑、額頭有兩條白色縱紋。牠們棲息於苗栗、南投等地的淺山丘陵，夜行性，以鼠類為主食。\n\n石虎面臨的威脅包括棲地開發、道路路殺、捕獸夾與毒餌。由於族群數量稀少，每一隻個體的存活都至關重要。\n\n支持友善石虎農作、行經淺山路段減速慢行、不使用捕獸夾與毒餌，都是守護石虎的方法。淺山不只是石虎的家，也是我們水源與生態的屏障。" }
];

/* ---------- 物種圖鑑 ---------- */
var SPECIES_CATS = ["哺乳類", "鳥類", "海洋", "爬蟲類"];
var SPECIES = [
  { name:"臺灣黑熊", latin:"Ursus thibetanus formosanus", cat:"哺乳類", level:"瀕危", img:IMG.bear, alt:"臺灣黑熊在山林中",
    habitat:"中央山脈中高海拔森林", threat:"棲地破碎化、非法獵捕、人熊衝突" },
  { name:"石虎", latin:"Prionailurus bengalensis", cat:"哺乳類", level:"瀕危", img:IMG.leopardCat, alt:"石虎在草叢中注視前方",
    habitat:"苗栗、南投淺山丘陵", threat:"路殺、棲地開發、捕獸夾" },
  { name:"穿山甲", latin:"Manis pentadactyla", cat:"哺乳類", level:"瀕危", img:IMG.pangolin, alt:"穿山甲的鱗片特寫",
    habitat:"低海拔森林與草原", threat:"盜獵走私、流浪犬攻擊、路殺" },
  { name:"非洲象", latin:"Loxodonta africana", cat:"哺乳類", level:"易危", img:IMG.elephant, alt:"非洲象在草原上行走",
    habitat:"非洲草原與稀樹草原", threat:"象牙盜獵、棲地喪失" },
  { name:"大貓熊", latin:"Ailuropoda melanoleuca", cat:"哺乳類", level:"易危", img:IMG.panda, alt:"大貓熊抱著竹子進食",
    habitat:"中國四川、陝西竹林山區", threat:"棲地破碎化、竹子開花枯死" },
  { name:"臺灣藍鵲", latin:"Urocissa caerulea", cat:"鳥類", level:"受威脅", img:IMG.magpie, alt:"臺灣藍鵲停棲在枝頭，長尾垂下",
    habitat:"臺灣低中海拔闊葉林", threat:"棲地開發、非法捕捉飼養" },
  { name:"倉鴞", latin:"Tyto alba", cat:"鳥類", level:"受威脅", img:IMG.owl, alt:"倉鴞的心形臉盤特寫",
    habitat:"草原、農地與廢棄建築", threat:"農藥中毒、棲地減少、車輛撞擊" },
  { name:"綠蠵龜", latin:"Chelonia mydas", cat:"海洋", level:"瀕危", img:IMG.turtle, alt:"綠蠵龜在海中游泳",
    habitat:"熱帶與亞熱帶海域、沙灘產卵", threat:"塑膠誤食、漁網纏繞、光害" },
  { name:"鯨鯊", latin:"Rhincodon typus", cat:"海洋", level:"瀕危", img:IMG.whaleShark, alt:"鯨鯊在海中悠游",
    habitat:"熱帶溫暖海域表層", threat:"漁業混獲、船隻撞擊" },
  { name:"瓶鼻海豚", latin:"Tursiops truncatus", cat:"海洋", level:"受威脅", img:IMG.dolphin, alt:"海豚躍出海面",
    habitat:"沿岸與大陸棚海域", threat:"漁網混獲、海洋噪音、污染" },
  { name:"高冠變色龍", latin:"Chamaeleo calyptratus", cat:"爬蟲類", level:"受威脅", img:IMG.chameleon, alt:"變色龍停在樹枝上",
    habitat:"葉門與沙烏地阿拉伯山區", threat:"寵物貿易捕捉、棲地喪失" },
  { name:"玳瑁", latin:"Eretmochelys imbricata", cat:"爬蟲類", level:"瀕危", img:IMG.turtle2, alt:"海龜在海中游泳的照片",
    habitat:"珊瑚礁海域", threat:"龜甲貿易、珊瑚礁退化、誤捕" }
];

/* ---------- 救援步驟 ---------- */
var RESCUE_STEPS = [
  { icon:"🧘", title:"保持冷靜，先確保安全", points:["不要立刻衝過去抱牠，受傷動物可能因恐懼咬人","觀察周遭交通，把自己與動物都移到安全位置","若動物在車道上，先開啟警示並通報警方協助"] },
  { icon:"👀", title:"遠距觀察，判斷狀況", points:["牠是否流血、骨折、呼吸困難？","是否有項圈、剪耳記號（已絕育）或幼崽在附近？","拍照記錄外觀、位置與時間，方便通報"] },
  { icon:"📞", title:"通報專業單位", points:["浪犬貓：當地動物保護處／1999 市民專線","野生動物：林業及自然保育署或野生動物救傷中心","海洋動物擱淺：海巡署 118 專線"] },
  { icon:"🧺", title:"安全安置（能力範圍內）", points:["用毛巾輕輕覆蓋減少刺激，放入透氣紙箱","不要餵食餵水（尤其幼鳥、幼獸），錯誤餵食可能致命","保持安靜、溫暖，等待救援人員抵達"] },
  { icon:"🏥", title:"送醫與後續追蹤", points:["配合獸醫或救傷中心完成檢傷與治療","留下聯絡方式，追蹤牠的復原與送養進度","把經驗分享出去，讓更多人學會正確救援"] }
];

/* ---------- 測驗 ---------- */
var QUIZ = [
  { q:"看到耳朵尖端被平剪一角的流浪貓，代表什麼？", options:["牠受傷了，需要立刻送醫","牠已完成絕育（TNR 標記）","牠是有人飼養的家貓","牠具有攻擊性，不要靠近"], answer:1,
    explain:"剪耳是國際通用的 TNR 標記，代表這隻貓已被捕捉、絕育並回置，不需要再通報捕捉。" },
  { q:"發現受傷的野生鳥類，第一步應該怎麼做？", options:["立刻餵牠吃麵包補充體力","帶回家自己照顧到痊癒","保持距離觀察並通報救傷中心","用手抓住牠檢查傷口"], answer:2,
    explain:"錯誤餵食與自行照顧常造成二次傷害。先觀察、拍照，再通報野生動物救傷中心最安全。" },
  { q:"下列哪一種行為在臺灣《動物保護法》中會受罰？", options:["帶狗狗去公園散步","棄養寵物","幫貓咪結紮","領養收容所的動物"], answer:1,
    explain:"棄養動物可處新臺幣 3 萬至 15 萬元罰鍰；虐待致重傷或死亡還會面臨刑責。" },
  { q:"海龜最常誤食下列哪一種垃圾？", options:["鋁罐","塑膠袋（外型像水母）","玻璃瓶","紙箱"], answer:1,
    explain:"漂浮的塑膠袋在海龜眼中酷似水母，誤食後可能造成腸道阻塞。減塑就是救海龜。" },
  { q:"在山區遇見臺灣黑熊，正確反應是？", options:["跑給牠追，牠追不上","餵牠食物讓牠冷靜","保持冷靜、緩慢後退並通報","靠近拍照留念"], answer:2,
    explain:"不要奔跑、不要餵食、不要直視。緩慢後退拉開距離，並通報林業及自然保育署。" }
];

/* ---------- 活動 ---------- */
var EVENTS = [
  { id:"e1", title:"週末收容所志工日", date:"2027-01-03（六）09:00–12:00", place:"市立動物之家", img:IMG.volunteer,
    alt:"志工在收容所陪伴狗狗", desc:"陪浪浪散步、整理環境、協助送養拍照，新手有專人帶領。" },
  { id:"e2", title:"貓咪領養見面會", date:"2027-01-10（六）13:00–16:00", place:"守護牠們教育中心", img:IMG.catAdopt,
    alt:"領養人在收容所抱著貓咪", desc:"與待領養貓咪近距離互動，現場有獸醫與行為諮詢。" },
  { id:"e3", title:"海岸淨灘 × 海龜保育講座", date:"2027-01-17（六）08:00–11:00", place:"北海岸沙灘", img:IMG.turtle,
    alt:"綠蠵龜在海中游泳", desc:"淨灘後由海洋保育講師分享海龜救援故事，自備水壺與手套。" }
];

/* ---------- 工具 ---------- */
function $(s, el){ return (el || document).querySelector(s); }
function $$(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function fmt(n){ return Math.round(n).toLocaleString("zh-TW"); }
function store(key, fallback){
  try{ var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch(e){ return fallback; }
}
function save(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){} }
function toast(msg, warn){
  var t = document.createElement("div");
  t.className = "toast" + (warn ? " warn" : "");
  t.textContent = msg;
  $("#toastWrap").appendChild(t);
  setTimeout(function(){ t.remove(); }, 3600);
}
function imgTag(src, alt, cls){
  return '<img ' + (cls ? 'class="' + cls + '" ' : '') + 'src="' + esc(src) + '" alt="' + esc(alt) +
    '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\';">';
}
function countUp(el, target, dur){
  dur = dur || 1100;
  var start = null;
  function tick(ts){
    if(!start) start = ts;
    var p = Math.min(1, (ts - start) / dur);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if(p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- 狀態 ---------- */
var state = {
  articles: store("paw_articles", null) || JSON.parse(JSON.stringify(DEFAULT_ARTICLES)),
  favs: store("paw_favs", []),
  userReports: store("paw_reports", []),
  signups: store("paw_signups", []),
  seedStatus: store("paw_seed_status", {}),
  articleCat: "全部", speciesCat: "全部",
  step: 0, quizIdx: 0, quizScore: 0, quizAnswered: false,
  dash: { range: 30, category: "all", channel: "all" },
  lineSeries: { views: true, reads: true },
  reportSort: { key: "date", dir: -1 },
  feedPaused: false, feedTimer: null, onlineTimer: null, feedIdx: 0
};
function persistArticles(){ save("paw_articles", state.articles); }

/* ---------- 前台：統計數字 ---------- */
function animateHeroStats(){
  $$(".stat strong").forEach(function(el){
    countUp(el, parseInt(el.getAttribute("data-count"), 10) || 0, 1400);
  });
}

/* ---------- 前台：知識專欄 ---------- */
function renderArticleChips(){
  var cats = ["全部"].concat(ARTICLE_CATS);
  $("#articleChips").innerHTML = cats.map(function(c){
    return '<button type="button" class="chip' + (state.articleCat === c ? " active" : "") +
      '" data-cat="' + esc(c) + '" aria-pressed="' + (state.articleCat === c) + '">' + esc(c) + "</button>";
  }).join("");
  $$("#articleChips .chip").forEach(function(btn){
    btn.addEventListener("click", function(){ state.articleCat = btn.getAttribute("data-cat"); renderArticles(); });
  });
}
function filteredArticles(){
  var kw = $("#articleSearch").value.trim().toLowerCase();
  var favOnly = $("#favOnly").checked;
  var sort = $("#articleSort").value;
  var list = state.articles.filter(function(a){
    if(state.articleCat !== "全部" && a.cat !== state.articleCat) return false;
    if(favOnly && state.favs.indexOf(a.id) < 0) return false;
    if(kw && (a.title + a.excerpt + a.cat).toLowerCase().indexOf(kw) < 0) return false;
    return true;
  });
  list.sort(function(x, y){
    return sort === "hot" ? y.views - x.views : (x.date < y.date ? 1 : -1);
  });
  return list;
}
function renderArticles(){
  renderArticleChips();
  var list = filteredArticles();
  $("#articleEmpty").hidden = list.length > 0;
  $("#articleGrid").innerHTML = list.map(function(a){
    var fav = state.favs.indexOf(a.id) >= 0;
    return '<article class="article-card">' +
      '<div class="card-img-wrap">' + imgTag(a.img, a.alt || a.title) +
      '<span class="badge">' + esc(a.cat) + "</span>" +
      '<button type="button" class="fav-btn' + (fav ? " on" : "") + '" data-fav="' + esc(a.id) +
      '" aria-label="' + (fav ? "取消收藏" : "收藏") + "：" + esc(a.title) + '" aria-pressed="' + fav + '">' +
      (fav ? "❤️" : "🤍") + "</button></div>" +
      '<div class="card-body"><h3>' + esc(a.title) + "</h3>" +
      '<p class="card-meta"><span>📅 ' + esc(a.date) + '</span><span>👁 ' + fmt(a.views) +
      '</span><span>⏱ 約 ' + (a.readMins || 5) + ' 分鐘</span></p>' +
      '<p class="card-excerpt">' + esc(a.excerpt) + "</p>" +
      '<button type="button" class="card-link" data-read="' + esc(a.id) + '">閱讀全文 →</button>' +
      "</div></article>";
  }).join("");
  $$("#articleGrid [data-read]").forEach(function(btn){
    btn.addEventListener("click", function(){ openReader(btn.getAttribute("data-read")); });
  });
  $$("#articleGrid [data-fav]").forEach(function(btn){
    btn.addEventListener("click", function(){ toggleFav(btn.getAttribute("data-fav")); });
  });
}
function toggleFav(id){
  var i = state.favs.indexOf(id);
  if(i >= 0){ state.favs.splice(i, 1); toast("已取消收藏"); }
  else { state.favs.push(id); toast("❤️ 已加入收藏"); }
  save("paw_favs", state.favs);
  renderArticles();
}
function openReader(id){
  var a = state.articles.filter(function(x){ return x.id === id; })[0];
  if(!a) return;
  a.views += 1; persistArticles();
  var paras = String(a.body || "").split(/\n\s*\n/).map(function(p){
    return "<p>" + esc(p) + "</p>";
  }).join("");
  $("#readerContent").innerHTML =
    imgTag(a.img, a.alt || a.title, "reader-hero") +
    '<div class="reader-inner"><p class="eyebrow">' + esc(a.cat) + "</p>" +
    '<h2 id="readerTitle">' + esc(a.title) + "</h2>" +
    '<p class="card-meta"><span>📅 ' + esc(a.date) + '</span><span>👁 ' + fmt(a.views) +
    ' 次閱讀</span><span>⏱ 約 ' + (a.readMins || 5) + " 分鐘</span></p>" + paras +
    '<button type="button" class="btn btn-ghost" id="readerFav">' +
    (state.favs.indexOf(a.id) >= 0 ? "❤️ 已收藏（點擊取消）" : "🤍 收藏這篇文章") + "</button></div>";
  $("#readerBackdrop").hidden = false;
  document.body.style.overflow = "hidden";
  $("#readerClose").focus();
  $("#readerFav").addEventListener("click", function(){ toggleFav(a.id); openReaderRefresh(a.id); });
  renderArticles();
}
function openReaderRefresh(id){
  var a = state.articles.filter(function(x){ return x.id === id; })[0];
  var btn = $("#readerFav");
  if(a && btn) btn.textContent = state.favs.indexOf(a.id) >= 0 ? "❤️ 已收藏（點擊取消）" : "🤍 收藏這篇文章";
}
function closeReader(){
  $("#readerBackdrop").hidden = true;
  document.body.style.overflow = "";
}

/* ---------- 前台：物種圖鑑 ---------- */
function levelClass(level){
  return level === "瀕危" ? "badge-danger" : level === "易危" ? "badge-warn" :
         level === "受威脅" ? "badge-mild" : "badge-safe";
}
function renderSpecies(){
  var cats = ["全部"].concat(SPECIES_CATS);
  $("#speciesChips").innerHTML = cats.map(function(c){
    return '<button type="button" class="chip' + (state.speciesCat === c ? " active" : "") +
      '" data-cat="' + esc(c) + '" aria-pressed="' + (state.speciesCat === c) + '">' + esc(c) + "</button>";
  }).join("");
  $$("#speciesChips .chip").forEach(function(btn){
    btn.addEventListener("click", function(){ state.speciesCat = btn.getAttribute("data-cat"); renderSpecies(); });
  });
  var list = SPECIES.filter(function(s){ return state.speciesCat === "全部" || s.cat === state.speciesCat; });
  $("#speciesGrid").innerHTML = list.map(function(s){
    return '<article class="species-card"><div class="card-img-wrap">' + imgTag(s.img, s.alt) +
      '<span class="badge ' + levelClass(s.level) + '">' + esc(s.level) + "</span></div>" +
      '<div class="card-body"><h3>' + esc(s.name) + ' <span class="latin">' + esc(s.latin) + "</span></h3>" +
      '<ul class="species-facts"><li><b>分類：</b>' + esc(s.cat) + "</li>" +
      "<li><b>棲地：</b>" + esc(s.habitat) + "</li>" +
      "<li><b>主要威脅：</b>" + esc(s.threat) + "</li></ul></div></article>";
  }).join("");
}

/* ---------- 前台：救援步驟 ---------- */
function renderStepper(){
  var i = state.step, s = RESCUE_STEPS[i];
  $("#stepperBar").style.width = ((i + 1) / RESCUE_STEPS.length * 100) + "%";
  $("#stepperDots").innerHTML = RESCUE_STEPS.map(function(st, idx){
    var cls = idx < i ? "done" : idx === i ? "current" : "";
    return '<li class="' + cls + '"><button type="button" data-step="' + idx +
      '" aria-label="前往第 ' + (idx + 1) + " 步：" + esc(st.title) + '">' +
      (idx < i ? "✓" : idx + 1) + "</button><span>" + esc(st.title.split("：")[0].split("，")[0]) + "</span></li>";
  }).join("");
  $$("#stepperDots button").forEach(function(btn){
    btn.addEventListener("click", function(){ state.step = parseInt(btn.getAttribute("data-step"), 10); renderStepper(); });
  });
  $("#stepperBody").innerHTML = '<div class="step-icon" aria-hidden="true">' + s.icon + "</div>" +
    "<h3>第 " + (i + 1) + " 步：" + esc(s.title) + "</h3><ul>" +
    s.points.map(function(p){ return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
  $("#stepCount").textContent = (i + 1) + " / " + RESCUE_STEPS.length;
  $("#stepPrev").disabled = i === 0;
  $("#stepNext").textContent = i === RESCUE_STEPS.length - 1 ? "完成 🎉" : "下一步 →";
}

/* ---------- 前台：測驗 ---------- */
function renderQuiz(){
  var box = $("#quizBox");
  if(state.quizIdx >= QUIZ.length){
    var msg = state.quizScore === 5 ? "🏆 滿分！你就是動物守護大使！" :
              state.quizScore >= 3 ? "🌟 很棒！你已具備守護牠們的基本知識。" :
              "🌱 沒關係，讀讀知識專欄再來挑戰一次！";
    box.innerHTML = '<div class="quiz-result"><p class="quiz-score">' + state.quizScore + " / " + QUIZ.length +
      "</p><p>" + msg + '</p><button type="button" class="btn btn-primary" id="quizRestart">🔄 重新測驗</button></div>';
    $("#quizRestart").addEventListener("click", function(){
      state.quizIdx = 0; state.quizScore = 0; state.quizAnswered = false; renderQuiz();
    });
    return;
  }
  var q = QUIZ[state.quizIdx];
  box.innerHTML =
    '<div class="quiz-progress" aria-hidden="true"><div style="width:' +
    (state.quizIdx / QUIZ.length * 100) + '%"></div></div>' +
    '<p class="card-meta">第 ' + (state.quizIdx + 1) + " / " + QUIZ.length + " 題 · 目前得分 " + state.quizScore + "</p>" +
    '<p class="quiz-q">' + esc(q.q) + '</p><div class="quiz-options">' +
    q.options.map(function(opt, idx){
      return '<button type="button" class="quiz-option" data-opt="' + idx + '">' +
        "ABCD"[idx] + ". " + esc(opt) + "</button>";
    }).join("") + '</div><div id="quizFeedback"></div>';
  $$("#quizBox .quiz-option").forEach(function(btn){
    btn.addEventListener("click", function(){ answerQuiz(parseInt(btn.getAttribute("data-opt"), 10)); });
  });
}
function answerQuiz(choice){
  if(state.quizAnswered) return;
  state.quizAnswered = true;
  var q = QUIZ[state.quizIdx];
  var correct = choice === q.answer;
  if(correct) state.quizScore += 1;
  $$("#quizBox .quiz-option").forEach(function(btn, idx){
    btn.disabled = true;
    if(idx === q.answer) btn.classList.add("correct");
    else if(idx === choice) btn.classList.add("wrong");
  });
  var last = state.quizIdx === QUIZ.length - 1;
  $("#quizFeedback").innerHTML =
    '<div class="quiz-feedback ' + (correct ? "ok" : "no") + '">' +
    (correct ? "✅ 答對了！" : "❌ 差一點，正確答案是 " + "ABCD"[q.answer] + "。") +
    " " + esc(q.explain) + "</div>" +
    '<button type="button" class="btn btn-primary" id="quizNext">' +
    (last ? "查看成績 🎉" : "下一題 →") + "</button>";
  $("#quizNext").addEventListener("click", function(){
    state.quizIdx += 1; state.quizAnswered = false; renderQuiz();
  });
  $("#quizNext").focus();
}

/* ---------- 前台：活動與通報 ---------- */
function renderEvents(){
  $("#eventList").innerHTML = EVENTS.map(function(e){
    var joined = state.signups.indexOf(e.id) >= 0;
    return '<article class="event-card">' + imgTag(e.img, e.alt) +
      "<div><h4>" + esc(e.title) + '</h4><p class="event-meta">📅 ' + esc(e.date) + " · 📍 " + esc(e.place) +
      "</p><p>" + esc(e.desc) + "</p>" +
      '<button type="button" class="btn btn-small ' + (joined ? "btn-ghost" : "btn-primary") +
      '" data-event="' + e.id + '"' + (joined ? " disabled" : "") + ">" +
      (joined ? "✅ 已報名" : "立即報名") + "</button></div></article>";
  }).join("");
  $$("#eventList [data-event]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.signups.push(btn.getAttribute("data-event"));
      save("paw_signups", state.signups);
      renderEvents();
      toast("🎉 報名成功！活動前會再提醒你（示範版保存在本機）");
    });
  });
}
function handleReportSubmit(ev){
  ev.preventDefault();
  var type = $("#repType").value, place = $("#repPlace").value.trim(),
      desc = $("#repDesc").value.trim(), phone = $("#repPhone").value.trim(),
      urgency = $("#repUrgency").value, err = $("#reportError");
  var problem = "";
  if(!type) problem = "請選擇動物類型。";
  else if(place.length < 4) problem = "請填寫較完整的發現地點（至少 4 個字）。";
  else if(desc.length < 8) problem = "請簡單描述動物狀況（至少 8 個字），方便救援人員判斷。";
  else if(!/^[0-9\-+() ]{8,}$/.test(phone)) problem = "聯絡電話格式似乎不正確，請再確認。";
  if(problem){ err.textContent = "⚠️ " + problem; err.hidden = false; return; }
  err.hidden = true;
  var now = new Date();
  var rec = {
    id: "U" + now.getTime().toString(36).toUpperCase(),
    date: now.toISOString().slice(0, 10),
    type: type, place: place, desc: desc, phone: phone, urgency: urgency,
    status: "待處理", source: "前台通報",
    cat: type === "受傷野生動物" ? "野生保育" : type === "海洋動物擱淺" ? "海洋保育" : "浪浪救援"
  };
  state.userReports.unshift(rec);
  save("paw_reports", state.userReports);
  ev.target.reset();
  toast("✅ 通報已送出！案件編號 " + rec.id + "，感謝你守護牠們 🐾");
  updatePendingBadge();
}

/* ============================================================
   後台：種子模擬數據（mulberry32，數字穩定不跳動）
   ============================================================ */
function mulberry32(seed){
  return function(){
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var DAYS = 180; /* 90 天分析 + 90 天前期比較 */
var SERIES = (function(){
  var rnd = mulberry32(20261223);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var out = [];
  for(var i = DAYS - 1; i >= 0; i--){
    var d = new Date(today.getTime() - i * 86400000);
    var t = DAYS - 1 - i;
    var growth = 1 + t * 0.0045;
    var weekend = (d.getDay() === 0 || d.getDay() === 6) ? 1.28 : 1;
    var wave = 1 + 0.16 * Math.sin(t / 9.5);
    var views = 3200 * growth * weekend * wave * (0.82 + rnd() * 0.36);
    var reads = views * (0.42 + rnd() * 0.14);
    var reports = Math.max(2, Math.round(9 * growth * (0.6 + rnd() * 0.9)));
    var adoptions = Math.max(1, Math.round(reports * (0.45 + rnd() * 0.4)));
    var signups = Math.round(14 * growth * weekend * (0.6 + rnd() * 0.9));
    var consults = Math.round(11 * growth * (0.6 + rnd() * 0.9));
    var chSearch = 0.38 + rnd() * 0.12, chSocial = 0.30 + rnd() * 0.14;
    var catBase = { "浪浪救援": .30, "野生保育": .24, "海洋保育": .18, "寵物照護": .17, "法規教育": .11 };
    var cat = {}, sum = 0, k;
    for(k in catBase){ cat[k] = catBase[k] * (0.8 + rnd() * 0.45); sum += cat[k]; }
    for(k in cat) cat[k] /= sum;
    out.push({
      date: d, label: (d.getMonth() + 1) + "/" + d.getDate(),
      views: views, reads: reads, reports: reports, adoptions: adoptions,
      signups: signups, consults: consults,
      ch: { search: chSearch, social: chSocial, direct: Math.max(0.05, 1 - chSearch - chSocial) },
      cat: cat
    });
  }
  return out;
})();
/* 熱力圖：週一~週日 x 6 個時段（種子固定） */
var HEAT = (function(){
  var rnd = mulberry32(777);
  var rows = [];
  for(var d = 0; d < 7; d++){
    var row = [];
    for(var h = 0; h < 6; h++){
      var peak = (h === 2 || h === 4) ? 1.5 : (h === 0 ? 0.35 : 1);
      var wknd = d >= 5 ? 1.3 : 1;
      row.push(Math.round(120 * peak * wknd * (0.55 + rnd() * 0.8)));
    }
    rows.push(row);
  }
  return rows;
})();

/* 種子通報案件（日期分布於近 180 天，狀態可由管理者修改並持久化） */
var SEED_REPORTS = (function(){
  var rnd = mulberry32(4242);
  var places = ["臺北市大安區和平東路", "新北市板橋區文化路", "臺中市西屯區臺灣大道", "高雄市鳳山區光復路",
    "桃園市中壢區中正路", "臺南市東區中華東路", "新竹市東區光復路", "基隆市仁愛區愛三路",
    "苗栗縣通霄鎮海岸", "南投縣集集鎮山區道路", "宜蘭縣礁溪鄉溫泉路", "花蓮縣新城鄉海邊"];
  var kinds = [
    ["浪犬", "浪浪救援", "黃色中型犬後腳受傷，躲在騎樓下，怕人但可接近"],
    ["浪貓", "浪浪救援", "幼貓躲在車底喵喵叫，疑似與母貓走散"],
    ["浪犬", "浪浪救援", "三隻浪犬在公園徘徊，未剪耳，需要 TNR 評估"],
    ["浪貓", "浪浪救援", "橘貓眼睛感染，食慾不佳，需要醫療協助"],
    ["受傷野生動物", "野生保育", "疑似石虎在路邊徘徊，行動緩慢"],
    ["受傷野生動物", "野生保育", "穿山甲出現在農田邊，尾巴有傷口"],
    ["受傷野生動物", "野生保育", "藍鵲幼鳥掉落地面，親鳥在附近盤旋"],
    ["海洋動物擱淺", "海洋保育", "海龜擱淺沙灘，鰭肢被漁網纏繞"],
    ["海洋動物擱淺", "海洋保育", "海豚在淺水區擱淺，需要緊急救援"],
    ["浪犬", "浪浪救援", "老犬被棄置在河濱公園，有項圈無晶片吊牌"]
  ];
  var urg = ["一般", "一般", "緊急", "一般", "緊急", "非常緊急"];
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var out = [];
  for(var i = 0; i < 42; i++){
    var daysAgo = Math.floor(rnd() * 178);
    var d = new Date(today.getTime() - daysAgo * 86400000);
    var k = kinds[Math.floor(rnd() * kinds.length)];
    out.push({
      id: "R" + (1001 + i),
      date: d.toISOString().slice(0, 10),
      type: k[0], cat: k[1], desc: k[2],
      place: places[Math.floor(rnd() * places.length)],
      urgency: urg[Math.floor(rnd() * urg.length)],
      status: daysAgo > 45 ? "已結案" : daysAgo > 12 ? "處理中" : "待處理",
      source: "系統案件"
    });
  }
  return out;
})();
function allReports(){
  var seeds = SEED_REPORTS.map(function(r){
    var copy = JSON.parse(JSON.stringify(r));
    if(state.seedStatus[r.id]) copy.status = state.seedStatus[r.id];
    return copy;
  });
  return state.userReports.concat(seeds);
}
function pendingCount(){
  return allReports().filter(function(r){ return r.status === "待處理"; }).length;
}
function updatePendingBadge(){
  var b = $("#pendingBadge");
  if(b) b.textContent = pendingCount();
}

/* 依儀表板條件取數：factor = 管道佔比 x 分類佔比（全選時為 1） */
function dayFactor(day){
  var f = 1;
  if(state.dash.channel !== "all") f *= day.ch[state.dash.channel];
  if(state.dash.category !== "all") f *= day.cat[state.dash.category];
  return f;
}
function rangeSlice(offset){
  var end = SERIES.length - (offset || 0);
  return SERIES.slice(end - state.dash.range, end);
}
function sumMetric(days, key){
  return days.reduce(function(s, d){ return s + d[key] * dayFactor(d); }, 0);
}
function filteredReports(){
  var cutoff = new Date(); cutoff.setHours(0, 0, 0, 0);
  cutoff = new Date(cutoff.getTime() - (state.dash.range - 1) * 86400000);
  return allReports().filter(function(r){
    if(new Date(r.date + "T00:00:00") < cutoff) return false;
    if(state.dash.category !== "all" && r.cat !== state.dash.category) return false;
    return true;
  });
}
function prevFilteredReportCount(){
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var start = new Date(today.getTime() - (state.dash.range * 2 - 1) * 86400000);
  var end = new Date(today.getTime() - state.dash.range * 86400000);
  return allReports().filter(function(r){
    var d = new Date(r.date + "T00:00:00");
    if(d < start || d > end) return false;
    if(state.dash.category !== "all" && r.cat !== state.dash.category) return false;
    return true;
  }).length;
}

/* ---------- 儀表板渲染 ---------- */
var DONUT_COLORS = { "浪浪救援":"#2e7d5b", "野生保育":"#f2a541", "海洋保育":"#3d8fa8",
                     "寵物照護":"#e07a2f", "法規教育":"#7fb069" };
function deltaHtml(cur, prev){
  if(!prev) return '<span class="kpi-delta up">— 與前期比較</span>';
  var pct = (cur - prev) / prev * 100;
  var up = pct >= 0;
  return '<span class="kpi-delta ' + (up ? "up" : "down") + '">' +
    (up ? "▲" : "▼") + " " + Math.abs(pct).toFixed(1) + "%</span> " +
    '<span class="kpi-sub">較前 ' + state.dash.range + " 天</span>";
}
function renderKpis(){
  var cur = rangeSlice(0), prev = rangeSlice(state.dash.range);
  var reps = filteredReports();
  var pending = reps.filter(function(r){ return r.status === "待處理"; }).length;
  var kpis = [
    { label:"👁 總瀏覽", value:sumMetric(cur,"views"), prev:sumMetric(prev,"views"), color:"#2e7d5b" },
    { label:"📖 文章閱讀", value:sumMetric(cur,"reads"), prev:sumMetric(prev,"reads"), color:"#f2a541" },
    { label:"🚨 通報案件", value:reps.length, prev:prevFilteredReportCount(), color:"#e07a2f",
      sub:"其中待處理 " + pending + " 件" },
    { label:"🙋 活動報名", value:sumMetric(cur,"signups") + state.signups.length,
      prev:sumMetric(prev,"signups"), color:"#3d8fa8" },
    { label:"🏠 領養諮詢", value:sumMetric(cur,"consults"), prev:sumMetric(prev,"consults"), color:"#7fb069" }
  ];
  $("#kpiGrid").innerHTML = kpis.map(function(k, i){
    return '<div class="kpi" style="--kpi-color:' + k.color + '">' +
      '<div class="kpi-label">' + k.label + '</div>' +
      '<div class="kpi-value" data-kpi="' + i + '">0</div>' +
      "<div>" + deltaHtml(k.value, k.prev) + "</div>" +
      (k.sub ? '<div class="kpi-sub">' + esc(k.sub) + "</div>" : "") + "</div>";
  }).join("");
  kpis.forEach(function(k, i){
    countUp($('[data-kpi="' + i + '"]'), k.value, 900);
  });
}

function renderLineChart(){
  var days = rangeSlice(0);
  var W = 920, H = 320, padL = 58, padR = 18, padT = 18, padB = 38;
  var iw = W - padL - padR, ih = H - padT - padB;
  var vals = days.map(function(d){
    return { label:d.label, views:d.views * dayFactor(d), reads:d.reads * dayFactor(d) };
  });
  var max = 0;
  vals.forEach(function(v){
    if(state.lineSeries.views) max = Math.max(max, v.views);
    if(state.lineSeries.reads) max = Math.max(max, v.reads);
  });
  max = max * 1.12 || 1;
  function X(i){ return padL + (vals.length === 1 ? iw / 2 : i / (vals.length - 1) * iw); }
  function Y(v){ return padT + ih - v / max * ih; }
  function path(key){
    return vals.map(function(v, i){ return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v[key]).toFixed(1); }).join(" ");
  }
  var grid = "", labels = "";
  for(var g = 0; g <= 4; g++){
    var gy = padT + ih * g / 4, gv = max * (1 - g / 4);
    grid += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy +
      '" stroke="#eee2c8" stroke-width="1"/>' +
      '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="12" fill="#68766b">' +
      fmt(gv) + "</text>";
  }
  var step = Math.max(1, Math.ceil(vals.length / 8));
  vals.forEach(function(v, i){
    if(i % step === 0 || i === vals.length - 1)
      labels += '<text x="' + X(i) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="#68766b">' + v.label + "</text>";
  });
  var area = state.lineSeries.views
    ? '<path d="' + path("views") + " L" + X(vals.length - 1) + " " + (padT + ih) +
      " L" + X(0) + " " + (padT + ih) + ' Z" fill="rgba(46,125,91,.14)"/>'
    : "";
  var lines = "";
  if(state.lineSeries.views)
    lines += '<path d="' + path("views") + '" fill="none" stroke="#2e7d5b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  if(state.lineSeries.reads)
    lines += '<path d="' + path("reads") + '" fill="none" stroke="#f2a541" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  var svg = $("#lineChart");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.innerHTML = grid + area + lines + labels +
    '<line id="crosshair" y1="' + padT + '" y2="' + (padT + ih) + '" stroke="#b9a888" stroke-dasharray="4 4" hidden/>' +
    '<circle id="dotViews" r="5.5" fill="#2e7d5b" stroke="#fff" stroke-width="2" hidden/>' +
    '<circle id="dotReads" r="5.5" fill="#f2a541" stroke="#fff" stroke-width="2" hidden/>' +
    '<rect id="hoverZone" x="' + padL + '" y="' + padT + '" width="' + iw + '" height="' + ih + '" fill="transparent"/>';
  var tip = $("#lineTooltip"), zone = $("#hoverZone", svg);
  zone.addEventListener("mousemove", function(ev){
    var rect = svg.getBoundingClientRect();
    var mx = (ev.clientX - rect.left) / rect.width * W;
    var i = Math.round((mx - padL) / iw * (vals.length - 1));
    i = Math.max(0, Math.min(vals.length - 1, i));
    var v = vals[i], cx = X(i);
    var ch = $("#crosshair", svg);
    ch.setAttribute("x1", cx); ch.setAttribute("x2", cx); ch.removeAttribute("hidden");
    [["#dotViews", v.views, state.lineSeries.views], ["#dotReads", v.reads, state.lineSeries.reads]]
      .forEach(function(cfg){
        var dot = $(cfg[0], svg);
        if(cfg[2]){ dot.setAttribute("cx", cx); dot.setAttribute("cy", Y(cfg[1])); dot.removeAttribute("hidden"); }
        else dot.setAttribute("hidden", "");
      });
    tip.innerHTML = "<b>" + v.label + "</b>" +
      (state.lineSeries.views ? "<br>👁 總瀏覽 " + fmt(v.views) : "") +
      (state.lineSeries.reads ? "<br>📖 文章閱讀 " + fmt(v.reads) : "");
    tip.style.left = (cx / W * 100) + "%";
    tip.style.top = (Math.min(Y(v.views), Y(v.reads)) / H * 100) + "%";
    tip.hidden = false;
  });
  zone.addEventListener("mouseleave", function(){
    tip.hidden = true;
    ["#crosshair", "#dotViews", "#dotReads"].forEach(function(s){ $(s, svg).setAttribute("hidden", ""); });
  });
  $$("#lineLegend .legend-item").forEach(function(btn){
    btn.classList.toggle("active", !!state.lineSeries[btn.getAttribute("data-series")]);
    btn.setAttribute("aria-pressed", !!state.lineSeries[btn.getAttribute("data-series")]);
  });
}

function renderDonut(){
  var days = rangeSlice(0);
  var totals = {}, grand = 0;
  ARTICLE_CATS.forEach(function(c){
    totals[c] = days.reduce(function(s, d){
      var f = state.dash.channel === "all" ? 1 : d.ch[state.dash.channel];
      return s + d.reads * d.cat[c] * f;
    }, 0);
    grand += totals[c];
  });
  var R = 78, C = 2 * Math.PI * R, offset = 0, segs = "";
  ARTICLE_CATS.forEach(function(c){
    var frac = grand ? totals[c] / grand : 0;
    var dim = state.dash.category !== "all" && state.dash.category !== c;
    segs += '<circle class="donut-seg" data-cat="' + c + '" cx="100" cy="100" r="' + R +
      '" fill="none" stroke="' + DONUT_COLORS[c] + '" stroke-width="30" ' +
      'stroke-dasharray="' + (frac * C).toFixed(2) + " " + C.toFixed(2) + '" ' +
      'stroke-dashoffset="' + (-offset * C).toFixed(2) + '" ' +
      'transform="rotate(-90 100 100)" opacity="' + (dim ? 0.25 : 1) + '"><title>' +
      c + " " + (frac * 100).toFixed(1) + "%</title></circle>";
    offset += frac;
  });
  $("#donutChart").innerHTML = segs;
  function setCenter(cat){
    var frac = grand ? totals[cat] / grand : 0;
    $("#donutCenter").innerHTML = "<b>" + (frac * 100).toFixed(1) + "%</b><span>" + esc(cat) +
      "<br>" + fmt(totals[cat]) + " 次閱讀</span>";
  }
  setCenter(state.dash.category === "all" ? "浪浪救援" : state.dash.category);
  $("#donutLegend").innerHTML = ARTICLE_CATS.map(function(c){
    var frac = grand ? totals[c] / grand : 0;
    return '<li data-cat="' + c + '" tabindex="0"><i class="swatch" style="background:' +
      DONUT_COLORS[c] + '"></i>' + c + '<span class="pct">' + (frac * 100).toFixed(1) + "%</span></li>";
  }).join("");
  function bindHover(el){
    var cat = el.getAttribute("data-cat");
    el.addEventListener("mouseenter", function(){
      setCenter(cat);
      $$("#donutChart .donut-seg").forEach(function(s){
        s.setAttribute("stroke-width", s.getAttribute("data-cat") === cat ? 38 : 30);
      });
    });
    el.addEventListener("mouseleave", function(){
      $$("#donutChart .donut-seg").forEach(function(s){ s.setAttribute("stroke-width", 30); });
    });
    el.addEventListener("focus", function(){ setCenter(cat); });
  }
  $$("#donutChart .donut-seg").forEach(bindHover);
  $$("#donutLegend li").forEach(bindHover);
}

function renderBarChart(){
  var days = rangeSlice(0);
  var weeks = [];
  for(var i = 0; i < days.length; i += 7){
    var chunk = days.slice(i, i + 7);
    weeks.push({
      label: chunk[0].label + " 週",
      reports: chunk.reduce(function(s, d){ return s + d.reports * dayFactor(d); }, 0),
      adoptions: chunk.reduce(function(s, d){ return s + d.adoptions * dayFactor(d); }, 0)
    });
  }
  if(weeks.length > 13) weeks = weeks.slice(-13);
  var W = 560, H = 300, padL = 44, padB = 42, padT = 16;
  var iw = W - padL - 12, ih = H - padT - padB;
  var max = Math.max.apply(null, weeks.map(function(w){ return Math.max(w.reports, w.adoptions); })) * 1.15 || 1;
  var groupW = iw / weeks.length, barW = Math.min(20, groupW * 0.32);
  var out = "";
  for(var g = 0; g <= 4; g++){
    var gy = padT + ih * g / 4;
    out += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - 12) + '" y2="' + gy + '" stroke="#eee2c8"/>' +
      '<text x="' + (padL - 7) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11" fill="#68766b">' +
      fmt(max * (1 - g / 4)) + "</text>";
  }
  weeks.forEach(function(w, i){
    var cx = padL + groupW * i + groupW / 2;
    [["reports", "#e07a2f", -barW - 2], ["adoptions", "#2e7d5b", 2]].forEach(function(cfg){
      var h = w[cfg[0]] / max * ih;
      out += '<rect class="bar-rect" data-week="' + i + '" x="' + (cx + cfg[2]) + '" y="' + (padT + ih - h) +
        '" width="' + barW + '" height="' + h + '" rx="5" fill="' + cfg[1] + '"><title>' +
        w.label + "</title></rect>";
    });
    if(weeks.length <= 8 || i % 2 === 0)
      out += '<text x="' + cx + '" y="' + (H - 22) + '" text-anchor="middle" font-size="11" fill="#68766b">' +
        w.label + "</text>";
  });
  var svg = $("#barChart");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.innerHTML = out;
  var tip = $("#barTooltip");
  $$("#barChart .bar-rect").forEach(function(rect){
    rect.addEventListener("mouseenter", function(){
      var w = weeks[parseInt(rect.getAttribute("data-week"), 10)];
      var box = $("#barChartBox").getBoundingClientRect();
      var r = rect.getBoundingClientRect();
      tip.innerHTML = "<b>" + w.label + "</b><br>🚨 通報 " + fmt(w.reports) + " 件<br>🏠 送養 " + fmt(w.adoptions) + " 件";
      tip.style.left = ((r.left + r.width / 2 - box.left) / box.width * 100) + "%";
      tip.style.top = ((r.top - box.top) / box.height * 100) + "%";
      tip.hidden = false;
    });
    rect.addEventListener("mouseleave", function(){ tip.hidden = true; });
  });
}

function renderHeatmap(){
  var dayNames = ["週一", "週二", "週三", "週四", "週五", "週六", "週日"];
  var slots = ["0–4時", "4–8時", "8–12時", "12–16時", "16–20時", "20–24時"];
  var scale = state.dash.range / 30;
  if(state.dash.channel !== "all")
    scale *= { search: 0.45, social: 0.35, direct: 0.2 }[state.dash.channel];
  if(state.dash.category !== "all")
    scale *= { "浪浪救援": .3, "野生保育": .24, "海洋保育": .18, "寵物照護": .17, "法規教育": .11 }[state.dash.category] * 2.2;
  var max = 0;
  HEAT.forEach(function(r){ r.forEach(function(v){ max = Math.max(max, v); }); });
  var html = '<span class="hm-label"></span>' + slots.map(function(s){
    return '<span class="hm-label">' + s + "</span>";
  }).join("");
  HEAT.forEach(function(row, d){
    html += '<span class="hm-label">' + dayNames[d] + "</span>";
    row.forEach(function(v, h){
      var shown = Math.round(v * scale * 10);
      var level = Math.min(4, Math.floor(v / max * 5));
      html += '<div class="hm-cell heat-' + level + '" title="' + dayNames[d] + " " + slots[h] +
        "：約 " + fmt(shown) + ' 次造訪"></div>';
    });
  });
  $("#heatmap").innerHTML = html;
}

function renderGoals(){
  var cur = rangeSlice(0);
  var goals = [
    { name:"年度送養目標", icon:"🏠", done: 6120 + Math.round(sumMetric(cur, "adoptions")), total: 8000, unit:"隻" },
    { name:"志工招募目標", icon:"🙋", done: 2740 + state.signups.length * 3, total: 3600, unit:"人" },
    { name:"知識文章發布", icon:"📚", done: 372 + state.articles.length, total: 500, unit:"篇" }
  ];
  var R = 36, C = 2 * Math.PI * R;
  $("#goalList").innerHTML = goals.map(function(g){
    var pct = Math.min(100, g.done / g.total * 100);
    return '<div class="goal"><div class="goal-ring">' +
      '<svg width="86" height="86" viewBox="0 0 86 86">' +
      '<circle class="ring-bg" cx="43" cy="43" r="' + R + '" fill="none" stroke-width="9"/>' +
      '<circle class="ring-fg" cx="43" cy="43" r="' + R + '" fill="none" stroke-width="9" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct / 100)).toFixed(1) + '"/></svg>' +
      "<b>" + pct.toFixed(0) + '%</b></div><div class="goal-info"><h4>' + g.icon + " " + g.name + "</h4>" +
      "<p>" + fmt(g.done) + " / " + fmt(g.total) + " " + g.unit + "（還差 " + fmt(Math.max(0, g.total - g.done)) + " " + g.unit + "）</p>" +
      '<div class="goal-bar"><div style="width:' + pct + '%"></div></div></div></div>';
  }).join("");
}

/* 即時動態（模擬） */
var FEED_TEMPLATES = [
  ["📖", "有讀者正在閱讀〈TNR 是什麼？〉"],
  ["🚨", "新通報：浪貓需要醫療協助（臺中市）"],
  ["🏠", "領養諮詢完成：米克斯犬「小黃」找到新家"],
  ["🙋", "新志工完成報名：週末收容所志工日"],
  ["❤️", "文章被收藏：〈臺灣黑熊的回家路〉"],
  ["🧠", "有訪客完成知識測驗，獲得 5 / 5 分"],
  ["🐢", "海龜擱淺通報已轉交海巡單位處理"],
  ["📖", "有讀者正在閱讀〈海龜的眼淚〉"],
  ["🚨", "新通報：浪犬在公園徘徊（高雄市）"],
  ["🎉", "本週送養成功突破 60 隻！"]
];
function pushFeed(){
  var item = FEED_TEMPLATES[state.feedIdx % FEED_TEMPLATES.length];
  state.feedIdx += 1;
  var now = new Date();
  var time = now.toTimeString().slice(0, 8);
  var li = document.createElement("li");
  li.innerHTML = '<span class="feed-icon" aria-hidden="true">' + item[0] + "</span><span>" +
    esc(item[1]) + "</span><time>" + time + "</time>";
  var feed = $("#liveFeed");
  feed.insertBefore(li, feed.firstChild);
  while(feed.children.length > 7) feed.removeChild(feed.lastChild);
}
function startLive(){
  stopLive();
  if(!$("#liveFeed").children.length){ pushFeed(); pushFeed(); pushFeed(); }
  var onlineRnd = mulberry32(99 + state.feedIdx);
  function tickOnline(){
    var base = 128 + Math.round(Math.sin(Date.now() / 45000) * 36 + onlineRnd() * 22);
    $("#onlineCount").textContent = fmt(base);
  }
  tickOnline();
  state.onlineTimer = setInterval(tickOnline, 4000);
  state.feedTimer = setInterval(function(){ if(!state.feedPaused) pushFeed(); }, 3800);
}
function stopLive(){
  if(state.feedTimer) clearInterval(state.feedTimer);
  if(state.onlineTimer) clearInterval(state.onlineTimer);
  state.feedTimer = state.onlineTimer = null;
}

function renderDashboard(){
  renderKpis();
  renderLineChart();
  renderDonut();
  renderBarChart();
  renderHeatmap();
  renderGoals();
  renderReportTable();
  updatePendingBadge();
}

/* ---------- 通報管理表格 ---------- */
var URGENCY_RANK = { "非常緊急": 3, "緊急": 2, "一般": 1 };
function visibleReports(){
  var kw = ($("#reportSearch") ? $("#reportSearch").value : "").trim().toLowerCase();
  var list = filteredReports().filter(function(r){
    if(!kw) return true;
    return (r.id + r.type + r.place + r.desc + r.status).toLowerCase().indexOf(kw) >= 0;
  });
  var key = state.reportSort.key, dir = state.reportSort.dir;
  list.sort(function(a, b){
    var va = key === "urgency" ? URGENCY_RANK[a.urgency] : a[key];
    var vb = key === "urgency" ? URGENCY_RANK[b.urgency] : b[key];
    return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
  });
  return list;
}
function renderReportTable(){
  var tbody = $("#reportTable tbody");
  if(!tbody) return;
  var list = visibleReports();
  $("#reportTableNote").textContent = "目前顯示近 " + state.dash.range + " 天" +
    (state.dash.category === "all" ? "" : "「" + state.dash.category + "」分類") +
    "共 " + list.length + " 件（含前台送出的通報）。在儀表板切換日期／分類，這裡會同步更新。";
  tbody.innerHTML = list.length ? list.map(function(r){
    var opts = ["待處理", "處理中", "已結案"].map(function(s){
      return '<option' + (r.status === s ? " selected" : "") + ">" + s + "</option>";
    }).join("");
    return "<tr><td>" + esc(r.id) + (r.source === "前台通報" ? ' <span class="src-tag">前台</span>' : "") +
      "</td><td>" + esc(r.date) + "</td><td>" + esc(r.type) + "</td><td>" + esc(r.place) +
      "</td><td>" + esc(r.desc) + '</td><td class="urgency urgency-' + esc(r.urgency) + '">' + esc(r.urgency) +
      '</td><td><select class="status-select status-' + esc(r.status) + '" data-status-for="' + esc(r.id) +
      '" aria-label="案件 ' + esc(r.id) + ' 狀態">' + opts + "</select></td></tr>";
  }).join("") : '<tr><td colspan="7">沒有符合條件的案件 🐾</td></tr>';
  $$("#reportTable [data-status-for]").forEach(function(sel){
    sel.addEventListener("change", function(){
      setReportStatus(sel.getAttribute("data-status-for"), sel.value);
    });
  });
}
function setReportStatus(id, status){
  var user = state.userReports.filter(function(r){ return r.id === id; })[0];
  if(user){ user.status = status; save("paw_reports", state.userReports); }
  else { state.seedStatus[id] = status; save("paw_seed_status", state.seedStatus); }
  toast("案件 " + id + " 已更新為「" + status + "」");
  renderKpis();
  renderReportTable();
  updatePendingBadge();
}
function exportCsv(){
  var rows = [["編號", "日期", "類型", "分類", "地點", "描述", "緊急度", "狀態", "來源"]];
  visibleReports().forEach(function(r){
    rows.push([r.id, r.date, r.type, r.cat, r.place, r.desc, r.urgency, r.status, r.source]);
  });
  var csv = "﻿" + rows.map(function(row){
    return row.map(function(cell){
      return '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"';
    }).join(",");
  }).join("\r\n");
  var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "通報案件_" + new Date().toISOString().slice(0, 10) + ".csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 2000);
  toast("⬇ CSV 已匯出（" + (rows.length - 1) + " 件案件）");
}

/* ---------- 內容管理 ---------- */
function renderContentTable(){
  var tbody = $("#contentTable tbody");
  tbody.innerHTML = state.articles.map(function(a){
    return "<tr><td><b>" + esc(a.title) + "</b></td><td>" + esc(a.cat) + "</td><td>" + esc(a.date) +
      "</td><td>" + fmt(a.views) + '</td><td><div class="row-actions">' +
      '<button type="button" class="btn btn-small btn-ghost" data-edit="' + esc(a.id) + '">✏️ 編輯</button>' +
      '<button type="button" class="btn btn-small btn-ghost btn-danger-ghost" data-del="' + esc(a.id) + '">🗑 刪除</button>' +
      "</div></td></tr>";
  }).join("");
  $$("#contentTable [data-edit]").forEach(function(btn){
    btn.addEventListener("click", function(){ openArticleForm(btn.getAttribute("data-edit")); });
  });
  $$("#contentTable [data-del]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = btn.getAttribute("data-del");
      var a = state.articles.filter(function(x){ return x.id === id; })[0];
      if(!a || !window.confirm("確定要刪除〈" + a.title + "〉嗎？前台會立即下架。")) return;
      state.articles = state.articles.filter(function(x){ return x.id !== id; });
      persistArticles(); renderContentTable(); renderArticles();
      toast("🗑 文章已刪除，前台已同步");
    });
  });
}
function openArticleForm(id){
  var a = id ? state.articles.filter(function(x){ return x.id === id; })[0] : null;
  $("#editTitle").textContent = a ? "編輯文章" : "新增文章";
  $("#artId").value = a ? a.id : "";
  $("#artTitle").value = a ? a.title : "";
  $("#artCat").value = a ? a.cat : "浪浪救援";
  $("#artDate").value = a ? a.date : new Date().toISOString().slice(0, 10);
  $("#artExcerpt").value = a ? a.excerpt : "";
  $("#artImg").value = a ? a.img : "";
  $("#artBody").value = a ? a.body : "";
  $("#artError").hidden = true;
  $("#editBackdrop").hidden = false;
  $("#artTitle").focus();
}
function closeArticleForm(){ $("#editBackdrop").hidden = true; }
function handleArticleSubmit(ev){
  ev.preventDefault();
  var title = $("#artTitle").value.trim(), excerpt = $("#artExcerpt").value.trim(),
      body = $("#artBody").value.trim(), date = $("#artDate").value,
      img = $("#artImg").value.trim(), err = $("#artError");
  var problem = "";
  if(title.length < 4) problem = "標題至少需要 4 個字。";
  else if(!excerpt) problem = "請填寫文章摘要。";
  else if(body.length < 30) problem = "內文至少需要 30 個字。";
  else if(!date) problem = "請選擇發布日期。";
  else if(img && !/^https:\/\//.test(img)) problem = "封面圖片網址需以 https:// 開頭（或留空使用預設圖）。";
  if(problem){ err.textContent = "⚠️ " + problem; err.hidden = false; return; }
  var id = $("#artId").value;
  if(id){
    var a = state.articles.filter(function(x){ return x.id === id; })[0];
    if(a){
      a.title = title; a.cat = $("#artCat").value; a.date = date;
      a.excerpt = excerpt; a.body = body; a.img = img || FALLBACK_IMG;
      a.alt = a.alt || title;
    }
    toast("✅ 文章已更新，前台立即同步");
  } else {
    state.articles.unshift({
      id: "a" + Date.now().toString(36), title: title, cat: $("#artCat").value,
      date: date, excerpt: excerpt, body: body, img: img || IMG.rescueFeed,
      alt: title, views: 0, readMins: Math.max(2, Math.round(body.length / 350))
    });
    toast("🎉 新文章已發布到前台知識專欄");
  }
  persistArticles();
  closeArticleForm();
  renderContentTable();
  renderArticles();
}

/* ---------- 後台導覽 / 登入 ---------- */
var PANEL_TITLES = { dashboard:"📊 數據儀表板", content:"📝 內容管理", reports:"🚨 通報管理" };
function showPanel(name){
  ["dashboard", "content", "reports"].forEach(function(p){
    $("#panel-" + p).hidden = p !== name;
  });
  $$(".side-link[data-panel]").forEach(function(btn){
    btn.classList.toggle("active", btn.getAttribute("data-panel") === name);
  });
  $("#adminTitle").textContent = PANEL_TITLES[name];
  $("#adminSidebar").classList.remove("open");
  if(name === "dashboard") renderDashboard();
  if(name === "content") renderContentTable();
  if(name === "reports") renderReportTable();
}
function enterAdmin(){
  $("#frontView").hidden = true;
  $("#adminView").hidden = false;
  window.scrollTo(0, 0);
  var loggedIn = false;
  try{ loggedIn = sessionStorage.getItem("paw_admin") === "1"; }catch(e){}
  $("#loginWrap").hidden = loggedIn;
  $("#adminShell").hidden = !loggedIn;
  if(loggedIn){ showPanel("dashboard"); startLive(); }
  else $("#loginUser").focus();
}
function exitAdmin(){
  stopLive();
  $("#adminView").hidden = true;
  $("#frontView").hidden = false;
  window.scrollTo(0, 0);
  renderArticles();
}
function handleLogin(ev){
  ev.preventDefault();
  var u = $("#loginUser").value.trim(), p = $("#loginPass").value;
  if(u === "admin" && p === "paw2026"){
    try{ sessionStorage.setItem("paw_admin", "1"); }catch(e){}
    $("#loginError").hidden = true;
    $("#loginWrap").hidden = true;
    $("#adminShell").hidden = false;
    showPanel("dashboard");
    startLive();
    toast("👋 歡迎回來，管理者！");
  } else {
    $("#loginError").hidden = false;
    $("#loginPass").value = "";
    $("#loginPass").focus();
  }
}

/* ---------- 初始化 ---------- */
function init(){
  /* 進入網站一律不跳出任何表單視窗 */
  closeArticleForm();
  closeReader();
  window.addEventListener("pageshow", function(){
    closeArticleForm();
    closeReader();
  });

  /* 頁尾圖片來源 */
  $("#creditList").innerHTML = CREDITS.map(function(c){
    return '<li><a href="' + esc(c[1]) + '" target="_blank" rel="noopener">' + esc(c[0]) + "</a></li>";
  }).join("");

  renderArticles();
  renderSpecies();
  renderStepper();
  renderQuiz();
  renderEvents();
  animateHeroStats();
  updatePendingBadge();

  /* 導覽 */
  $("#navToggle").addEventListener("click", function(){
    var open = $("#navLinks").classList.toggle("open");
    this.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach(function(a){
    a.addEventListener("click", function(){ $("#navLinks").classList.remove("open"); });
  });

  /* 文章工具列 */
  $("#articleSearch").addEventListener("input", renderArticles);
  $("#articleSort").addEventListener("change", renderArticles);
  $("#favOnly").addEventListener("change", renderArticles);
  $("#readerClose").addEventListener("click", closeReader);
  $("#readerBackdrop").addEventListener("click", function(ev){
    if(ev.target === this) closeReader();
  });

  /* 步驟 */
  $("#stepPrev").addEventListener("click", function(){
    if(state.step > 0){ state.step -= 1; renderStepper(); }
  });
  $("#stepNext").addEventListener("click", function(){
    if(state.step < RESCUE_STEPS.length - 1){ state.step += 1; renderStepper(); }
    else toast("🎉 你已學會完整的救援流程，謝謝你守護牠們！");
  });

  /* 通報表單 */
  $("#reportForm").addEventListener("submit", handleReportSubmit);

  /* 後台入口 / 登入 / 登出 */
  $("#openAdminBtn").addEventListener("click", enterAdmin);
  $("#backToFrontFromLogin").addEventListener("click", exitAdmin);
  $("#backToFrontBtn").addEventListener("click", exitAdmin);
  $("#loginForm").addEventListener("submit", handleLogin);
  $("#logoutBtn").addEventListener("click", function(){
    try{ sessionStorage.removeItem("paw_admin"); }catch(e){}
    exitAdmin();
    toast("已登出後台");
  });
  $("#sidebarToggle").addEventListener("click", function(){
    var open = $("#adminSidebar").classList.toggle("open");
    this.setAttribute("aria-expanded", open);
  });
  $$(".side-link[data-panel]").forEach(function(btn){
    btn.addEventListener("click", function(){ showPanel(btn.getAttribute("data-panel")); });
  });

  /* 儀表板控制 */
  $$("#rangeSeg button").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.dash.range = parseInt(btn.getAttribute("data-range"), 10);
      $$("#rangeSeg button").forEach(function(b){ b.classList.toggle("active", b === btn); });
      renderDashboard();
    });
  });
  $("#dashCategory").addEventListener("change", function(){
    state.dash.category = this.value; renderDashboard();
  });
  $("#dashChannel").addEventListener("change", function(){
    state.dash.channel = this.value; renderDashboard();
  });
  $$("#lineLegend .legend-item").forEach(function(btn){
    btn.addEventListener("click", function(){
      var key = btn.getAttribute("data-series");
      var other = key === "views" ? "reads" : "views";
      if(state.lineSeries[key] && !state.lineSeries[other]){
        toast("至少保留一條曲線喔 📈", true); return;
      }
      state.lineSeries[key] = !state.lineSeries[key];
      renderLineChart();
    });
  });
  $("#feedToggle").addEventListener("click", function(){
    state.feedPaused = !state.feedPaused;
    this.textContent = state.feedPaused ? "▶ 繼續" : "⏸ 暫停";
    this.setAttribute("aria-pressed", state.feedPaused);
  });

  /* 通報表格 */
  $("#reportSearch").addEventListener("input", renderReportTable);
  $$("#reportTable .th-sort").forEach(function(btn){
    btn.addEventListener("click", function(){
      var key = btn.getAttribute("data-sort");
      if(state.reportSort.key === key) state.reportSort.dir *= -1;
      else state.reportSort = { key: key, dir: 1 };
      renderReportTable();
    });
  });
  $("#exportCsvBtn").addEventListener("click", exportCsv);

  /* 內容管理 */
  $("#newArticleBtn").addEventListener("click", function(){ openArticleForm(null); });
  $("#resetArticlesBtn").addEventListener("click", function(){
    if(!window.confirm("確定要重置為預設文章嗎？自訂新增／編輯的內容將被清除。")) return;
    state.articles = JSON.parse(JSON.stringify(DEFAULT_ARTICLES));
    persistArticles(); renderContentTable(); renderArticles();
    toast("↺ 已重置為預設文章");
  });
  $("#articleForm").addEventListener("submit", handleArticleSubmit);
  $("#editClose").addEventListener("click", closeArticleForm);
  $("#editCancel").addEventListener("click", closeArticleForm);
  $("#editBackdrop").addEventListener("click", function(ev){
    if(ev.target === this) closeArticleForm();
  });

  /* Esc 關閉 modal */
  document.addEventListener("keydown", function(ev){
    if(ev.key === "Escape"){ closeReader(); closeArticleForm(); }
  });
}
document.addEventListener("DOMContentLoaded", init);
