// ============================================
//  沖繩之旅 2026 — Main Script
// ============================================

// --- Trip Data ---
const tripData = {
    targetDate: new Date('2026-06-10T06:45:00+08:00').getTime(),

    travelTips: [
        { icon: 'fa-wifi', title: '網路通訊', desc: '建議出發前開通原號漫遊，或購買 eSIM/實體網卡。多數飯店與購物中心皆有提供免費 Wi-Fi。' },
        { icon: 'fa-yen-sign', title: '貨幣與支付', desc: '除準備充足日幣現金（拉麵機、鄉下小店、投幣停車場必備）外，建議將 Suica 綁定 Apple Pay，或攜帶高回饋信用卡 (JCB/Mastercard 在日本最通用)。' },
        { icon: 'fa-plug', title: '電壓插座', desc: '日本電壓為 100V，插座與台灣完全相同（雙平腳 Type A），手機與相機充電器可直接使用，無需轉接頭。' }
    ],

    flights: [
        {
            group: 'Stan組 (A車)', airline: '長榮航空 EVA Air', badgeClass: 'flight-badge-eva',
            flightNoGo: 'BR112', dateGo: '2026/6/10', timeGoOut: '06:45', timeGoIn: '09:15',
            flightNoBack: 'BR185', dateBack: '2026/6/13', timeBackOut: '19:55', timeBackIn: '20:30'
        },
        {
            group: 'David組 (B車)', airline: '星宇航空 STARLUX', badgeClass: 'flight-badge-starlux',
            flightNoGo: 'JX870', dateGo: '2026/6/10', timeGoOut: '12:00', timeGoIn: '14:40',
            flightNoBack: 'JX871', dateBack: '2026/6/13', timeBackOut: '15:50', timeBackIn: '16:25'
        }
    ],

    accommodations: [
        {
            title: '沖繩喜璃癒志海灘度假海洋Spa飯店',
            enTitle: 'Okinawa Kariyushi Beach Resort Ocean Spa',
            date: '6/10 - 6/13 (3晚)', rooms: '全體入住 (6大2小)',
            roomType: '🌊 海景豪華雙床房 (含陽台)',
            breakfast: '🥞 包含每日豐盛自助式早餐',
            image: 'images/resort_cover.png',
            mapLink: 'https://maps.app.goo.gl/WBvCrD6tHTafCVWd7',
            features: [
                { text: '巨大戶外泳池', icon: 'fa-water', color: 'blue' },
                { text: '專屬私人沙灘', icon: 'fa-umbrella-beach', color: 'green' },
                { text: '海景露天風呂', icon: 'fa-hot-tub-person', color: 'amber' },
                { text: '附設便利商店', icon: 'fa-store', color: 'rose' }
            ],
            desc: '這是一間被蔚藍海洋與翠綠森林環繞的大型海景度假村！擁有超豐富的兒童水上遊樂設施，晚上還能在露天風呂泡湯看星星，絕對是大人放鬆、小孩放電的完美度假天堂！'
        }
    ],

    carRentals: [
        {
            company: 'Universe 租車 (那霸空港店)',
            address: '沖縄県豊見城市伊良波518-1',
            note: '抵達後建議直接搭乘計程車前往，索取收據可報帳。',
            warning: '未租借ETC，上高速公路請走「一般」車道抽券現金繳費。',
            mapLink: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'
        }
    ],

    drivingGuide: [
        {
            title: '交通規則與駕駛習慣',
            icon: 'fa-triangle-exclamation',
            iconBg: 'icon-bg-rose',
            rules: [
                { title: '靠左行駛（右駕）', color: 'text-rose', icon: 'fa-arrow-left-long', desc: '日本是右駕國家，與台灣完全相反。方向燈在右手邊、雨刷在左手邊（台灣駕駛剛上路常會不小心把方向燈打成雨刷）。口訣：「左轉拐小彎，右轉拐大彎」。' },
                { title: '絕對禮讓行人', color: 'text-sky', icon: 'fa-person-walking', desc: '在無號誌的斑馬線或路口轉彎時，只要有行人要過馬路，車輛必須完全停止，等行人通過後才能行駛。' },
                { title: '紅燈絕對不可轉彎', color: 'text-amber', icon: 'fa-traffic-light', desc: '日本沒有紅燈右轉（或左轉）的規定。遇到紅燈必須完全停下，除非有「綠色箭頭」號誌亮起，才能朝箭頭方向行駛。' },
                { title: '「止まれ」（暫停）標誌', color: 'text-rose', icon: 'fa-hand', desc: '看到倒三角形的紅色「止まれ」標誌或是經過鐵路平交道時，一定要「<span class="highlight">完全煞停 3 秒鐘</span>」，左右確認無車後才能再開，否則會被視為違規並處以高額罰款。' },
                { title: '嚴禁酒駕與滑手機', color: 'text-violet', icon: 'fa-mobile-screen', desc: '日本對酒駕是零容忍，同車乘客也會連帶受罰。行車期間即使只是手持手機觀看也是違法的，若要設定導航請務必先停車。' },
                { title: '兒童安全座椅', color: 'text-emerald', icon: 'fa-child-reaching', desc: '日本法律規定 6 歲以下兒童<span class="highlight">必須使用兒童安全座椅</span>，預約租車時務必一併租借。' }
            ]
        },
        {
            title: '沖繩特有的道路狀況',
            icon: 'fa-cloud-rain',
            iconBg: 'icon-bg-sky',
            rules: [
                { title: '路面容易打滑（雨天特別危險）', color: 'text-sky', icon: 'fa-droplet', desc: '沖繩的柏油路面因為含有當地的珊瑚礁石灰岩成分，只要一下雨就會變得非常濕滑，千萬不要急煞或開快車。' },
                { title: '高速公路速限較低', color: 'text-emerald', icon: 'fa-gauge-high', desc: '日本本土高速公路速限通常為100km/h，但沖繩的高速公路最高速限僅為 <span class="highlight">80km/h</span>，一般道路則多為 40-60km/h，請勿超速。' },
                { title: '注意「巴士專用道」管制', color: 'text-amber', icon: 'fa-bus', desc: '那霸市區（如國道58號線、國際通）在平日的上下班尖峰時間（07:30-09:00、17:30-19:00）最外側車道會改為巴士專用道。誤闖會被開罰，這段時間請避開最左側塗有綠色標線的車道。' },
                { title: '國際通週日封街（步行者天國）', color: 'text-rose', icon: 'fa-street-view', desc: '每逢星期日 12:00～18:00，那霸市最熱鬧的「國際通」全面禁止一般車輛通行。若週日要去國際通，請將車輛停在周邊外圍的停車場。' }
            ]
        },
        {
            title: '租車與保險建議',
            icon: 'fa-shield-halved',
            iconBg: 'icon-bg-emerald',
            rules: [
                { title: '保險強烈建議「保到滿」', color: 'text-emerald', icon: 'fa-file-contract', desc: '出國人生地不熟，強烈建議購買最高級別的全險（包含 CDW 免責補償險與 NOC 營業損失賠償）。只要發生擦撞，即使是自己去刮到牆壁，有了這兩個保險幾乎都不用自掏腰包賠償。' },
                { title: '發生事故「無論多小都要報警」', color: 'text-rose', icon: 'fa-phone-volume', desc: '就算只是輕微擦到保險桿、甚至自己刮到樹枝，都必須馬上打 110 報警並通知租車公司。如果沒有報警取得「事故證明」，保險公司是<span class="highlight">絕對不會理賠的</span>。' },
                { title: '本次專案享免加滿油還車', color: 'text-amber', icon: 'fa-gas-pump', desc: '本次專屬行程享有「<span class="highlight">免加滿油還車</span>」的特別福利，還車時不需要四處尋找加油站！若旅途中油量不足需要自行加油，請尋找紅色油槍的「一般汽油 / レギュラー (Regular)」添加即可。' }
            ]
        },
        {
            title: '導航與停車',
            icon: 'fa-map-location-dot',
            iconBg: 'icon-bg-amber',
            rules: [
                { title: '使用 MapCode 或電話號碼導航', color: 'text-sky', icon: 'fa-location-crosshairs', desc: '日本車載導航系統非常精準，不需要輸入繁瑣的日文地址，只要輸入目的地的「電話號碼」或「MapCode（地圖代碼）」即可輕鬆導航。' },
                { title: '停車場繳費機制', color: 'text-amber', icon: 'fa-square-parking', desc: '日本市區沒有免費路邊停車，違停罰單非常貴（通常15,000日圓起跳）。沖繩很多停車場是「擋板式」，停進去幾分鐘後車底擋板會升起。取車時要到繳費機輸入「車位號碼」並繳費，確認擋板降下後再將車開出。' },
                { title: '高速公路收費（ETC）', color: 'text-emerald', icon: 'fa-credit-card', desc: '如果租車有附 ETC 卡，可以直接開過「ETC」專用車道；如果沒有租借 ETC 卡，請走綠色標示的「一般」車道，上交流道時抽票卡，下交流道時將票卡交給收費員並支付現金或刷卡。' }
            ]
        }
    ],

    itinerary: {
        'day1': [
            { type: 'theme-eva', time: '06:45', title: 'Stan組出發', desc: '<span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 達人提示</span><br>搭乘 BR112 飛往沖繩！強烈建議在機上或出發前就先填妥 Visit Japan Web 並截圖 QR Code，下機過海關速度會快非常多！', locations: [{name: '桃園機場', query: '桃園國際機場'}] },
            { type: 'theme-eva', time: '09:15', title: 'Stan組入境 & 取車', desc: '抵達那霸機場！拿完行李後直接搭計程車前往 Universe 取車（記得索取收據可向租車公司報帳），免去等候租車接駁車的疲勞。', locations: [{name: 'Universe 租車', link: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'}] },
            {
                type: 'theme-eva', time: '11:30', title: '南部/中部探險 (A車)',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 絕美打卡</span> <span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 必吃美食</span><br><br>順利取車，開啟自由探險！<br><br>🍜 <b>暖暮拉麵 (那覇牧志店)</b>：九州拉麵總選舉第一名的超人氣排隊名店！濃郁的豚骨湯頭搭配特製的細麵，讓人一口接一口停不下來。抵達沖繩的第一餐，就用這碗熱騰騰的美味拉麵來開啟序幕吧！建議做好稍微排隊的心理準備喔！<br><br>🎡 <b>美國村 (American Village)</b>：由美軍基地遺址改建的美國村，完美重現了加州海濱的熱情與美式復古風情。白天可以穿梭在色彩繽紛的 Depot Island 建築群中尋找特色塗鴉，黃昏時分則強烈推薦沿著日落海岸步道散步，欣賞被染成金黃色的無敵海景。絕對要品嚐沖繩限定的 <b>A&W 漢堡</b>，飯後再來一支知名的 <b>Blue Seal 冰淇淋</b>，享受完美的午後時光。',
                image: 'american_village_1778981415172.png', locations: [{name: '暖暮拉麵', query: '暖暮拉麵 那覇牧志店'}, {name: '美國村', query: '美國村'}]
            },
            { type: 'theme-starlux', time: '12:00', title: 'David組出發', desc: '搭乘星宇 JX870 開啟完美旅程！', locations: [{name: '桃園機場', query: '桃園國際機場'}] },
            { type: 'theme-starlux', time: '14:40', title: 'David組抵達那霸', desc: '通關後搭計程車至 Universe 租車，順利取車後直奔高速公路，準備與A車會合。', locations: [{name: 'Universe 租車', link: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'}] },
            {
                type: 'theme-shared', time: '16:30', title: '全體抵達飯店 Check-in',
                desc: '兩組終於會合！入住位於恩納村的豪華海景飯店「Okinawa Kariyushi Beach Resort Ocean Spa」。這是一間被蔚藍海洋與翠綠森林環繞的大型度假村。放下行李，推開房間陽台就能感受到徐徐海風，徹底洗滌搭機與開車的疲憊，為接下來的假期充飽電。',
                image: 'okinawa_resort_1778981428192.png', locations: [{name: 'Kariyushi 飯店', query: 'Okinawa Kariyushi Beach Resort Ocean Spa'}]
            },
            { type: 'theme-shared', time: '18:00', title: '恩納村周邊晚餐', desc: '<span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 在地美食</span><br>全體會合的第一頓晚餐！推薦可以吃溫暖的沖繩麵，或是直接前往附近的恩納 Sunset Mall (琉球亭等居酒屋) 尋找各式道地美食，來杯 Orion 啤酒享受悠閒夜晚。', locations: [{name: '恩納村', query: '恩納村'}] }
        ],
        'day2': [
            { type: 'theme-shared', time: '09:30', title: '開車北上', desc: '吃完豐盛早餐後驅車前往沖繩北部。沿途行駛在絕美的 58 號海岸公路上，一邊聽音樂一邊欣賞閃閃發光的海景。', locations: [{name: '國道58號', query: '沖繩 國道58號'}] },
            {
                type: 'theme-shared', time: '10:30', title: '沖繩美麗海水族館 🐬',
                desc: '<span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 達人提示：記得先確認海豚劇場表演時刻表</span><br><br>沖繩必訪的重量級國際景點！<br><br>🐋 <b>黑潮之海</b>：館內最具震撼力的明星設施！這座名列世界前茅的巨大水槽，完美重現了黑潮海洋生態。您可以在此近距離仰望身長超過 8 公尺的超巨大鯨鯊，以及成群優雅飛舞的鬼蝠魟在頭頂悠遊，畫面如夢似幻，絕對令人屏息。<br>🐬 <b>海豚劇場 (Okichan)</b>：位於戶外，以碧海藍天與伊江島為背景的免費表演！聰明活潑的海豚與訓練師將展現絕佳默契，帶來精彩的跳躍與互動演出，現場充滿歡笑。<br>🐢 <b>海龜與海牛館</b>：走出本館來到戶外區，可以近距離觀賞在水中優雅滑行的大型海龜，以及吃著高麗菜、圓滾滾超療癒的海牛，是非常適合全家大小放慢腳步觀賞的區域。',
                image: 'churaumi_aquarium_1778981447157.png', locations: [{name: '美麗海水族館', query: '沖繩美麗海水族館'}]
            },
            { type: 'theme-shared', time: '13:30', title: '周邊午餐', desc: '<span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 百年老店</span><br>逛完水族館後，推薦前往古色古香的「岸本食堂 (本部町)」品嚐傳承百年的手工沖繩麵與炊飯。', locations: [{name: '岸本食堂', query: '岸本食堂'}] },
            {
                type: 'theme-shared', time: '15:00', title: '古宇利島 🏝️',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 絕美打卡</span><br><br>開車駛過全長約 2 公里、猶如直通天際的「古宇利大橋」，登上海水清澈透明、擁有「神之島」美稱的古宇利島。<br><br>🐚 <b>古宇利海洋塔</b>：位於海拔 82 公尺的制高點，抵達後會先搭乘充滿度假風情的無人自動駕駛車緩緩上山，沿途欣賞熱帶植物。登塔後，能夠 360 度俯瞰無死角的絕美漸層「琉球藍」海景與古宇利大橋全貌，美得令人窒息。<br>❤️ <b>心型岩 (Heart Rock)</b>：位於島北部的 Ti-nu 海灘，海面上矗立著兩塊天然形成的礁岩，重疊看去宛如一顆愛心。這裡是偶像團體嵐 (Arashi) 拍攝廣告的爆紅聖地，也是非常受歡迎的戀愛能量景點。<br>🦐 <b>蝦蝦飯與沙灘</b>：來到島上，千萬別錯過超人氣的「KOURI SHRIMP」蒜香奶油蝦蝦飯！香氣四溢的蒜香蝦搭配白飯，是古宇利島的經典滋味。飽餐一頓後，可以到橋下的古宇利海灘踩踏潔白細沙與清澈海水，享受悠閒的夏日微風。',
                image: 'kouri_island_1778981461723.png', locations: [{name: '古宇利島', query: '古宇利島'}, {name: '海洋塔', query: '古宇利海洋塔'}]
            },
            {
                type: 'theme-shared', time: '17:30', title: '🥩 晚餐：琉球の牛 (恩納別館)',
                image: 'wagyu.png',
                desc: '<span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 頂級美食</span> <span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 已預約</span><br><br>今晚的重頭戲是沖繩最頂級的「和牛燒肉」！精選頂級黑毛和牛，豐富的油花在烤網上滋滋作響，入口即化的極致美味絕對讓人難忘。<br>預約人：CHEN, WEI-CHIH<br><div class="code-box"><div><div class="code-label">預約代碼</div><div class="code-value">CPM2X2</div></div><button class="btn-copy" onclick="copyCode(\'CPM2X2\', this)"><i class="fa-regular fa-copy"></i> 複製</button></div><div class="warning-box"><i class="fa-solid fa-triangle-exclamation"></i> 導航請確認為「恩納別館」，勿走主館。</div>',
                locations: [{name: '恩納別館', query: '琉球の牛 恩納別館'}]
            }
        ],
        'day3': [
            {
                type: 'theme-shared', time: '09:00', title: '悠閒早晨與準備 🏖️',
                desc: '<span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 貼心提醒</span><br><br>享受飯店豐盛早餐後，換上泳裝準備前往青之洞窟！<br>記得攜帶：<br>1. 泳衣 (先穿在裡面)<br>2. 毛巾 (現場租借 200 JPY)<br>3. 涼鞋/拖鞋<br>4. 搭船費現金',
                locations: [{name: 'Kariyushi 飯店', query: 'Okinawa Kariyushi Beach Resort Ocean Spa'}]
            },
            {
                type: 'theme-shared', time: '10:45', title: '青之洞窟 浮潛集合',
                image: 'blue_cave_snorkeling.png',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 必玩體驗</span> <span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 已預約</span><br><br>抵達 PINK MERMAID 準備搭船前往青之洞窟浮潛！<br>探索沖繩最著名的秘境，欣賞陽光折射在洞窟內產生的魔幻湛藍水色，並與熱帶魚共遊。<br>預約人：CHEN WEI CHIH (7人)<br><div class="code-box"><div><div class="code-label">確認號碼</div><div class="code-value">2026060200098373</div></div><button class="btn-copy" onclick="copyCode(\'2026060200098373\', this)"><i class="fa-regular fa-copy"></i> 複製</button></div><div class="warning-box"><i class="fa-solid fa-triangle-exclamation"></i> 請使用 Google Map 或 MAP CODE 導航，勿用地址。遲到將無法參加且不退費！</div>',
                locations: [{name: 'PINK MERMAID', link: 'https://g.page/pinkmermaid-diving?share'}, {name: 'MapCode', query: '206062127*30'}]
            },
            { type: 'theme-shared', time: '13:30', title: '恩納村午餐', desc: '<span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 必吃美食</span><br>玩水後肚子餓了！強力推薦前往知名的「中城拉麵 (Nakamura Soba)」品嚐特色海菜沖繩麵，Q彈麵條搭配清甜湯頭絕佳，建議避開尖峰時段以免排隊太久。', locations: [{name: '中城拉麵', query: 'Nakamura Soba'}] },
            {
                type: 'theme-shared', time: '15:00', title: '琉球村',
                image: 'ryukyu_village.png',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 文化體驗</span><br><br>🏯 一座完美保存並重現了沖繩傳統文化的古民家聚落。走進園區，彷彿穿越時空回到百年前的琉球王國。您可以穿梭在擁有百年歷史的紅瓦古厝間，體驗穿著華麗的琉球傳統服飾拍照留念，或是親手彩繪一隻專屬的避邪風獅爺 (Shisa)。此外，每天定時上演的「Eisa 太鼓舞」遊行更是不可錯過，強烈的節奏與充滿活力的舞蹈保證讓您熱血沸騰。',
                locations: [{name: '琉球村', query: '琉球村'}]
            },
            {
                type: 'theme-shared', time: '17:00', title: '萬座毛',
                image: 'manzamo.png',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 絕美打卡</span><br><br>🌊 沖繩西海岸最具代表性的自然奇景！「萬座毛」意指「能容納萬人坐下的寬廣大草坪」。這座形似「大象鼻子」的巨大隆起珊瑚礁斷崖，傲然矗立在東海之濱。站在崖邊的步道上，您可以俯瞰清澈見底的漸層湛藍海水，海浪拍打在礁石上激起陣陣白色浪花，遼闊無際的視野與壯麗的海岸線，絕對是來沖繩必拍的經典畫面。',
                locations: [{name: '萬座毛', query: '萬座毛'}]
            },
            {
                type: 'theme-shared', time: '18:30', title: '🍲 晚餐：阿古豬涮涮鍋',
                desc: '<span class="tag tag-food"><i class="fa-solid fa-utensils"></i> 必吃美食</span><br>來到沖繩一定要吃名物「阿古豬 (Agu豬)」！這種當地特有的夢幻黑豬肉，肉質極度鮮甜且無腥味，油花豐富卻不膩口。強烈建議搭配清爽的高湯涮涮鍋，搭配新鮮蔬菜，最能吃出食材頂級的原味與甘甜！',
                locations: [{name: '名護市', query: '名護市'}]
            }
        ],
        'day4': [
            { type: 'theme-shared', time: '10:00', title: '飯店退房 & 南下', desc: '依依不捨地辦理退房手續，確認護照與重要物品有無遺漏，整理好豐富的回憶與戰利品，驅車朝南部那霸機場的方向前進。', locations: [{name: '那霸機場', query: '那霸機場'}] },
            {
                type: 'theme-shared', time: '11:00', title: '瀨長島 / iias 購物中心',
                image: 'senagajima.png',
                desc: '<span class="tag tag-photo"><i class="fa-solid fa-camera"></i> 絕美打卡</span> <span class="tag tag-tip"><i class="fa-solid fa-lightbulb"></i> 達人提示：鬆餅需提早候位</span><br><br>把握最後的觀光與採買時光！<br><br>🏝️ <b>瀨長島 (Umikaji Terrace)</b>：擁有「沖繩小希臘」的美稱！這裡充滿了純白色的階梯式建築群，依山傍海的設計充滿地中海風情，無論在哪個角落隨手一拍都是完美的網美照！島上匯集了數十家特色小店與餐廳。強烈推薦找間海景咖啡廳，品嚐入口即化、超級人氣的「幸福鬆餅」（建議提早預約或開門前排隊）。此外，由於緊鄰那霸機場，您還可以一邊喝咖啡，一邊近距離觀看飛機震撼起降的畫面，是絕佳的放鬆聖地。<br>🛍️ <b>iias 沖繩豐崎</b>：位於南部的超大型現代化購物中心！這裡品牌齊全、動線寬敞舒適，還附設了結合最新科技的 DMM Kariyushi 水族館。非常適合在前往機場前，進行最後的免稅大採購與伴手禮補齊，為旅程畫下完美句點！',
                locations: [{name: '瀨長島', query: '瀨長島 Umikaji Terrace'}, {name: 'iias 豐崎', query: 'iias 沖繩豐崎'}]
            },
            { type: 'theme-starlux', time: '12:50', title: 'David組還車 & 返台 ✈️', desc: '抵達 Universe 還車（免加滿油即可還車），搭接駁車至機場，搭乘 JX871 平安返台。', locations: [{name: 'Universe 租車', link: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'}] },
            {
                type: 'theme-eva', time: '12:50', title: 'Stan組最後血拚 🛍️',
                desc: '<span class="tag tag-tip"><i class="fa-solid fa-bag-shopping"></i> 購物天堂</span><br>A組可轉戰機場旁邊的「Ashibinaa Outlet」作最後衝刺！這是沖繩最大的暢貨中心，採用希臘風情建築設計，涵蓋眾多國際精品、運動品牌與日系服飾。這裡是把行李箱徹底塞滿、享受尋寶樂趣的最後機會！',
                locations: [{name: 'Ashibinaa Outlet', query: 'Ashibinaa Outlet'}]
            },
            { type: 'theme-eva', time: '16:55', title: 'Stan組還車 & 返台 ✈️', desc: '抵達 Universe 還車（免加滿油即可還車），搭接駁車至機場，搭乘 BR185 滿載而歸。', locations: [{name: 'Universe 租車', link: 'https://maps.app.goo.gl/Jv95WkqWtVXxGfT67'}] }
        ]
    }
};

// ============================================
//  COUNTDOWN
// ============================================
function updateCountdown() {
    const el = document.getElementById('countdown');
    if (!el) return;

    const now = Date.now();
    const distance = tripData.targetDate - now;

    if (distance < 0) {
        el.innerHTML = '<span class="countdown-number" style="font-size:1.2rem;">旅程進行中 🌴</span>';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    el.innerHTML = `
        <span class="countdown-number">${days}</span><span class="countdown-unit">D</span>
        <span class="countdown-number">${hours}</span><span class="countdown-unit">H</span>
        <span class="countdown-number">${mins}</span><span class="countdown-unit">M</span>
        <span class="countdown-number">${secs}</span><span class="countdown-unit">S</span>
    `;
}

// ============================================
//  RENDER: Travel Tips
// ============================================
function renderTravelTips() {
    const container = document.getElementById('travel-tips-container');
    if (!container) return;

    let html = `
        <div class="section-label reveal">
            <div class="section-label-icon"><i class="fa-solid fa-lightbulb"></i></div>
            <h3 class="section-label-text">實用行前貼士</h3>
        </div>
        <div class="tips-grid">
    `;

    tripData.travelTips.forEach(tip => {
        html += `
        <div class="tip-card reveal">
            <div class="tip-icon"><i class="fa-solid ${tip.icon}"></i></div>
            <div>
                <h4 class="tip-title">${tip.title}</h4>
                <p class="tip-desc">${tip.desc}</p>
            </div>
        </div>`;
    });

    html += '</div>';
    container.innerHTML = html;
}

// ============================================
//  RENDER: Flights
// ============================================
function renderFlights() {
    const container = document.getElementById('flights-container');
    if (!container) return;

    let html = `
        <div class="section-label reveal">
            <div class="section-label-icon"><i class="fa-solid fa-plane-up"></i></div>
            <h3 class="section-label-text">航班資訊</h3>
        </div>
    `;

    tripData.flights.forEach(flight => {
        html += `
        <div class="flight-card reveal">
            <div class="flight-card-header">
                <span class="flight-airline">${flight.airline}</span>
                <span class="flight-badge ${flight.badgeClass}">${flight.group}</span>
            </div>
            <div class="flight-body">
                <div class="flight-segment">
                    <div class="flight-direction">Departure</div>
                    <div class="flight-route">
                        <div class="flight-airport">
                            <div class="flight-airport-code"  >TPE</div>
                        </div>
                        <div class="flight-path">
                            <i class="fa-solid fa-plane"></i>
                        </div>
                        <div class="flight-airport">
                            <div class="flight-airport-code">OKA</div>
                        </div>
                    </div>
                    <div class="flight-meta">
                        <span class="flight-time font-en">${flight.dateGo} &nbsp;${flight.timeGoOut}</span>
                        <span class="flight-time font-en">${flight.timeGoIn}</span>
                    </div>
                    <p class="flight-number font-en">Flight No. <span>${flight.flightNoGo}</span></p>
                </div>

                <hr class="flight-segment-divider">

                <div class="flight-segment">
                    <div class="flight-direction">Return</div>
                    <div class="flight-route">
                        <div class="flight-airport">
                            <div class="flight-airport-code">OKA</div>
                        </div>
                        <div class="flight-path">
                            <i class="fa-solid fa-plane" style="transform: scaleX(-1);"></i>
                        </div>
                        <div class="flight-airport">
                            <div class="flight-airport-code">TPE</div>
                        </div>
                    </div>
                    <div class="flight-meta">
                        <span class="flight-time font-en">${flight.dateBack} &nbsp;${flight.timeBackOut}</span>
                        <span class="flight-time font-en">${flight.timeBackIn}</span>
                    </div>
                    <p class="flight-number font-en">Flight No. <span>${flight.flightNoBack}</span></p>
                </div>
            </div>
        </div>`;
    });

    container.innerHTML = html;
}

// ============================================
//  RENDER: Accommodations
// ============================================
function renderAccommodations() {
    const container = document.getElementById('accommodations-container');
    if (!container) return;

    let html = `
        <div class="section-label reveal">
            <div class="section-label-icon"><i class="fa-solid fa-bed"></i></div>
            <h3 class="section-label-text">住宿資訊</h3>
        </div>
    `;

    tripData.accommodations.forEach(hotel => {
        const featuresHtml = hotel.features.map(f =>
            `<span class="hotel-feature-tag ${f.color}"><i class="fa-solid ${f.icon}"></i> ${f.text}</span>`
        ).join('');

        html += `
        <div class="card reveal">
            ${hotel.image ? `<div class="hotel-image"><img src="${hotel.image}" alt="${hotel.title}" loading="lazy"></div>` : ''}
            <h3 class="hotel-name">${hotel.title}</h3>
            <p class="hotel-name-en">${hotel.enTitle}</p>

            <div class="hotel-info-grid">
                <div class="hotel-info-item">
                    <div class="hotel-info-label">入住時間</div>
                    <div class="hotel-info-value">${hotel.date}</div>
                </div>
                <div class="hotel-info-item">
                    <div class="hotel-info-label">房客</div>
                    <div class="hotel-info-value">${hotel.rooms}</div>
                </div>
                <div class="hotel-info-item full-width">
                    <div class="hotel-info-value">${hotel.roomType}</div>
                    <div class="hotel-info-value" style="margin-top:4px;">${hotel.breakfast}</div>
                </div>
            </div>

            <div class="hotel-desc">${hotel.desc}</div>

            <div class="hotel-features">${featuresHtml}</div>

            <button class="btn btn-outline btn-full" onclick="window.open('${hotel.mapLink}')">
                <i class="fa-solid fa-map-location-dot"></i> 查看地圖位置
            </button>
        </div>`;
    });

    container.innerHTML = html;
}

// ============================================
//  RENDER: Car Rentals & Driving Guide
// ============================================
function renderCarRentals() {
    const container = document.getElementById('car-rental-container');
    if (!container) return;

    let html = '';

    // Rental info
    tripData.carRentals.forEach(rental => {
        html += `
        <div class="card reveal">
            <div class="card-header">
                <div class="card-icon card-icon-amber"><i class="fa-solid fa-car"></i></div>
                <div>
                    <h3 class="card-title" style="margin-bottom:0;">${rental.company}</h3>
                    <p class="card-subtitle"><i class="fa-solid fa-location-dot"></i> ${rental.address}</p>
                </div>
            </div>
            <div class="packing-note amber" style="margin-top:0; margin-bottom:16px;">${rental.note}</div>
            <div class="warning-box" style="margin-bottom:16px;">
                <i class="fa-solid fa-triangle-exclamation"></i> ${rental.warning}
            </div>
            <button class="btn btn-outline btn-full" onclick="window.open('${rental.mapLink}')">
                <i class="fa-solid fa-diamond-turn-right"></i> 開啟導航
            </button>
        </div>`;
    });

    // Driving guide cards
    html += '<div style="margin-top:16px;">';
    tripData.drivingGuide.forEach(section => {
        html += `
        <div class="driving-card-dark reveal">
            <div class="driving-card-header">
                <div class="driving-card-icon ${section.iconBg}"><i class="fa-solid ${section.icon}"></i></div>
                <h3 class="driving-card-title">${section.title}</h3>
            </div>
            <div class="driving-rules">
                ${section.rules.map(rule => `
                    <div class="driving-rule">
                        <h4 class="${rule.color}"><i class="fa-solid ${rule.icon}"></i> ${rule.title}</h4>
                        <p>${rule.desc}</p>
                    </div>
                `).join('')}
            </div>
        </div>`;
    });
    html += '</div>';

    container.innerHTML = html;
}

// ============================================
//  RENDER: Itinerary Timeline
// ============================================
function renderItinerary(dayKey, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const data = tripData.itinerary[dayKey];
    if (!data) return;

    let html = '';
    data.forEach((item, idx) => {
        // Map buttons
        let mapBtnsHtml = '';
        if (item.locations && item.locations.length > 0) {
            mapBtnsHtml = '<div class="timeline-maps">';
            item.locations.forEach(loc => {
                const url = loc.link ? loc.link : ('https://maps.google.com/?q=' + encodeURIComponent(loc.query));
                mapBtnsHtml += `
                    <button class="btn-map" onclick="window.open('${url}')">
                        <i class="fa-solid fa-location-arrow"></i> 導航: ${loc.name}
                    </button>`;
            });
            mapBtnsHtml += '</div>';
        }

        // Image
        let imgHtml = '';
        if (item.image) {
            imgHtml = `<div class="timeline-card-image"><img src="images/${item.image}" alt="${item.title}" loading="lazy"></div>`;
        }

        html += `
        <div class="timeline-item reveal" style="transition-delay: ${idx * 0.06}s">
            <div class="timeline-dot ${item.type}"></div>
            <div class="timeline-card">
                ${imgHtml}
                <div class="timeline-card-body">
                    <div class="time-tag ${item.type}"><i class="fa-regular fa-clock"></i> ${item.time}</div>
                    <h4 class="timeline-title">${item.title}</h4>
                    <div class="timeline-desc">${item.desc}</div>
                    ${mapBtnsHtml}
                </div>
            </div>
        </div>`;
    });

    container.innerHTML = html;
}

// ============================================
//  COPY CODE
// ============================================
function copyCode(text, btn) {
    const originalHtml = btn.innerHTML;
    navigator.clipboard.writeText(text).then(() => {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> 已複製';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.classList.remove('copied');
        }, 2000);
    }).catch(() => {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        btn.innerHTML = '<i class="fa-solid fa-check"></i> 已複製';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.classList.remove('copied');
        }, 2000);
    });
}

// ============================================
//  TABS
// ============================================
function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const target = document.getElementById(btn.dataset.tab);
            if (target) {
                target.classList.add('active');

                // Re-trigger reveal animations
                const revealEls = target.querySelectorAll('.reveal');
                revealEls.forEach(el => {
                    el.classList.remove('visible');
                    void el.offsetHeight; // force reflow
                });

                // Observe them again
                revealEls.forEach(el => scrollObserver.observe(el));

                // Smooth scroll
                if (window.scrollY > 150) {
                    window.scrollTo({ top: 250, behavior: 'smooth' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
        });
    });
}

// ============================================
//  INTERSECTION OBSERVER (scroll reveal)
// ============================================
let scrollObserver;

function initScrollReveal() {
    scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        scrollObserver.observe(el);
    });
}

// ============================================
//  PACKING CHECKLIST (localStorage)
// ============================================
const STORAGE_KEY = 'okinawa-packing-2026';

function initPackingChecklist() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const checkboxes = document.querySelectorAll('.packing-item input[type="checkbox"]');

    checkboxes.forEach(cb => {
        const id = cb.dataset.id;

        // Restore state
        if (saved[id]) {
            cb.checked = true;
            cb.closest('.packing-item').classList.add('checked');
        }

        // Listen for changes
        cb.addEventListener('change', () => {
            const item = cb.closest('.packing-item');
            const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

            if (cb.checked) {
                item.classList.add('checked');
                state[id] = true;
            } else {
                item.classList.remove('checked');
                delete state[id];
            }

            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            updatePackingProgress();
        });
    });

    updatePackingProgress();
}

function updatePackingProgress() {
    const total = document.querySelectorAll('.packing-item input[type="checkbox"]').length;
    const checked = document.querySelectorAll('.packing-item input[type="checkbox"]:checked').length;
    const percent = total > 0 ? Math.round((checked / total) * 100) : 0;

    const countEl = document.getElementById('progress-count');
    const fillEl = document.getElementById('progress-fill');

    if (countEl) countEl.textContent = `${checked} / ${total}`;
    if (fillEl) fillEl.style.width = `${percent}%`;
}

// ============================================
//  INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Render everything
    renderTravelTips();
    renderFlights();
    renderAccommodations();
    renderCarRentals();
    renderItinerary('day1', 'itinerary-day1');
    renderItinerary('day2', 'itinerary-day2');
    renderItinerary('day3', 'itinerary-day3');
    renderItinerary('day4', 'itinerary-day4');

    // Init features
    initTabs();
    initPackingChecklist();

    // Countdown (update every second)
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Scroll reveal (init after rendering)
    requestAnimationFrame(() => {
        initScrollReveal();
    });
});
