// Nội dung khoá học. Mỗi dòng ngăn cách bằng dấu |
const rows = s => s.trim().split('\n').map(l => l.trim().split('|'));

// Tuyến học
window.LINES = {
  h: { code: 'H', name: 'Tuyến Hiragana', sub: 'Lời chào đầu tiên và 46 chữ mềm. Đi hết tuyến này là đọc được mọi từ viết bằng hiragana.' },
  c: { code: 'C', name: 'Tuyến Mẫu câu', sub: 'Mười khuôn câu lịch sự, đủ để giới thiệu mình, hỏi đường, mua đồ, gọi món.' },
  k: { code: 'K', name: 'Tuyến Katakana', sub: 'Cùng 46 âm đó, nét gãy góc. Dùng cho từ mượn và tên người nước ngoài, kể cả tên bạn.' },
  n: { code: 'N', name: 'Tuyến Kanji', sub: 'Chữ Hán đầu tiên. Âm Hán Việt cho người Việt một lối đi tắt.' }
};

// chữ|gần giống tiếng Việt|cách nhớ|từ mẫu|viết thật|nghĩa
window.KANA = {};
for (const [k, vn, tip, w, kj, vi] of rows(`
あ|a|Giống chữ “a” viết tay, trên đầu có dấu thập.|あい|愛|tình yêu
い|i|Hai chữ “i” đứng cạnh nhau, bỏ dấu chấm.|いえ|家|ngôi nhà
う|giữa u và ư|Chữ U nằm nghiêng, đội một dấu phẩy.|うえ|上|phía trên
え|ê|Người đang chạy, vừa chạy vừa kêu “ê!”.|え|絵|bức tranh
お|ô|Giống あ nhưng có quả bóng văng ra ngoài: “ô!”.|あおい|青い|xanh da trời
か|ca|Lưỡi dao “ca” một nhát, mảnh vụn văng sang phải.|かお|顔|khuôn mặt
き|ki|Chiếc chìa khoá có hai răng. “Key” là chìa khoá.|えき|駅|nhà ga
く|cư|Mỏ con chim cu đang mở: “cúc cu”.|きく|聞く|nghe
け|kê|Cái kệ: một thanh đứng, một tầng ngang.|いけ|池|cái ao
こ|cô|“Cô” kẻ hai đường ngang song song trên bảng.|こえ|声|giọng nói
さ|xa|き làm sa mất một răng thì còn さ.|かさ|傘|cái ô
し|si, môi hơi bè|Lưỡi câu thả xuống nước, cá “si” mồi.|しお|塩|muối
す|xư|Sợi mì xoắn một vòng rồi thả xuống, húp nghe “su su”.|すし|寿司|sushi
せ|xê|Người ngồi trong lòng người, trời “se” lạnh nên ôm nhau.|せかい|世界|thế giới
そ|xô|Sợi chỉ zíc zắc vừa “sổ” ra.|うそ|嘘|lời nói dối
た|ta|Chữ “t” đứng cạnh こ. Thấy “t” thì đọc “ta”.|たこ|蛸|bạch tuộc
ち|chi|Giống số 5: “chị” Năm.|くち|口|cái miệng
つ|tsư, bật hơi nhẹ|Con sóng cuộn. Sóng thần là “tsunami”.|つき|月|mặt trăng
て|tê|Bàn tay chìa ra. Tay tiếng Nhật chính là て.|て|手|bàn tay
と|tô|Cái gai đâm vào ngón chân, sưng “to”.|とけい|時計|đồng hồ
な|na|Dấu thập bên trái, dải ruy băng thắt nơ bên phải, “na” ná hộp quà.|なつ|夏|mùa hè
に|ni|Bên phải là số 二. Số hai tiếng Nhật đọc là “ni”.|にく|肉|thịt
ぬ|nư|Cuối nét có cái nút. “Nu” là có nút.|いぬ|犬|con chó
ね|nê|Con mèo (neko) cuộn đuôi thành vòng.|ねこ|猫|con mèo
の|nô|Biển cấm: hình tròn gạch chéo, “No!”.|きのこ|茸|cây nấm
は|ha|Nét đứng của chữ H cộng một chữ “a” xoắn: Ha.|はな|花|bông hoa
ひ|hi|Miệng cười toe: “hi hi”.|ひと|人|người
ふ|phư, thổi hơi nhẹ|Núi Phú Sĩ (Fuji), hai cụm mây hai bên.|ふね|船|con thuyền
へ|hê|Ngọn đồi thấp, leo tới đỉnh kêu “hê!”.|へそ|臍|cái rốn
ほ|hô|は đậy thêm một nắp ngang: cái “hố” có nắp.|ほし|星|ngôi sao
ま|ma|Con “ma” dang tay hai tầng, đuôi xoăn.|まち|町|thị trấn
み|mi|Giống số 21 viết liền, hát nốt “mi”.|みみ|耳|cái tai
む|mư|Con bò kêu “mu”, một chiếc sừng rời ở bên phải.|むし|虫|côn trùng
め|mê|Con mắt. Mắt tiếng Nhật là め. Khác ぬ ở chỗ không có nút.|あめ|雨|mưa
も|mô|Lưỡi câu し móc thêm hai con “mồi”.|もも|桃|quả đào
ら|giữa ra và la|Số 5 có dấu phẩy rời “ra” khỏi thân.|さくら|桜|hoa anh đào
り|giữa ri và li|Hai dòng nước chảy “rì” rào song song.|とり|鳥|con chim
る|giữa rư và lư|Cuối nét có vòng tròn như cái nôi: “ru” em ngủ.|さる|猿|con khỉ
れ|giữa rê và lê|Giống ね nhưng đuôi “rẽ” ra ngoài.|これ|これ|cái này
ろ|giữa rô và lô|Giống số 3: lá bài ba “rô”. Khác る ở chỗ không có vòng.|いろ|色|màu sắc
や|ya|Đầu con bò yak với cặp sừng.|やま|山|ngọn núi
ゆ|yu|Con cá bơi một vòng, trông “iu” ghê.|ゆき|雪|tuyết
よ|yô|Con yo-yo treo trên ngón tay.|よる|夜|ban đêm
わ|oa|Giống れ nhưng đuôi cong vào trong: “oa”, bụng tròn quá!|わたし|私|tôi
を|ô, giống お|Người nhúng chân xuống nước lạnh: “ô!”. Chỉ dùng làm trợ từ.|て を あらう|手を洗う|rửa tay
ん|n, ng hoặc m|Giống hệt chữ “n” viết tay.|にほん|日本|Nhật Bản
ア|a|Lưỡi rìu vung xuống: “a!”.|アイス|アイス|kem lạnh
イ|i|Người đứng nghiêng, giống bộ nhân 亻.|タイ|タイ|Thái Lan
ウ|giữa u và ư|う đội thêm chiếc mũ vuông.|ウイスキー|ウイスキー|rượu whisky
エ|ê|Hai cánh cửa thang máy (エレベーター).|エアコン|エアコン|máy điều hoà
オ|ô|お bỏ vòng tròn và dấu phẩy.|オレンジ|オレンジ|quả cam
カ|ca|か bỏ dấu phẩy bên phải.|カメラ|カメラ|máy ảnh
キ|ki|き bỏ phần đuôi.|スキー|スキー|trượt tuyết
ク|cư|Mỏ chim く thêm một nét khép lại.|クラス|クラス|lớp học
ケ|kê|Chữ K nằm nghiêng.|ケーキ|ケーキ|bánh kem
コ|cô|こ được nối hai đầu ở bên phải.|コーヒー|コーヒー|cà phê
サ|xa|Hàng rào: một thanh ngang, hai cọc đứng.|サラダ|サラダ|xa lát
シ|si, môi hơi bè|Hai chấm xếp dọc, nét dài hất từ dưới lên.|タクシー|タクシー|taxi
ス|xư|Móc treo áo vest (スーツ).|スマホ|スマホ|điện thoại thông minh
セ|xê|せ bỏ bớt một nét dọc.|セーター|セーター|áo len
ソ|xô|Một chấm, nét dài kéo từ trên xuống.|ソース|ソース|nước xốt
タ|ta|ク có thêm một gạch bên trong.|タオル|タオル|khăn tắm
チ|chi|Giống chữ 千: hai gạch ngang và một chân.|チーズ|チーズ|phô mai
ツ|tsư, bật hơi nhẹ|Hai chấm xếp ngang, nét dài kéo từ trên xuống.|ツアー|ツアー|chuyến du lịch
テ|tê|Cột ăng-ten ti vi (テレビ).|テレビ|テレビ|ti vi
ト|tô|と bỏ nét cong, chỉ còn cái gai.|トマト|トマト|cà chua
ナ|na|Con dao (ナイフ) cắm chéo.|ナイフ|ナイフ|con dao
ニ|ni|Y hệt số hai 二, đọc “ni”.|テニス|テニス|quần vợt
ヌ|nư|Đôi đũa gắp sợi mì (ヌードル).|カヌー|カヌー|xuồng canoe
ネ|nê|Chiếc cà vạt (ネクタイ) treo trên móc.|ネクタイ|ネクタイ|cà vạt
ノ|nô|Chỉ giữ lại nét chéo của の.|ノート|ノート|quyển vở
ハ|ha|Số tám 八, tiếng Nhật đọc “hachi”.|ハム|ハム|giăm bông
ヒ|hi|Đế giày cao gót (ヒール).|ヒーター|ヒーター|máy sưởi
フ|phư, thổi hơi nhẹ|Góc lá cờ (flag) bay trong gió.|フランス|フランス|nước Pháp
ヘ|hê|Gần như y hệt へ.|ヘルメット|ヘルメット|mũ bảo hiểm
ホ|hô|Chữ 木 tách rời hai cành dưới.|ホテル|ホテル|khách sạn
マ|ma|Giống ア nhưng đuôi chỉ là một chấm ngắn.|マスク|マスク|khẩu trang
ミ|mi|Ba vạch. Ba cái tiếng Nhật là “mittsu”.|ミルク|ミルク|sữa
ム|mư|Cái mũi con bò kêu “mu”.|ゲーム|ゲーム|trò chơi điện tử
メ|mê|め chỉ còn hai nét chéo.|メロン|メロン|dưa lưới
モ|mô|も với nét móc không nhô lên khỏi thanh ngang trên.|メモ|メモ|ghi chú
ラ|giữa ra và la|フ đội thêm một gạch trên đầu.|ラーメン|ラーメン|mì ramen
リ|giữa ri và li|り viết thẳng hơn.|アメリカ|アメリカ|nước Mỹ
ル|giữa rư và lư|Hai con đường (ルート) tách ra hai hướng.|ビール|ビール|bia
レ|giữa rê và lê|Một nét “rẽ” ngoặt lên phải.|トイレ|トイレ|nhà vệ sinh
ロ|giữa rô và lô|Hình vuông, cái miệng con rô bốt (ロボット).|ロボット|ロボット|rô bốt
ヤ|ya|や bỏ bớt một nét.|タイヤ|タイヤ|lốp xe
ユ|yu|Tàu ngầm nổi lên, tháp nhô trên mặt nước.|ユーロ|ユーロ|đồng euro
ヨ|yô|Chữ E quay ngược: “Yo!”.|ヨガ|ヨガ|yoga
ワ|oa|ウ mất dấu chấm trên đầu.|ワイン|ワイン|rượu vang
ヲ|ô|Rất hiếm gặp, chỉ cần nhìn quen.|||
ン|n, ng hoặc m|Một chấm, nét dài hất từ dưới lên. Ngược với ソ.|パン|パン|bánh mì
`)) KANA[k] = { vn, tip, w, kj, vi };

// Những chữ hay nhầm, dùng làm đáp án nhiễu
window.CONFUSE = ['きさちら', 'はほけに', 'ぬめあお', 'ねれわ', 'るろそ', 'いりこ', 'つうてと', 'まもよほ', 'しもつ', 'たなに', 'すむ', 'のめ', 'へくし', 'えんそ', 'かやせ', 'ゆみ',
  'シツソンノ', 'クケタワ', 'アマムヌ', 'コユヨロ', 'ウワフラヲ', 'チテナ', 'スヌフ', 'レルリ', 'ハヘヒ', 'メナノ', 'サセモ', 'オホネ', 'カヤセ', 'エニミ', 'イトレ', 'キモテ'];

// chữ|âm Hán Việt|nghĩa|cách đọc|cách nhớ|từ mẫu|viết thật|nghĩa
window.KANJI = {};
for (const [c, hv, m, rd, tip, w, kj, vi] of rows(`
一|nhất|một|いち|Một vạch là một.|ひとつ|一つ|một cái
二|nhị|hai|に|Hai vạch là hai.|ふたり|二人|hai người
三|tam|ba|さん|Ba vạch là ba.|さんがつ|三月|tháng ba
四|tứ|bốn|よん・し|Ô cửa sổ bốn góc kéo rèm hai bên.|しがつ|四月|tháng tư
五|ngũ|năm|ご|Gần giống số 5 viết vuông.|ごえん|五円|năm yên
六|lục|sáu|ろく|Người đội mũ dang hai chân.|ろくじ|六時|sáu giờ
七|thất|bảy|なな・しち|Số 7 lộn ngược.|しちじ|七時|bảy giờ
八|bát|tám|はち|Hai nét tách đôi, giống katakana ハ.|はっぴゃく|八百|tám trăm
九|cửu|chín|きゅう・く|Gần đủ mười nên nét cuối còn cong.|くじ|九時|chín giờ
十|thập|mười|じゅう|Dấu cộng: đủ mười.|じゅうえん|十円|mười yên
百|bách|trăm|ひゃく|Nét ngang trên chữ 白 (trắng).|さんびゃく|三百|ba trăm
千|thiên|nghìn|せん|Chữ 十 có thêm một nét phẩy.|せんえん|千円|một nghìn yên
日|nhật|mặt trời, ngày|ひ・にち|Mặt trời tròn có chấm giữa, viết vuông lại.|にちようび|日曜日|chủ nhật
月|nguyệt|mặt trăng, tháng|つき・げつ|Trăng khuyết với hai vệt mây.|げつようび|月曜日|thứ hai
火|hoả|lửa|ひ・か|Ngọn lửa bắn hai tia sang hai bên.|かようび|火曜日|thứ ba
水|thuỷ|nước|みず・すい|Dòng chảy ở giữa, nước bắn hai bên.|すいようび|水曜日|thứ tư
木|mộc|cây|き・もく|Thân cây, cành ngang và rễ xoè.|もくようび|木曜日|thứ năm
金|kim|vàng, tiền|かね・きん|Mái nhà che kho vàng dưới đất.|きんようび|金曜日|thứ sáu
土|thổ|đất|つち・ど|Mầm cây nhô lên khỏi mặt đất.|どようび|土曜日|thứ bảy
人|nhân|người|ひと・じん|Một người đang bước đi.|にほんじん|日本人|người Nhật
男|nam|đàn ông|おとこ|Ruộng 田 cộng sức lực 力: người làm đồng.|おとこ の ひと|男の人|người đàn ông
女|nữ|phụ nữ|おんな|Người ngồi, hai tay đan trước ngực.|おんな の ひと|女の人|người phụ nữ
子|tử|con, trẻ con|こ|Em bé quấn tã dang hai tay.|こども|子ども|trẻ em
口|khẩu|miệng|くち|Cái miệng há vuông.|いりぐち|入口|lối vào
手|thủ|tay|て|Bàn tay với các ngón xoè.|てがみ|手紙|lá thư
目|mục|mắt|め|Con mắt dựng đứng, hai vạch là con ngươi.|めぐすり|目薬|thuốc nhỏ mắt
山|sơn|núi|やま・さん|Ba đỉnh núi, đỉnh giữa cao nhất.|ふじさん|富士山|núi Phú Sĩ
川|xuyên|sông|かわ|Ba dòng nước chảy.|かわ|川|con sông
上|thượng|trên|うえ|Vạch nhỏ nằm trên mặt đất.|じょうず|上手|giỏi, khéo
下|hạ|dưới|した|Vạch nhỏ nằm dưới mặt đất.|ちかてつ|地下鉄|tàu điện ngầm
中|trung|giữa, trong|なか・ちゅう|Mũi tên xuyên giữa cái hộp.|ちゅうごく|中国|Trung Quốc
大|đại|to|おおきい・だい|Người dang hết hai tay: to chừng này.|だいがく|大学|trường đại học
小|tiểu|nhỏ|ちいさい・しょう|Người khép tay sát mình cho nhỏ lại.|しょうがっこう|小学校|trường tiểu học
本|bản|gốc, sách|ほん|Cây 木 có vạch đánh dấu ở gốc.|にほん|日本|Nhật Bản
`)) KANJI[c] = { hv, m, rd, tip, w, kj, vi };

const S = s => rows(s).map(([k, j, v]) => ({ k, j, v }));   // câu mẫu
const V = s => rows(s).map(([k, j, v, hv]) => ({ k, j, v, hv })); // từ vựng

window.LESSONS = [
/* ─── Hiragana ─── */
{ id: 'h1', sign: 'にほんご', name: 'Ba loại chữ, một trật tự câu', kind: 'text',
  body: [
    { h: 'Một câu dùng cả ba loại chữ', p: 'Đây là câu “Tôi uống cà phê”. Bạn chưa cần nhớ gì, chỉ cần nhìn ra ba kiểu nét khác nhau.' },
    { gloss: [['私', 'watashi', 'tôi', 'kanji'], ['は', 'wa', 'đánh dấu chủ đề', 'hiragana'], ['コーヒー', 'koohii', 'cà phê', 'katakana'], ['を', 'o', 'đánh dấu tân ngữ', 'hiragana'], ['飲', 'no', 'uống', 'kanji'], ['みます', 'mimasu', 'đuôi lịch sự', 'hiragana']] },
    { list: ['<b>Hiragana</b>: 46 chữ mềm, cong. Ghi từ gốc Nhật và phần ngữ pháp. Học đầu tiên.', '<b>Katakana</b>: 46 chữ gãy góc, đọc cùng những âm đó. Ghi từ mượn và tên nước ngoài.', '<b>Kanji</b>: chữ Hán, mỗi chữ mang nghĩa. Có 2.136 chữ thông dụng, nhưng người Việt đã biết sẵn nhiều âm Hán Việt.'] },
    { h: 'Động từ luôn đứng cuối', p: 'Tiếng Việt nói “tôi uống cà phê”. Tiếng Nhật nói “tôi, cà phê, uống”.' },
    { order: [['Tiếng Việt', ['Tôi', 1], ['uống', 3], ['cà phê', 2]], ['Tiếng Nhật', ['Tôi', 1], ['cà phê', 2], ['uống', 3]]] },
    { p: 'Những chữ nhỏ như は và を gọi là <b>trợ từ</b>. Chúng đứng ngay sau một từ để báo từ đó đóng vai gì trong câu.' },
    { h: 'Phát âm', list: ['Chỉ có năm nguyên âm: a, i, u, ê, ô.', 'Mỗi chữ là một nhịp dài bằng nhau. にほんご có bốn nhịp: ni, ho, n, go.', 'Không có sáu thanh như tiếng Việt, nhưng giọng có lên xuống. Cách tốt nhất là nghe rồi nhại lại.'] }
  ],
  vocab: V(`にほんご|日本語|tiếng Nhật|Nhật Bản ngữ
にほん|日本|Nhật Bản|Nhật Bản
ベトナム|ベトナム|Việt Nam`),
  quiz: [
    ['Nên học loại chữ nào trước?', 'Hiragana', ['Katakana', 'Kanji']],
    ['Từ mượn như “cà phê”, “taxi” viết bằng chữ gì?', 'Katakana', ['Hiragana', 'Kanji']],
    ['Trong câu tiếng Nhật, động từ đứng ở đâu?', 'Cuối câu', ['Đầu câu', 'Ngay sau chủ ngữ']],
    ['“Tôi ăn sushi” theo trật tự tiếng Nhật là:', 'Tôi, sushi, ăn', ['Tôi, ăn, sushi', 'Ăn, tôi, sushi']],
    ['Trợ từ như は và を đứng ở đâu?', 'Ngay sau từ mà nó đánh dấu', ['Ngay trước từ mà nó đánh dấu', 'Luôn ở cuối câu']]
  ] },
{ id: 'h2', sign: 'こんにちは', name: 'Lời chào đầu tiên', kind: 'text',
  body: [
    { h: 'Nói được ngay hôm nay', p: 'Chưa cần đọc được chữ. Bấm vào từng câu để nghe và nói theo ba lần.' },
    { vocab: 1 },
    { h: 'Dùng sao cho đúng', list: ['<b>おはようございます</b> dùng buổi sáng. Với bạn thân, nói gọn <b>おはよう</b>.', 'Đuôi <b>ございます</b> làm câu lịch sự hơn. Với người lạ và người lớn tuổi, cứ giữ đuôi này.', '<b>すみません</b> vừa là “xin lỗi”, vừa là “cho tôi hỏi”, vừa để gọi nhân viên quán.', '<b>さようなら</b> nghe như sẽ lâu mới gặp lại. Hẹn gặp hằng ngày thì nói <b>じゃあ、また</b>.', 'Vừa chào vừa cúi đầu nhẹ, không cần bắt tay.'] },
    { note: 'Chữ は cuối こんにちは và こんばんは viết là “ha” nhưng đọc là “wa”.' }
  ],
  vocab: V(`おはようございます|おはようございます|chào buổi sáng
こんにちは|こんにちは|xin chào (ban ngày)
こんばんは|こんばんは|chào buổi tối
ありがとうございます|ありがとうございます|cảm ơn
すみません|すみません|xin lỗi, cho tôi hỏi
おねがいします|お願いします|làm ơn, nhờ bạn
はい|はい|vâng, đúng
いいえ|いいえ|không
さようなら|さようなら|tạm biệt`),
  quiz: [
    ['9 giờ tối bạn gặp hàng xóm. Bạn nói:', 'こんばんは', ['おはようございます', 'さようなら'], 1],
    ['Bạn muốn gọi nhân viên trong quán:', 'すみません', ['ありがとうございます', 'こんばんは'], 1],
    ['Ai đó nhường ghế cho bạn:', 'ありがとうございます', ['さようなら', 'おねがいします'], 1]
  ] },
{ id: 'h3', sign: 'あいうえお', name: 'Năm nguyên âm', kind: 'kana', kana: 'あいうえお' },
{ id: 'h4', sign: 'かきくけこ', name: 'Hàng KA', kind: 'kana', kana: 'かきくけこ' },
{ id: 'h5', sign: 'さしすせそ', name: 'Hàng SA', kind: 'kana', kana: 'さしすせそ', note: 'Hàng này có một ngoại lệ: không có “si”, し đọc là <b>shi</b>.' },
{ id: 'h6', sign: 'たちつてと', name: 'Hàng TA', kind: 'kana', kana: 'たちつてと', note: 'Hai ngoại lệ: ち đọc là <b>chi</b> và つ đọc là <b>tsu</b>.' },
{ id: 'h7', sign: 'なにぬねの', name: 'Hàng NA', kind: 'kana', kana: 'なにぬねの' },
{ id: 'h8', sign: 'はひふへほ', name: 'Hàng HA', kind: 'kana', kana: 'はひふへほ', note: 'Khi làm trợ từ, は đọc là <b>wa</b> và へ đọc là <b>e</b>.' },
{ id: 'h9', sign: 'まみむめも', name: 'Hàng MA', kind: 'kana', kana: 'まみむめも' },
{ id: 'h10', sign: 'らりるれろ', name: 'Hàng RA', kind: 'kana', kana: 'らりるれろ', note: 'Âm r tiếng Nhật chạm nhẹ đầu lưỡi một lần, nằm giữa “r” và “l” của tiếng Việt.' },
{ id: 'h11', sign: 'やゆよわん', name: 'Hàng YA, WA và ん', kind: 'kana', kana: 'やゆよわをん', note: 'Bạn vừa đủ 46 chữ cơ bản.' },
{ id: 'h12', sign: 'がぎぐげご', name: 'Hai phẩy và khuyên tròn', kind: 'text', chars: 'がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ',
  body: [
    { h: 'Thêm hai phẩy, âm nặng xuống', p: 'Không có chữ mới. Chữ đã học thêm dấu ゛ thì đổi âm theo hàng. Riêng hàng HA còn nhận khuyên tròn ゜ để thành PA.' },
    { shift: [['か', 'が', 'k → g'], ['さ', 'ざ', 's → z'], ['た', 'だ', 't → d'], ['は', 'ば', 'h → b'], ['は', 'ぱ', 'h → p']] },
    { h: 'Bấm để nghe từng chữ', grid: ['がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'] },
    { note: 'じ đọc là <b>ji</b>. ぢ và づ đọc giống じ và ず, hiếm gặp, chỉ cần nhận ra.' },
    { h: 'Từ dùng những chữ này', vocab: 1 }
  ],
  vocab: V(`かぎ|鍵|chìa khoá
みず|水|nước
かぞく|家族|gia đình|gia tộc
ともだち|友達|bạn bè
でんわ|電話|điện thoại|điện thoại
かばん|鞄|cái cặp, túi
ごはん|ご飯|cơm, bữa ăn
えんぴつ|鉛筆|bút chì|duyên bút`) },
{ id: 'h13', sign: 'きょう', name: 'Chữ nhỏ, âm ngắt, âm dài', kind: 'text', combos: 'きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ',
  body: [
    { h: 'ゃ ゅ ょ nhỏ: ghép làm một nhịp', p: 'Chữ cột “i” đi với ゃ, ゅ, ょ viết nhỏ thì đọc liền: き + ゃ = きゃ (kya).' },
    { grid: ['きゃ きゅ きょ', 'しゃ しゅ しょ', 'ちゃ ちゅ ちょ', 'にゃ にゅ にょ', 'ひゃ ひゅ ひょ', 'みゃ みゅ みょ', 'りゃ りゅ りょ'] },
    { h: 'っ nhỏ: ngắt một nhịp', p: 'Dừng hơi một nhịp rồi mới bật phụ âm sau, romaji viết phụ âm kép.' },
    { ex: S(`きて|来て|hãy đến đây
きって|切手|con tem`) },
    { h: 'Âm dài: kéo thêm một nhịp', p: 'Kéo sai độ dài là sang từ khác. お thường kéo dài bằng う, え thường kéo dài bằng い.' },
    { ex: S(`おばさん|おばさん|cô, bác gái
おばあさん|おばあさん|bà
びよういん|美容院|tiệm làm tóc
びょういん|病院|bệnh viện`) },
    { h: 'Từ dùng những âm này', vocab: 1 }
  ],
  vocab: V(`きょう|今日|hôm nay
がっこう|学校|trường học|học hiệu
おちゃ|お茶|trà|trà
しゃしん|写真|bức ảnh|tả chân
りょこう|旅行|du lịch|lữ hành
びょういん|病院|bệnh viện|bệnh viện
おかあさん|お母さん|mẹ
おとうさん|お父さん|bố
きって|切手|con tem`) },

/* ─── Mẫu câu ─── */
{ id: 'c1', sign: 'はじめまして', name: 'Giới thiệu bản thân', kind: 'text',
  body: [
    { pat: ['A', 'は', 'B', 'です'], vi: 'A là B' },
    { list: ['<b>は</b> (đọc “wa”) đứng sau điều bạn đang nói tới.', '<b>です</b> (đọc gần như “des”) đứng cuối, vừa là “là”, vừa làm câu lịch sự.'] },
    { ex: S(`はじめまして。|はじめまして。|Rất vui được gặp bạn.
わたし は リン です。|私はリンです。|Tôi là Linh.
わたし は ベトナムじん です。|私はベトナム人です。|Tôi là người Việt Nam.
わたし は がくせい です。|私は学生です。|Tôi là sinh viên.
どうぞ よろしく おねがいします。|どうぞよろしくお願いします。|Rất mong được bạn giúp đỡ.`) },
    { h: 'Người Nhật nói gọn hơn', list: ['Khi ai cũng hiểu đang nói về mình thì bỏ わたし は: <b>リンです。</b>', 'Gắn <b>さん</b> sau tên người khác, không bao giờ gắn vào tên mình.', 'Tên nước + <b>じん</b> là người nước đó. Tên nước + <b>ご</b> là tiếng nước đó.'] },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`わたし|私|tôi|tư
なまえ|名前|tên|danh tiền
がくせい|学生|sinh viên|học sinh
せんせい|先生|thầy cô giáo|tiên sinh
かいしゃいん|会社員|nhân viên công ty|hội xã viên
ベトナムじん|ベトナム人|người Việt Nam
にほんじん|日本人|người Nhật|Nhật Bản nhân`) },
{ id: 'c2', sign: 'ですか', name: 'Hỏi và nói “không phải”', kind: 'text',
  body: [
    { pat: ['A', 'は', 'B', 'です', 'か'], vi: 'A có phải là B không?' },
    { p: 'Thêm <b>か</b> vào cuối là thành câu hỏi. Trật tự từ giữ nguyên, không cần dấu hỏi.' },
    { pat: ['A', 'は', 'B', 'じゃありません'], vi: 'A không phải là B' },
    { ex: S(`リンさん は がくせい です か。|リンさんは学生ですか。|Linh là sinh viên phải không?
はい、がくせい です。|はい、学生です。|Vâng, tôi là sinh viên.
いいえ、がくせい じゃありません。|いいえ、学生じゃありません。|Không, tôi không phải sinh viên.
やまださん は いしゃ です か。|山田さんは医者ですか。|Anh Yamada là bác sĩ phải không?
あの ひと は だれ です か。|あの人は誰ですか。|Người kia là ai?`) },
    { h: 'Từ để hỏi nằm đúng chỗ của câu trả lời', p: 'Trả lời “Yamada” đứng ở đâu thì だれ (ai) đứng ở đó. Giống tiếng Việt, không phải đảo lên đầu câu như tiếng Anh.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`だれ|誰|ai
なん|何|cái gì|hà
いしゃ|医者|bác sĩ|y giả
てんいん|店員|nhân viên cửa hàng|điếm viên
ひと|人|người|nhân
かんこくじん|韓国人|người Hàn Quốc|Hàn Quốc nhân`) },
{ id: 'c3', sign: 'これそれあれ', name: 'Cái này, cái đó, của ai', kind: 'text',
  body: [
    { h: 'Ba khoảng cách', p: 'Tiếng Nhật chia theo ai đang ở gần vật đó.' },
    { dist: [['これ', 'gần tôi', 'cái này'], ['それ', 'gần bạn', 'cái đó'], ['あれ', 'xa cả hai', 'cái kia']] },
    { pat: ['これ', 'は', 'B', 'です'], vi: 'Cái này là B' },
    { pat: ['A', 'の', 'B'], vi: 'B của A' },
    { p: '<b>の</b> nối hai danh từ. Chủ sở hữu đứng <b>trước</b>, ngược với tiếng Việt: わたし の ほん là “sách của tôi”.' },
    { ex: S(`これ は なん です か。|これは何ですか。|Cái này là cái gì?
それ は わたし の かばん です。|それは私のかばんです。|Cái đó là túi của tôi.
あれ は せんせい の くるま です。|あれは先生の車です。|Cái kia là xe của thầy.
これ は だれ の かさ です か。|これは誰の傘ですか。|Cái này là ô của ai?
これ は にほんご の ほん です。|これは日本語の本です。|Đây là sách tiếng Nhật.`) },
    { note: 'Đi kèm danh từ thì đổi thành この, その, あの: <b>この ほん</b> là “quyển sách này”.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`これ|これ|cái này
それ|それ|cái đó
あれ|あれ|cái kia
ほん|本|quyển sách|bản
くるま|車|xe ô tô|xa
かさ|傘|cái ô
しんぶん|新聞|tờ báo|tân văn
じしょ|辞書|từ điển|từ thư`) },
{ id: 'c4', sign: 'いくら', name: 'Số đếm và giá tiền', kind: 'text', gen: 'num',
  body: [
    { h: 'Mười số là đủ để đếm tới 99', p: 'Ghép như tiếng Việt: 20 là “hai mươi” に じゅう, 35 là “ba mươi lăm” さん じゅう ご.' },
    { num: 1 },
    { pat: ['これ', 'は', 'いくら', 'です', 'か'], vi: 'Cái này bao nhiêu tiền?' },
    { ex: S(`これ は いくら です か。|これはいくらですか。|Cái này bao nhiêu tiền?
ごひゃくえん です。|五百円です。|500 yên ạ.
その かばん は さんぜんえん です。|そのかばんは三千円です。|Cái túi đó 3.000 yên.
コーヒー を ふたつ ください。|コーヒーを二つください。|Cho tôi hai cà phê.`) },
    { note: '4, 7 và 9 có hai cách đọc. Khi đếm, cứ dùng よん, なな, きゅう. Vài số biến âm: 300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3.000 さんぜん, 8.000 はっせん.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`いち|一|số 1|nhất
に|二|số 2|nhị
さん|三|số 3|tam
よん|四|số 4|tứ
ご|五|số 5|ngũ
ろく|六|số 6|lục
なな|七|số 7|thất
はち|八|số 8|bát
きゅう|九|số 9|cửu
じゅう|十|số 10|thập
ひゃく|百|một trăm|bách
せん|千|một nghìn|thiên
えん|円|yên (tiền Nhật)|viên
いくら|いくら|bao nhiêu tiền`) },
{ id: 'c5', sign: 'なんじ', name: 'Mấy giờ, thứ mấy', kind: 'text', gen: 'time',
  body: [
    { pat: ['いま', 'なんじ', 'です', 'か'], vi: 'Bây giờ là mấy giờ?' },
    { p: 'Số + <b>じ</b> là giờ. Thêm <b>はん</b> là rưỡi. Ba giờ đọc đặc biệt: 4 giờ <b>よじ</b>, 7 giờ <b>しちじ</b>, 9 giờ <b>くじ</b>.' },
    { hours: 1 },
    { ex: S(`いま なんじ です か。|今何時ですか。|Bây giờ là mấy giờ?
しちじ はん です。|七時半です。|7 giờ rưỡi.
きょう は げつようび です。|今日は月曜日です。|Hôm nay là thứ hai.
あした は なんようび です か。|明日は何曜日ですか。|Ngày mai là thứ mấy?
かいしゃ は くじ から です。|会社は九時からです。|Công ty làm từ 9 giờ.`) },
    { h: 'Tên các thứ theo mặt trời, mặt trăng và ngũ hành', p: 'Nguyệt, hoả, thuỷ, mộc, kim, thổ, nhật. Nhớ thứ tự này là nhớ cả tuần, bắt đầu từ thứ hai.' },
    { vocab: 1 }
  ],
  vocab: V(`いま|今|bây giờ|kim
あした|明日|ngày mai
きのう|昨日|hôm qua
げつようび|月曜日|thứ hai|nguyệt
かようび|火曜日|thứ ba|hoả
すいようび|水曜日|thứ tư|thuỷ
もくようび|木曜日|thứ năm|mộc
きんようび|金曜日|thứ sáu|kim
どようび|土曜日|thứ bảy|thổ
にちようび|日曜日|chủ nhật|nhật`) },
{ id: 'c6', sign: 'たべます', name: 'Làm gì: động từ và を', kind: 'text',
  body: [
    { pat: ['N', 'を', 'V ます'], vi: 'làm V với N' },
    { p: '<b>を</b> (đọc “ô”) đứng sau thứ bị tác động. Động từ không đổi theo ngôi: tôi, bạn, họ đều là たべます.' },
    { h: 'Đổi đuôi là đổi thì', forms: [['たべます', 'ăn, sẽ ăn'], ['たべません', 'không ăn'], ['たべました', 'đã ăn'], ['たべませんでした', 'đã không ăn']] },
    { ex: S(`わたし は コーヒー を のみます。|私はコーヒーを飲みます。|Tôi uống cà phê.
まいにち にほんご を べんきょうします。|毎日日本語を勉強します。|Ngày nào tôi cũng học tiếng Nhật.
にく を たべません。|肉を食べません。|Tôi không ăn thịt.
きのう えいが を みました。|昨日映画を見ました。|Hôm qua tôi đã xem phim.
なに を たべます か。|何を食べますか。|Bạn ăn gì?`) },
    { note: 'いただきます nói trước khi ăn. ごちそうさまでした nói khi ăn xong.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`たべます|食べます|ăn
のみます|飲みます|uống
みます|見ます|xem, nhìn
ききます|聞きます|nghe, hỏi
よみます|読みます|đọc
かきます|書きます|viết
べんきょうします|勉強します|học|miễn cưỡng
まいにち|毎日|mỗi ngày|mỗi nhật
えいが|映画|phim|ánh hoạ
おんがく|音楽|âm nhạc|âm nhạc`) },
{ id: 'c7', sign: 'いきます', name: 'Đi đâu, bằng gì, ở đâu', kind: 'text',
  body: [
    { pat: ['Nơi chốn', 'へ', 'いきます'], vi: 'đi tới nơi đó' },
    { pat: ['Phương tiện', 'で', 'いきます'], vi: 'đi bằng phương tiện đó' },
    { pat: ['Nơi chốn', 'で', 'V ます'], vi: 'làm V ở nơi đó' },
    { p: 'Trợ từ <b>へ</b> đọc là “ê”. Bạn cũng sẽ gặp <b>に</b> thay cho へ, nghĩa gần như nhau.' },
    { ex: S(`どこ へ いきます か。|どこへ行きますか。|Bạn đi đâu?
がっこう へ いきます。|学校へ行きます。|Tôi đi tới trường.
でんしゃ で かいしゃ へ いきます。|電車で会社へ行きます。|Tôi đi làm bằng tàu điện.
うち で ごはん を たべます。|うちでご飯を食べます。|Tôi ăn cơm ở nhà.
らいねん にほん へ いきます。|来年日本へ行きます。|Sang năm tôi đi Nhật.`) },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`いきます|行きます|đi
きます|来ます|đến
かえります|帰ります|về nhà
どこ|どこ|ở đâu
かいしゃ|会社|công ty|hội xã
うち|うち|nhà (của mình)
えき|駅|nhà ga|dịch
でんしゃ|電車|tàu điện|điện xa
ひこうき|飛行機|máy bay|phi hành cơ
らいねん|来年|năm sau|lai niên`) },
{ id: 'c8', sign: 'どこですか', name: 'Có gì, ở đâu', kind: 'text',
  body: [
    { h: 'Hai chữ “có”', forms: [['あります', 'đồ vật, cây cối, nơi chốn'], ['います', 'người và động vật']] },
    { pat: ['Nơi', 'に', 'N', 'が', 'あります'], vi: 'Ở nơi đó có N' },
    { pat: ['N', 'は', 'どこ', 'です', 'か'], vi: 'N ở đâu?' },
    { ex: S(`トイレ は どこ です か。|トイレはどこですか。|Nhà vệ sinh ở đâu?
えき は どこ に あります か。|駅はどこにありますか。|Nhà ga ở đâu?
つくえ の うえ に ほん が あります。|机の上に本があります。|Trên bàn có quyển sách.
うち に ねこ が います。|うちに猫がいます。|Nhà tôi có mèo.
コンビニ は えき の となり です。|コンビニは駅の隣です。|Cửa hàng tiện lợi ở cạnh nhà ga.`) },
    { note: 'Từ chỉ vị trí đứng sau vật mốc: つくえ <b>の うえ</b> là “trên bàn”, えき <b>の となり</b> là “cạnh nhà ga”.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`うえ|上|trên|thượng
した|下|dưới|hạ
なか|中|trong|trung
まえ|前|trước|tiền
うしろ|後ろ|sau|hậu
となり|隣|bên cạnh|lân
つくえ|机|cái bàn
へや|部屋|căn phòng
トイレ|トイレ|nhà vệ sinh
コンビニ|コンビニ|cửa hàng tiện lợi`) },
{ id: 'c9', sign: 'おいしい', name: 'Khen, chê, tả', kind: 'text',
  body: [
    { h: 'Hai loại tính từ', p: 'Khác nhau ở chỗ nối với danh từ và cách nói “không”.' },
    { two: [['Đuôi い', [['おいしい です', 'ngon'], ['おいしくない です', 'không ngon'], ['おいしい ラーメン', 'mì ramen ngon']]], ['Loại な', [['しずか です', 'yên tĩnh'], ['しずか じゃありません', 'không yên tĩnh'], ['しずか な まち', 'thị trấn yên tĩnh']]]] },
    { p: 'Tính từ đứng <b>trước</b> danh từ, ngược với tiếng Việt.' },
    { ex: S(`この ラーメン は おいしい です。|このラーメンはおいしいです。|Mì ramen này ngon.
きょう は さむい です。|今日は寒いです。|Hôm nay lạnh.
この かばん は たかくない です。|このかばんは高くないです。|Cái túi này không đắt.
にほん は きれい な くに です。|日本はきれいな国です。|Nhật Bản là một đất nước đẹp.
おおきい いぬ が います。|大きい犬がいます。|Có một con chó to.`) },
    { note: 'きれい kết thúc bằng い nhưng lại thuộc loại な. いい (tốt) phủ định thành よくない.' },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`おいしい|美味しい|ngon
たかい|高い|đắt, cao|cao
やすい|安い|rẻ|an
おおきい|大きい|to|đại
ちいさい|小さい|nhỏ|tiểu
あつい|暑い|nóng|thử
さむい|寒い|lạnh|hàn
いい|いい|tốt
しずか|静か|yên tĩnh|tĩnh
きれい|きれい|đẹp, sạch
げんき|元気|khoẻ|nguyên khí`) },
{ id: 'c10', sign: 'ください', name: 'Xin, nhờ và muốn', kind: 'text',
  body: [
    { pat: ['N', 'を', 'ください'], vi: 'Cho tôi N' },
    { pat: ['V', 'たい', 'です'], vi: 'Tôi muốn V' },
    { p: 'Bỏ ます, thêm <b>たい</b>: たべます → たべたい, いきます → いきたい. Chỉ dùng cho mong muốn của chính mình, hoặc để hỏi người đối diện.' },
    { ex: S(`みず を ください。|水をください。|Cho tôi nước.
すし を たべたい です。|寿司を食べたいです。|Tôi muốn ăn sushi.
にほん へ いきたい です。|日本へ行きたいです。|Tôi muốn đi Nhật.
もう いちど おねがいします。|もう一度お願いします。|Xin nói lại một lần nữa.
ゆっくり はなして ください。|ゆっくり話してください。|Xin nói chậm thôi.
にほんご が すこし わかります。|日本語が少しわかります。|Tôi hiểu một chút tiếng Nhật.`) },
    { h: 'Ba câu cứu nguy', list: ['<b>わかりません</b>: Tôi không hiểu.', '<b>えいご で いい です か</b>: Nói tiếng Anh được không?', '<b>だいじょうぶ です</b>: Không sao, tôi ổn. Cũng dùng để từ chối nhẹ nhàng.'] },
    { h: 'Từ mới', vocab: 1 }
  ],
  vocab: V(`わかります|分かります|hiểu
わかりません|分かりません|không hiểu
もう いちど|もう一度|một lần nữa
ゆっくり|ゆっくり|chậm rãi, thong thả
すこし|少し|một chút|thiểu
だいじょうぶ|大丈夫|không sao, ổn|đại trượng phu
メニュー|メニュー|thực đơn
おかいけい|お会計|tính tiền|hội kế`) },

/* ─── Katakana ─── */
{ id: 'k1', sign: 'アイウエオ', name: 'Hàng A và KA', kind: 'kana', kana: 'アイウエオカキクケコ', note: 'Gạch ー kéo dài nguyên âm đứng trước: ケーキ đọc là <b>keeki</b>.' },
{ id: 'k2', sign: 'サシスセソ', name: 'Hàng SA và TA', kind: 'kana', kana: 'サシスセソタチツテト', note: 'シ hất nét dài từ dưới lên. ツ kéo nét dài từ trên xuống. Xem chiều nét khi tập viết sẽ hết nhầm.' },
{ id: 'k3', sign: 'ナニヌネノ', name: 'Hàng NA và HA', kind: 'kana', kana: 'ナニヌネノハヒフヘホ' },
{ id: 'k4', sign: 'マミムメモ', name: 'Hàng MA và RA', kind: 'kana', kana: 'マミムメモラリルレロ' },
{ id: 'k5', sign: 'ヤユヨワン', name: 'Hàng YA, WA và ン', kind: 'kana', kana: 'ヤユヨワヲン', note: 'So cặp ソ và ン: ソ kéo xuống, ン hất lên.' },
{ id: 'k6', sign: 'ベトナム', name: 'Đọc từ mượn và viết tên mình', kind: 'text',
  body: [
    { h: 'Đọc to lên sẽ đoán ra', p: 'Phần lớn từ katakana đến từ tiếng Anh, đọc theo âm Nhật. Người Nhật hay rút gọn: パソコン là “personal computer”.' },
    { vocab: 1 },
    { h: 'Âm tiếng Nhật vốn không có', p: 'Dùng nguyên âm viết nhỏ để ghép.', grid: ['ファ フィ フェ フォ', 'ティ ディ ウィ ウェ', 'シェ ジェ チェ ウォ'] },
    { h: 'Tên người Việt viết thế nào', p: 'Viết theo âm nghe được, nên một tên có thể có vài cách viết. Hãy chọn một cách và dùng thống nhất trên giấy tờ.' },
    { ex: S(`グエン|グエン|Nguyễn
チャン|チャン|Trần
リン|リン|Linh
フオン|フオン|Hương hoặc Phương
トゥアン|トゥアン|Tuấn
ミン|ミン|Minh`) }
  ],
  vocab: V(`ベトナム|ベトナム|Việt Nam
スーパー|スーパー|siêu thị
レストラン|レストラン|nhà hàng
パソコン|パソコン|máy tính
アルバイト|アルバイト|việc làm thêm
エレベーター|エレベーター|thang máy
チケット|チケット|vé
パスポート|パスポート|hộ chiếu
スマホ|スマホ|điện thoại thông minh`) },

/* ─── Kanji ─── */
{ id: 'n1', sign: '一二三', read: 'いち に さん', name: 'Con số', kind: 'kanji', kanji: '一二三四五六七八九十百千' },
{ id: 'n2', sign: '日月火水', read: 'ひ つき ひ みず', name: 'Bảy ngày trong tuần', kind: 'kanji', kanji: '日月火水木金土' },
{ id: 'n3', sign: '人女子', read: 'ひと おんな こ', name: 'Con người', kind: 'kanji', kanji: '人男女子口手目' },
{ id: 'n4', sign: '山川上下', read: 'やま かわ うえ した', name: 'Thiên nhiên và vị trí', kind: 'kanji', kanji: '山川上下中大小本' },
{ id: 'n5', sign: '学生', read: 'がくせい', name: 'Lối tắt Hán Việt', kind: 'text', hv: 1,
  body: [
    { h: 'Bạn đã biết hàng nghìn từ', p: 'Tiếng Việt và tiếng Nhật cùng mượn từ chữ Hán. Biết âm Hán Việt là đoán được nghĩa, nhiều khi đoán được cả âm.' },
    { vocab: 1 },
    { h: 'Vài quy luật âm hay gặp', list: ['Đuôi <b>-c, -ch</b> thường thành <b>く</b> hoặc <b>き</b>: học → がく, lục → ろく.', 'Đuôi <b>-t</b> thường thành <b>つ</b> hoặc <b>ち</b>: thất → しち, bát → はち, nhật → にち.', 'Đuôi <b>-n, -m</b> thường thành <b>ん</b>: an toàn → あんぜん, tam → さん.', 'Đuôi <b>-ng, -nh</b> thường thành âm dài: học sinh → がくせい, không → くう.'] },
    { h: 'Bẫy: cùng chữ, khác nghĩa', ex: S(`べんきょう|勉強|học (chữ Hán là “miễn cưỡng”)
てがみ|手紙|lá thư (chữ Hán là “thủ chỉ”)
だいじょうぶ|大丈夫|không sao (chữ Hán là “đại trượng phu”)`) }
  ],
  vocab: V(`がくせい|学生|sinh viên, học sinh|học sinh
だいがく|大学|đại học|đại học
でんわ|電話|điện thoại|điện thoại
ちゅうい|注意|chú ý|chú ý
あんぜん|安全|an toàn|an toàn
じかん|時間|thời gian|thời gian
こくさい|国際|quốc tế|quốc tế
けっこん|結婚|kết hôn|kết hôn
かんどう|感動|cảm động|cảm động
てんき|天気|thời tiết|thiên khí
としょかん|図書館|thư viện|đồ thư quán
しんぶん|新聞|tờ báo|tân văn`) }
];
