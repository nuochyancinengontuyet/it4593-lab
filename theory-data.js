// IT4593 LAB — 100 Câu hỏi Trắc nghiệm Lý thuyết (SoICT - HUST)
// Đầy đủ 5 Phần (Chương 1, 2, 3, 4, 11) & Bảng đáp án chuẩn, hỗ trợ KaTeX inline

window.IT4593_THEORY_PARTS = [
  { id: 1, chapter: 1, title: 'Phần I · Tổng quan & Giới thiệu KTTT (Chương 1)', short: 'Phần I · Ch.1' },
  { id: 2, chapter: 2, title: 'Phần II · Tín hiệu & Phân loại tín hiệu (Chương 2)', short: 'Phần II · Ch.2' },
  { id: 3, chapter: 3, title: 'Phần III · Hệ thống truyền thông kỹ thuật số (Chương 3)', short: 'Phần III · Ch.3' },
  { id: 4, chapter: 4, title: 'Phần IV · Không gian tín hiệu & Gram-Schmidt (Chương 4)', short: 'Phần IV · Ch.4' },
  { id: 5, chapter: 11, title: 'Phần V · Điều chế số m-ASK & m-PSK (Chương 11)', short: 'Phần V · Ch.11' }
];

// Format mỗi mục: [số câu, partId, chapter, prompt, [A, B, C, D], correctIndex (0=A,1=B,2=C,3=D)]

// Giải thích chi tiết cho trọn bộ 100 câu lý thuyết (hỗ trợ KaTeX inline)
window.IT4593_THEORY_EXPLANATIONS = {
  "1": {
    "hint": "Hãy nghĩ đến dòng chảy thông tin từ nguồn tới đích thay vì việc lưu trữ cục bộ.",
    "why": "Bản chất của truyền thông là quá trình chuyển vận thông tin có ý nghĩa từ một điểm phát (transmitter/source) qua môi trường truyền dẫn đến điểm thu (receiver/destination) để phục vụ giao tiếp, trao đổi và ra quyết định giữa người dùng hoặc thiết bị.",
    "trap": "Các phương án sai thu hẹp vai trò thành lưu trữ cục bộ (nhiệm vụ của bộ nhớ/ổ cứng), biến đổi ngược từ số sang tương tự (chỉ là một bước kỹ thuật phụ) hoặc đòi hỏi bỏ môi trường vật lý — điều bất khả thi về mặt vật lý.",
    "hook": "Truyền thông = Đưa thông tin từ Phát → Thu qua kênh vật lý."
  },
  "2": {
    "hint": "Một liên kết truyền thông tối thiểu cần nơi gửi, đường đi và nơi nhận.",
    "why": "Mô hình tổng quát kinh điển của Shannon–Weaver chỉ ra 3 khối cốt lõi không thể thiếu của mọi hệ thống truyền thông: bên phát (biến đổi thông tin thành tín hiệu phù hợp), môi trường/kênh truyền dẫn (cáp, quang, không khí mang tín hiệu đi) và bên thu (khôi phục thông tin từ tín hiệu nhận được).",
    "trap": "Router, switch hay bộ lọc thông thấp chỉ là thiết bị/khối con trong các hệ thống cụ thể, không phải 3 thành phần tổng quát nhất áp dụng cho mọi hệ thống truyền thông.",
    "hook": "Kiến trúc tối giản: Phát (Tx) → Kênh (Channel) → Thu (Rx)."
  },
  "3": {
    "hint": "Bắt đầu từ số liệu thô chưa có ngữ cảnh, sau cùng mới là lợi ích thực tế.",
    "why": "Trong tháp DIKW/DIKV: Dữ liệu (Data) là các ký hiệu/con số thô → khi đặt vào ngữ cảnh sẽ thành Thông tin (Information) → khi hiểu quy luật, mối liên hệ sẽ thành Tri thức (Knowledge) → khi áp dụng vào thực tiễn để ra quyết định hữu ích sẽ tạo ra Giá trị (Value).",
    "trap": "Đừng đảo giữa Tri thức và Thông tin: dữ liệu phải có ngữ cảnh thành thông tin trước, rồi từ nhiều thông tin mới rút ra tri thức.",
    "hook": "Tháp tiến hóa: Dữ liệu → Thông tin → Tri thức → Giá trị."
  },
  "4": {
    "hint": "Hãy nghĩ đến bản chất hoạt động nhị phân của vi xử lý và máy tính.",
    "why": "Máy tính và các bộ xử lý tín hiệu số (DSP) hoạt động dựa trên đại số Boole và các chuỗi bit nhị phân ($0/1$) nên chỉ xử lý được dữ liệu rời rạc dạng số. Do đó, tín hiệu tương tự liên tục từ tự nhiên (giọng nói, nhiệt độ, ánh sáng) phải được số hóa trước khi xử lý, nén hoặc lưu trữ bằng máy tính.",
    "trap": "Tín hiệu tương tự vẫn truyền qua sóng vô tuyến được (AM/FM) và có biên độ liên tục (không rời rạc). Tín hiệu số cũng vẫn cần băng thông khi truyền dẫn.",
    "hook": "Thế giới thật = Analog; Máy tính = Digital ⇒ bắt buộc số hóa."
  },
  "5": {
    "hint": "Xử lý trục thời gian trước, rồi đến trục biên độ, cuối cùng mới chuyển sang bit.",
    "why": "Để chuyển hàm liên tục $x(t)$ thành chuỗi bit: (1) Lấy mẫu (sampling) để rời rạc hóa trục thời gian $t = nT_s$; (2) Lượng tử hóa (quantization) để rời rạc hóa biên độ về hữu hạn mức; (3) Mã hóa (encoding) để gán mỗi mức rời rạc thành một từ mã nhị phân.",
    "trap": "Lỗi kinh điển là đảo thứ tự lấy mẫu và lượng tử hóa, hoặc đặt mã hóa lên đầu. Chỉ sau khi biên độ đã hữu hạn mức mới có thể gán mã nhị phân.",
    "hook": "Số hóa 3 bước: Lấy mẫu (thời gian) → Lượng tử (biên độ) → Mã hóa (bit)."
  },
  "6": {
    "hint": "Bước này làm tròn biên độ liên tục về một tập hữu hạn các mức.",
    "why": "Sau khi lấy mẫu, mỗi mẫu vẫn là một số thực liên tục có vô số giá trị khả dĩ. Lượng tử hóa (quantization) ánh xạ mỗi giá trị thực đó về mức rời rạc gần nhất trong một tập hữu hạn $L$ mức (ví dụ $L = 2^b$ mức với $b$ bit/mẫu), tạo ra một sai số nhỏ gọi là sai số lượng tử.",
    "trap": "Đo giá trị biên độ tại các thời điểm rời rạc là bước lấy mẫu (sampling). Biến thành sóng hình sin là điều chế sóng mang. Thêm bit dư chống lỗi là mã hóa kênh.",
    "hook": "Lấy mẫu cắt thời gian; Lượng tử làm tròn biên độ."
  },
  "7": {
    "hint": "Càng nhiều mức chia nhỏ trên cùng thang đo thì sai số làm tròn thay đổi thế nào?",
    "why": "Nếu dùng $b$ bit/mẫu thì số mức lượng tử là $L = 2^b$ và bước lượng tử $\\Delta = \\dfrac{V_{\\max} - V_{\\min}}{L}$ giảm theo hàm mũ. Vì sai số lượng tử cực đại tỉ lệ với $\\Delta/2$, tăng $b$ làm giảm sai số lượng tử (chất lượng khôi phục tốt hơn), nhưng cái giá phải trả là mỗi mẫu tốn nhiều bit hơn nên dung lượng lưu trữ/tốc độ bit tăng lên.",
    "trap": "Không có chuyện tăng độ phân giải mà dung lượng lại giảm, hay không đổi sai số. Đây luôn là bài toán đánh đổi giữa chất lượng ($\\mathrm{SQNR}$ tăng ~6 dB mỗi +1 bit) và dung lượng.",
    "hook": "Tăng bit $b$ ⇒ bước $\\Delta$ nhỏ ⇒ sai số giảm, dung lượng tăng."
  },
  "8": {
    "hint": "Khác với tín hiệu liên tục, bộ lặp số có thể quyết định lại giá trị 0/1 sạch.",
    "why": "Trên đường truyền dài có nhiều chặng lặp (repeater), với tín hiệu tương tự, mỗi lần khuếch đại sẽ khuếch đại luôn cả nhiễu tích lũy từ chặng trước. Ngược lại, tín hiệu số chỉ nhận các mức rời rạc (ví dụ $0/1$): chừng nào nhiễu chưa vượt ngưỡng quyết định, bộ lặp tái tạo lại xung sạch nguyên vẹn nên nhiễu không bị cộng dồn.",
    "trap": "Tín hiệu số không 'miễn nhiễm hoàn toàn' với nhiễu (nếu nhiễu quá lớn sẽ vượt ngưỡng gây lỗi bit), vẫn bị suy hao theo khoảng cách và vẫn cần mã hóa kênh để sửa lỗi.",
    "hook": "Repeater số: Tái tạo sạch ⇒ chặn đứng nhiễu tích lũy."
  },
  "9": {
    "hint": "Khối này đứng sát nguồn tin để làm gọn dữ liệu trước khi gửi đi.",
    "why": "Mã hóa nguồn (source coding) khai thác sự tương quan và dư thừa tự nhiên trong dữ liệu gốc (ví dụ các ký tự lặp, tần số không nghe được) để biểu diễn cùng một lượng thông tin bằng ít bit hơn trung bình — tức là nén dữ liệu nhằm tiết kiệm băng thông và dung lượng.",
    "trap": "Đừng nhầm với Mã hóa kênh (channel coding): mã hóa nguồn bỏ bớt dư thừa để nén, còn mã hóa kênh chủ động thêm dư thừa có kiểm soát để chống nhiễu.",
    "hook": "Mã hóa nguồn = Bỏ dư thừa (nén dữ liệu)."
  },
  "10": {
    "hint": "Tìm ví dụ có hành động nén/loại bỏ thông tin dư thừa.",
    "why": "MP3 là thuật toán nén âm thanh có mất mát dựa trên mô hình tâm âm học: nó loại bỏ các thành phần tần số tai người khó/không nghe thấy và khai thác độ dư thừa để giảm mạnh số bit/giây cần lưu hoặc truyền — đúng bản chất của mã hóa nguồn.",
    "trap": "Mã sửa lỗi (FEC) là mã hóa kênh; cáp đồng trục là kênh truyền dẫn; bộ lọc phối hợp (matched filter) là khối thu tối đa hóa $\\mathrm{SNR}$.",
    "hook": "Nén MP3/JPEG/ZIP/Huffman = Mã hóa nguồn."
  },
  "11": {
    "hint": "Khối này hoạt động ngược lại với mã hóa nguồn để bảo vệ bit trên kênh nhiễu.",
    "why": "Kênh truyền thực tế luôn gây nhiễu, méo và suy hao làm lật bit. Mã hóa kênh (channel coding) bổ sung các bit kiểm tra/dư thừa theo quy luật toán học (như bit chẵn lẻ, Hamming, CRC, LDPC, Turbo) để bên thu có thể phát hiện và thậm chí tự sửa các bit bị lỗi mà không cần truyền lại.",
    "trap": "Đừng nhầm với nén dữ liệu (mã hóa nguồn) hay thay đổi số mức lượng tử (khối ADC).",
    "hook": "Mã hóa kênh = Thêm dư thừa có cấu trúc để phát hiện & sửa lỗi."
  },
  "12": {
    "hint": "Đây là 'con đường' vật lý nối giữa máy phát và máy thu.",
    "why": "Kênh truyền dẫn (transmission channel) là môi trường vật lý cho phép sóng điện từ, ánh sáng hoặc dòng điện mang tín hiệu lan truyền từ đầu phát sang đầu thu — bao gồm kênh hữu tuyến (cáp đồng xoắn đôi, cáp đồng trục, sợi quang) và kênh vô tuyến (không gian tự do).",
    "trap": "Thuật toán nén nằm ở phía phát, thiết bị đầu cuối là nguồn/đích, chuỗi bit sau giải mã là đầu ra phía thu — không phải môi trường truyền dẫn.",
    "hook": "Kênh truyền = Môi trường vật lý (cáp, quang, sóng vô tuyến)."
  },
  "13": {
    "hint": "Từ khóa là 'diện rộng' (large-scale) — thay đổi chậm trên khoảng cách lớn.",
    "why": "Trong truyền thông vô tuyến, fading diện rộng (large-scale fading) mô tả sự suy giảm công suất trung bình trên quy mô hàng chục đến hàng trăm bước sóng, gồm 2 thành phần chính: suy hao đường truyền theo khoảng cách (pathloss) và che khuất ngẫu nhiên do địa hình/vật cản lớn như tòa nhà, đồi núi (shadow fading).",
    "trap": "Sự giao thoa đa đường ở quy mô bước sóng là fading diện hẹp (small-scale fading). AWGN là nhiễu cộng nhiệt ở máy thu; sai số lượng tử sinh ra ở khối ADC.",
    "hook": "Large-scale fading = Pathloss (khoảng cách) + Shadowing (che khuất)."
  },
  "14": {
    "hint": "Từ khóa là 'diện hẹp' (small-scale) — liên quan đến nhiều tia sóng phản xạ đến cùng lúc.",
    "why": "Fading diện hẹp (small-scale fading) mô tả sự thăng giáng nhanh của biên độ và pha tín hiệu thu khi người dùng chỉ dịch chuyển cỡ nửa bước sóng, nguyên nhân do nhiều bản sao của sóng phát đi theo các đường phản xạ/nhiễu xạ khác nhau (đa đường — multipath) cộng hưởng tăng cường hoặc triệt tiêu lẫn nhau tại ăng-ten thu.",
    "trap": "Suy giảm công suất trung bình theo khoảng cách lớn và che chắn bởi tòa nhà cao tầng thuộc fading diện rộng (large-scale fading). Sợi cáp quang không có fading đa đường vô tuyến.",
    "hook": "Small-scale fading = Đa đường (multipath) gây thăng giáng nhanh."
  },
  "15": {
    "hint": "Xung vuông có phổ vô hạn gây nhiễu sang ký hiệu bên cạnh — bộ tạo dạng xung khắc phục điều này.",
    "why": "Các xung dữ liệu rời rạc nếu dùng xung chữ nhật sẽ chiếm băng thông rất rộng. Bộ tạo dạng xung (pulse shaping filter, điển hình là cos nâng — raised-cosine) biến đổi ký hiệu thành dạng sóng có phổ gọn trong băng thông cho phép đồng thời đảm bảo điều kiện Nyquist để tại thời điểm lấy mẫu các xung không chồng lấn gây giao thoa liên ký hiệu (ISI).",
    "trap": "Bộ tạo dạng xung không làm tăng nhiễu, không giải mã ngược và không thay thế khối mã hóa nguồn.",
    "hook": "Pulse shaping (RC/RRC) = Gọn băng thông + Triệt tiêu ISI."
  },
  "16": {
    "hint": "Xét cả hai yếu tố: tính chất trong miền tần số ('trắng') và phân bố biên độ ('Gaussian').",
    "why": "AWGN là mô hình lý tưởng hóa chuẩn của nhiễu nhiệt: từ 'trắng' (White) nghĩa là mật độ phổ công suất phẳng $S_n(f) = N_0/2$ trên mọi tần số; 'cộng' (Additive) nghĩa là cộng tuyến tính $r(t) = s(t) + n(t)$; 'Gaussian' nghĩa là biên độ tại mỗi thời điểm tuân theo phân bố chuẩn $\\mathcal{N}(0, \\sigma^2)$, cực kỳ thuận lợi cho phân tích và tính xác suất lỗi bằng hàm $Q/\\operatorname{erfc}$.",
    "trap": "AWGN không chỉ nằm ở một tần số (phổ của nó trải phẳng mọi tần số), không tất định (là quá trình ngẫu nhiên) và xuất hiện ở cả kênh hữu tuyến lẫn vô tuyến.",
    "hook": "AWGN: Phổ phẳng ($N_0/2$) + Cộng tuyến tính + Phân bố chuẩn."
  },
  "17": {
    "hint": "Tên gọi 'matched' nghĩa là phối hợp đáp ứng xung với dạng sóng phát để tối ưu tín hiệu so với nhiễu.",
    "why": "Theo bất đẳng thức Cauchy–Schwarz, với tín hiệu biết trước truyền qua kênh AWGN, bộ lọc tuyến tính cho tỷ lệ công suất tín hiệu trên nhiễu ($\\mathrm{SNR}$) tại thời điểm lấy mẫu $t = T$ lớn nhất chính là bộ lọc phối hợp (matched filter) có đáp ứng xung $h(t) = s^*(T - t)$.",
    "trap": "Bộ lọc phối hợp không khuếch đại đều nhiễu ngoài băng (ngược lại còn nén nhiễu ngoài dải tần của tín hiệu), không nén dữ liệu và không phát ngược sóng mang.",
    "hook": "Matched filter = Tối đa hóa $\\mathrm{SNR}$ ngay tại thời điểm lấy mẫu."
  },
  "18": {
    "hint": "Lấy mẫu lệch thời điểm hoặc lệch tần số sẽ làm sai biên độ/pha của ký hiệu thu được.",
    "why": "Ở phía thu, để đọc đúng biên độ/pha tối ưu (nơi mắt biểu đồ mở rộng nhất và không bị ISI), đồng hồ lấy mẫu phải khóa đúng chu kỳ/pha ký hiệu $t_0 + nT$ và sóng mang nội bộ phải khớp tần số, pha với sóng mang phát. Đó chính là vai trò của khối đồng bộ thời gian và tần số.",
    "trap": "Đồng bộ không thêm bit dư (mã hóa kênh), không số hóa nguồn analog (ADC) và không đổi sơ đồ gán nhãn bit (mapper).",
    "hook": "Đồng bộ = Lấy mẫu đúng thời điểm đỉnh ký hiệu & khớp sóng mang."
  },
  "19": {
    "hint": "Trong không gian Euclid có nhiễu Gaussian tròn đều, xác suất lớn nhất tương ứng với khoảng cách thế nào?",
    "why": "Với kênh AWGN có nhiễu Gaussian độc lập cùng phương sai trên các chiều, hàm hợp lý (likelihood) là $p(\\mathbf{r} \\mid \\mathbf{s}_i) \\propto \\exp\\!\\left(-\\dfrac{\\|\\mathbf{r} - \\mathbf{s}_i\\|^2}{N_0}\\right)$. Tối đa hóa xác suất này tương đương tuyệt đối với tối thiểu hóa bình phương khoảng cách Euclid $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2$ — tức chọn ký hiệu gần điểm quan sát nhất.",
    "trap": "Chọn điểm có năng lượng lớn nhất hay xa gốc nhất sẽ sai hoàn toàn khi các ký hiệu có năng lượng khác nhau (như $m$-PAM hoặc $m$-QAM).",
    "hook": "ML trong kênh AWGN = Quy tắc khoảng cách Euclid nhỏ nhất (Nearest Neighbor)."
  },
  "20": {
    "hint": "Khối này là đối ngẫu phía thu của Mã hóa kênh (channel coding).",
    "why": "Ở phía phát, mã hóa kênh đã thêm các bit dư thừa có cấu trúc toán học. Sang phía thu, khối giải mã kênh (channel decoding) kiểm tra lại các ràng buộc toán học giữa các bit thu được với bit dư thừa đó để phát hiện và sửa các lỗi sinh ra bởi nhiễu kênh trước khi đưa dữ liệu sang giải mã nguồn.",
    "trap": "Loại bỏ tần số tai không nghe được thuộc giải mã/mã hóa nguồn (như MP3). Điều chế lên sóng mang là việc ở phía phát.",
    "hook": "Giải mã kênh = Dùng bit dư thừa để phát hiện & sửa lỗi."
  },
  "21": {
    "hint": "Trong toán học và kỹ thuật, tín hiệu được biểu diễn như một hàm của biến độc lập (thường là thời gian).",
    "why": "Tín hiệu là biểu diễn vật lý/toán học của thông tin, được mô hình hóa như một hàm số $x(t)$ (liên tục) hoặc $x[n]$ (rời rạc) phụ thuộc vào một hay nhiều biến độc lập như thời gian, không gian (ảnh 2D) hay tần số.",
    "trap": "Hằng số không đổi không mang thông tin mới; thiết bị khuếch đại là phần cứng xử lý tín hiệu; giao thức định tuyến thuộc tầng mạng máy tính.",
    "hook": "Tín hiệu = Hàm toán học mang thông tin biến thiên theo thời gian."
  },
  "22": {
    "hint": "Mỗi loại tín hiệu (liên tục/rời rạc, năng lượng/công suất...) đòi hỏi công cụ toán và mạch xử lý khác nhau.",
    "why": "Phân loại tín hiệu giúp kỹ sư biết chính xác phải dùng công cụ toán học nào (chuỗi Fourier hay biến đổi Fourier, năng lượng hay công suất, thống kê hay tất định) và chọn đúng phần cứng/thuật toán (bộ lọc số/tương tự, bộ mã hóa, định dạng lưu trữ và kỹ thuật truyền dẫn).",
    "trap": "Phân loại không thể loại bỏ bộ thu hay ép tín hiệu ngẫu nhiên thành tất định — nó chỉ giúp ta hiểu đúng bản chất để thiết kế hợp lý.",
    "hook": "Phân loại tín hiệu = Chọn đúng công cụ toán & kiến trúc xử lý."
  },
  "23": {
    "hint": "Nhớ danh sách: liên tục/rời rạc, tương tự/số, tuần hoàn/không tuần hoàn, năng lượng/công suất, ngẫu nhiên/tất định.",
    "why": "Giáo trình IT4593 Chương 2 hệ thống hóa đúng 5 cặp tiêu chí phân loại cơ bản: (1) Liên tục / Rời rạc (theo biến thời gian); (2) Tương tự / Số (theo biên độ); (3) Tuần hoàn / Không tuần hoàn; (4) Năng lượng / Công suất; (5) Tất định / Ngẫu nhiên.",
    "trap": "Con số 3, 4 hay 7 là bẫy nhớ thiếu cặp tiêu chí (thường sinh viên quên cặp Tất định/Ngẫu nhiên hoặc gộp Liên tục/Rời rạc với Tương tự/Số).",
    "hook": "Chương 2 có đúng 5 cặp phân loại tín hiệu cơ bản."
  },
  "24": {
    "hint": "Mỗi cặp phải mô tả thuộc tính nội tại của chính tín hiệu, không phải tên công nghệ mạng hay bước xử lý.",
    "why": "5 cặp phân loại chuẩn của tín hiệu gồm: miền thời gian (Liên tục/Rời rạc), miền biên độ (Tương tự/Số), tính lặp lại (Tuần hoàn/Không tuần hoàn), đặc trưng năng lượng/công suất (Năng lượng/Công suất) và tính dự đoán trước (Ngẫu nhiên/Tất định).",
    "trap": "2G/3G/4G/5G là công nghệ mạng; Lấy mẫu/Mã hóa/Điều chế là các quá trình xử lý tín hiệu, không phải tên loại tín hiệu.",
    "hook": "5 cặp: Thời gian · Biên độ · Chu kỳ · Năng lượng/Công suất · Xác suất."
  },
  "25": {
    "hint": "Liên tục hay rời rạc là xét trên trục hoành (thời gian), không phải trục tung (biên độ).",
    "why": "Tiêu chí phân biệt tín hiệu liên tục $x(t)$ và rời rạc $x[n]$ nằm ở miền xác định của biến độc lập (trục thời gian): tín hiệu liên tục xác định tại mọi thời điểm $t \\in \\mathbb{R}$, còn tín hiệu rời rạc chỉ xác định tại một tập đếm được các thời điểm $t_n = nT_s$.",
    "trap": "Đừng nhầm với phân loại Tương tự/Số (xét theo trục biên độ), Tuần hoàn (tính lặp), hay Tất định/Ngẫu nhiên (mô tả bằng công thức).",
    "hook": "Liên tục/Rời rạc ⇒ xét TRỤC THỜI GIAN (biến độc lập)."
  },
  "26": {
    "hint": "Nếu liên tục/rời rạc xét trục thời gian, thì tương tự/số xét trục còn lại.",
    "why": "Tín hiệu tương tự (analog) có thể nhận vô số giá trị biên độ liên tục trong một khoảng giá trị. Trong khi đó, tín hiệu số (digital) chỉ được phép nhận giá trị biên độ thuộc một tập hợp hữu hạn các mức rời rạc (ví dụ $2$ mức $0/1$ hoặc $2^b$ mức sau lượng tử hóa).",
    "trap": "Cả tín hiệu tương tự lẫn tín hiệu số đều có thể tuần hoàn hoặc không tuần hoàn; tín hiệu số vẫn bị ảnh hưởng nếu nhiễu vượt ngưỡng; máy tính xử lý/nén tín hiệu số dễ hơn nhiều.",
    "hook": "Tương tự/Số ⇒ xét TRỤC BIÊN ĐỘ (liên tục vs hữu hạn mức)."
  },
  "27": {
    "hint": "Cần rời rạc hóa cả trục thời gian lẫn trục biên độ.",
    "why": "Muốn đi từ tương tự–liên tục sang số–rời rạc phải xử lý 2 trục: Lấy mẫu (sampling) để rời rạc hóa trục thời gian, và Lượng tử hóa (quantization) để rời rạc hóa trục biên độ về tập hữu hạn các mức.",
    "trap": "Dịch/đảo thời gian không làm tín hiệu rời rạc. Điều chế pha dùng để đưa tín hiệu lên sóng mang. Gram-Schmidt dùng tìm cơ sở trực chuẩn trong không gian tín hiệu.",
    "hook": "Analog–Continuous → (Sampling + Quantization) → Digital–Discrete."
  },
  "28": {
    "hint": "Định lý liên quan đến tần số lấy mẫu tối thiểu $f_s \\ge 2B$ để không bị chồng phổ (aliasing).",
    "why": "Định lý lấy mẫu Nyquist–Shannon khẳng định một tín hiệu có băng thông hữu hạn $B$ (tần số cực đại $f_{\\max}$) có thể được khôi phục chính xác hoàn toàn từ các mẫu rời rạc của nó nếu tần số lấy mẫu thỏa mãn $f_s \\ge 2 f_{\\max} = 2B$.",
    "trap": "Pythagoras là hình học; định lý giới hạn trung tâm thuộc xác suất thống kê; bảo toàn năng lượng (Parseval) liên hệ năng lượng giữa miền thời gian và tần số.",
    "hook": "Lấy mẫu không mất thông tin ⇔ Nyquist–Shannon: $f_s \\ge 2B$."
  },
  "29": {
    "hint": "Tín hiệu thỏa $x(t + T_0) = x(t)$ có công cụ khai triển kinh điển theo các tần số hài.",
    "why": "Tín hiệu tuần hoàn lặp lại y nguyên sau mỗi chu kỳ cơ bản $T_0 > 0$: $x(t + T_0) = x(t)$ với mọi $t$. Nhờ tính tuần hoàn, nó có thể khai triển thành chuỗi Fourier (phổ vạch rời rạc tại các bội số $k f_0$ của tần số cơ bản $f_0 = 1/T_0$).",
    "trap": "Vì kéo dài lặp lại từ $-\\infty$ đến $+\\infty$ nên tín hiệu tuần hoàn khác $0$ luôn có năng lượng vô hạn ($E = \\infty$), hữu hạn công suất trung bình (là tín hiệu công suất, không phải tín hiệu năng lượng).",
    "hook": "Tuần hoàn ⇔ $x(t+T_0)=x(t)$ ⇔ Chuỗi Fourier (tín hiệu công suất)."
  },
  "30": {
    "hint": "Nếu biết quy luật lặp lại sau $T_0$, ta chỉ cần nghiên cứu một chu kỳ thay vì toàn bộ trục thời gian.",
    "why": "Nhờ xác định được chu kỳ cơ bản $T_0$, ta chỉ cần phân tích, lấy mẫu hoặc tính công suất/chuỗi Fourier trong đúng một khoảng thời gian độ dài $T_0$ rồi suy rộng cho toàn bộ tín hiệu — giúp tiết kiệm lớn tài nguyên tính toán và đơn giản hóa thiết kế hệ thống.",
    "trap": "Chu kỳ không loại bỏ nhiễu lượng tử và cũng không làm số chiều không gian tín hiệu tăng lên vô hạn.",
    "hook": "Biết chu kỳ $T_0$ ⇒ chỉ cần xét 1 chu kỳ là đủ mô tả cả tín hiệu."
  },
  "31": {
    "hint": "Năng lượng $E = \\int_{-\\infty}^{\\infty} |x(t)|^2 dt$ hữu hạn, chia cho khoảng thời gian $\\to \\infty$ thì công suất bằng bao nhiêu?",
    "why": "Theo định nghĩa, tín hiệu năng lượng có tổng năng lượng hữu hạn khác không: $0 < E = \\int_{-\\infty}^{\\infty} |x(t)|^2 dt < \\infty$. Khi tính công suất trung bình $P = \\lim_{T\\to\\infty} \\dfrac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2 dt = \\lim_{T\\to\\infty} \\dfrac{E}{T}$, tử số hữu hạn chia mẫu vô cùng nên $P = 0$.",
    "trap": "Ngược lại, tín hiệu công suất có $E = \\infty$ và $0 < P < \\infty$. Không tín hiệu nào vừa là tín hiệu năng lượng vừa là tín hiệu công suất (trừ tín hiệu $0$).",
    "hook": "Năng lượng: $0 < E < \\infty, P = 0$. Công suất: $E = \\infty, 0 < P < \\infty$."
  },
  "32": {
    "hint": "Tìm loại tín hiệu phát liên tục không dừng (kéo dài theo thời gian).",
    "why": "Tín hiệu công suất dùng mô tả các tín hiệu kéo dài vô hạn hoặc phát liên tục với biên độ không tắt về $0$ (như phát thanh, truyền hình liên tục, sóng mang hình sin). Tổng năng lượng trên cả đời phát tiến ra $\\infty$, nên đại lượng có nghĩa để đánh giá là công suất trung bình $P$ (tính bằng Watt hoặc dBm).",
    "trap": "Xung đơn lẻ, dữ liệu ngắt quãng hữu hạn thời gian hay tín hiệu tắt nhanh về $0$ đều có năng lượng tổng hữu hạn ⇒ là tín hiệu năng lượng.",
    "hook": "Phát liên tục (TV/Radio/Sin) ⇒ Tín hiệu công suất."
  },
  "33": {
    "hint": "Chọn loại tín hiệu tồn tại trong khoảng thời gian hữu hạn hoặc tắt dần về 0.",
    "why": "Một xung có thời lượng hữu hạn $T$ và biên độ hữu hạn (như xung truyền ký hiệu $p(t)$ hay gói tin dữ liệu ngắt quãng) có tích phân $\\int |x(t)|^2 dt$ hội tụ về một giá trị $E$ hữu hạn, nên được mô hình hóa tự nhiên là tín hiệu năng lượng.",
    "trap": "Sóng sin kéo dài vô tận, điện xoay chiều liên tục hay tín hiệu tuần hoàn vô hạn đều có $E = \\infty$ ⇒ chúng là tín hiệu công suất.",
    "hook": "Xung hữu hạn / Gói tin rời rạc ⇒ Tín hiệu năng lượng."
  },
  "34": {
    "hint": "Một loại biết chắc giá trị ở mọi thời điểm $t$, loại kia có yếu tố bất định.",
    "why": "Tín hiệu tất định (deterministic) xác định hoàn toàn tại mọi thời điểm bằng công thức, bảng hoặc quy luật chắc chắn (ví dụ $s(t) = A\\cos(2\\pi f_0 t)$). Ngược lại, tín hiệu ngẫu nhiên (random/stochastic) như nhiễu nhiệt AWGN hay luồng dữ liệu thông tin chưa biết không thể viết công thức dự đoán chính xác từng giá trị mà phải mô tả bằng xác suất/thống kê.",
    "trap": "Tín hiệu tất định hay ngẫu nhiên không đồng nghĩa với số hay tương tự; và chính tín hiệu ngẫu nhiên (chưa biết trước) mới mang thông tin thực sự!",
    "hook": "Tất định = Có công thức chính xác; Ngẫu nhiên = Mô tả bằng thống kê."
  },
  "35": {
    "hint": "Khi không biết giá trị chính xác từng mẫu, ta đo giá trị trung bình, độ phân tán và mức tương quan.",
    "why": "Tín hiệu ngẫu nhiên (quá trình ngẫu nhiên) được đặc trưng toán học qua các mô-men và hàm xác suất: kỳ vọng $\\mu_X(t) = E[X(t)]$ (thành phần DC trung bình), phương sai $\\sigma_X^2(t)$ (công suất phần dao động/nhiễu) và hàm tự tương quan $R_X(\\tau) = E[X(t)X(t+\\tau)]$ (biến đổi Fourier cho mật độ phổ công suất PSD).",
    "trap": "Phương trình bậc nhất hay phép dịch thời gian không nắm bắt được tính bất định thống kê của tín hiệu ngẫu nhiên.",
    "hook": "Công cụ tín hiệu ngẫu nhiên: Kỳ vọng + Phương sai + Tự tương quan."
  },
  "36": {
    "hint": "Thay biến $t$ bằng $t - t_0$ làm đồ thị di chuyển như thế nào?",
    "why": "Phép dịch thời gian biến $x(t)$ thành $y(t) = x(t - t_0)$: nếu $t_0 > 0$, toàn bộ dạng sóng bị trễ (trượt sang phải) đi $t_0$ giây; nếu $t_0 < 0$, tín hiệu đến sớm hơn (trượt sang trái). Hình dạng và biên độ của tín hiệu giữ nguyên hoàn toàn.",
    "trap": "Thay đổi biên độ là phép khuếch đại/suy hao $a\\,x(t)$. Nén/giãn độ rộng là phép thu phóng $x(at)$. Lật qua trục hoành là đổi dấu biên độ $-x(t)$.",
    "hook": "$x(t - t_0)$: Dịch phải (trễ) nếu $t_0 > 0$, giữ nguyên hình dạng."
  },
  "37": {
    "hint": "Xét phép biến đổi $y(t) = x(a\\,t)$ với $a > 0$.",
    "why": "Khi nhân biến thời gian với hệ số $a$: với $a > 1$, tín hiệu chạy nhanh hơn nên bị nén (thu hẹp) theo trục thời gian (và giãn phổ tần); với $0 < a < 1$, tín hiệu chạy chậm hơn nên bị giãn (mở rộng) theo trục thời gian (và co phổ tần).",
    "trap": "Cộng hằng số vào biên độ là dịch mức DC ($x(t) + c$). Loại bỏ tần số cao là lọc thông thấp.",
    "hook": "$x(at)$: $|a| > 1$ nén thời gian (giãn phổ); $|a| < 1$ giãn thời gian (co phổ)."
  },
  "38": {
    "hint": "Đảo ngược thời gian tương ứng với $y(t) = x(-t)$ — nhìn vào hệ số nhân trước $t$.",
    "why": "Phép đảo ngược thời gian biến $x(t)$ thành $x(-t)$ (lật đối xứng qua trục tung $t = 0$). Rõ ràng đây chính là trường hợp đặc biệt của phép thu phóng thời gian $x(at)$ khi đặt hệ số tỉ lệ $a = -1$.",
    "trap": "Đừng nhầm với dịch thời gian ($x(t - t_0)$), lượng tử hóa (biên độ) hay lấy mẫu (rời rạc thời gian).",
    "hook": "Đảo ngược $x(-t)$ = Thu phóng $x(at)$ với $a = -1$."
  },
  "39": {
    "hint": "Nhớ ứng dụng thực tế: matched filter dùng đảo+dịch $p(T-t)$, tích chập, định lý Fourier.",
    "why": "Bộ 3 phép toán dịch thời gian, thu phóng và đảo ngược là ngôn ngữ cơ bản để phân tích tích chập, xây dựng bộ lọc phối hợp $h(t) = p(T - t)$, tính độ trễ lan truyền và liên kết miền thời gian – miền tần số qua các tính chất của biến đổi Fourier.",
    "trap": "Chúng không chỉ để vẽ hình minh họa và cũng không thay thế khối mã hóa kênh hay loại bỏ fading vật lý.",
    "hook": "Dịch + Giãn/Nén + Đảo ngược = Bộ công cụ nền cho tích chập & Fourier."
  },
  "40": {
    "hint": "Sai số này xảy ra ngay ở bước làm tròn biên độ liên tục về mức rời rạc gần nhất.",
    "why": "Trong bộ ADC, do số mức lượng tử $L$ hữu hạn nên giá trị thực $x[n]$ và giá trị đã lượng tử $x_q[n]$ luôn chênh lệch $e_q[n] = x_q[n] - x[n]$. Độ lệch không thể tránh khỏi này gọi là sai số lượng tử (hay nhiễu lượng tử), giới hạn $|e_q| \\le \\Delta/2$ với lượng tử đều.",
    "trap": "AWGN sinh ra trên kênh truyền/mạch nhiệt; Fading đa đường do phản xạ vô tuyến; ISI do chồng lấn xung trên kênh băng thông hữu hạn.",
    "hook": "Làm tròn biên độ khi ADC ⇒ Sai số lượng tử ($|e_q| \\le \\Delta/2$)."
  },
  "41": {
    "hint": "Điểm nhận diện của truyền thông số là dữ liệu được mã hóa & điều chế dưới dạng ký hiệu/bit số.",
    "why": "Hệ thống truyền thông số chuyển đổi nguồn thông tin (thoại, ảnh, dữ liệu) thành chuỗi bit nhị phân, mã hóa và điều chế thành tập hữu hạn các dạng sóng/ký hiệu số để truyền qua kênh vật lý và khôi phục lại chuỗi bit ở phía thu.",
    "trap": "Truyền thông số chạy được trên cả cáp đồng, cáp quang lẫn vô tuyến (không giới hạn ở dây kim loại) và vẫn dùng bộ điều chế sóng mang khi truyền thông dải.",
    "hook": "Truyền thông số = Mã hóa & điều chế thông tin thành ký hiệu số hữu hạn."
  },
  "42": {
    "hint": "Chọn bộ 3 lợi ích làm nên ưu thế tuyệt đối của Digital so với Analog hiện đại.",
    "why": "Truyền thông số vượt trội nhờ: (1) Chống nhiễu mạnh (tái tạo qua repeater + mã sửa lỗi FEC); (2) Dễ bảo mật/mã hóa dữ liệu (mật mã học thao tác trực tiếp trên bit); (3) Tối ưu hiệu quả truyền tải (nén nguồn, ghép kênh linh hoạt, chia sẻ tài nguyên số).",
    "trap": "Mọi hệ thống vật lý thực tế vẫn cần năng lượng, vẫn chịu suy hao khoảng cách và vẫn có độ trễ lan truyền/xử lý.",
    "hook": "Ưu điểm số: Chống nhiễu + Bảo mật + Tối ưu băng thông/nén."
  },
  "43": {
    "hint": "Loại trừ các hệ thống thu/phát tín hiệu tương tự thuần túy (như đĩa than, AM analog).",
    "why": "Mạng di động số (2G–5G), thông tin vệ tinh số (DVB-S), thông tin quang hiện đại và modem máy tính đều truyền tải thông tin dưới dạng khung bit/ký hiệu số qua mã hóa và điều chế số.",
    "trap": "Phát thanh AM truyền thống, loa cơ học và đĩa than đều làm việc trực tiếp với biên độ/dao động liên tục ⇒ là hệ thống tương tự.",
    "hook": "2G–5G, vệ tinh số, quang, modem = Truyền thông số tiêu biểu."
  },
  "44": {
    "hint": "Tách từ 'Mo' và 'dem' theo tên tiếng Anh của 2 quá trình ở Tx và Rx.",
    "why": "Modem là từ ghép của MOdulator (Bộ điều chế — biến đổi dữ liệu số thành tín hiệu phù hợp để gửi lên kênh) và DEModulator (Bộ giải điều chế — khôi phục dữ liệu số từ tín hiệu thu được).",
    "trap": "Các từ bắt đầu bằng M/D như Monitor, Memory, Multiplexer đều là phương án nhiễu dễ nhầm.",
    "hook": "MO-DEM = MOdulator + DEModulator (Điều chế & Giải điều chế)."
  },
  "45": {
    "hint": "Nguồn 'lý tưởng' có entropy cực đại $H = 1$ bit/ký hiệu.",
    "why": "Trong phân tích truyền thông số, nếu không có giả thiết thiên lệch đặc biệt (hoặc sau khi mã hóa nguồn tối ưu), ta giả thiết các bit $u[i]$ độc lập thống kê và đồng phân bố đều $\\Pr(u[i]=0) = \\Pr(u[i]=1) = 0{,}5$. Khi đó các ký hiệu cũng đồng xác suất, thuận lợi cho thiết kế thu ML.",
    "trap": "Nếu bit sau luôn đảo bit trước hoặc xác suất bằng $1$ thì không còn tính ngẫu nhiên — nguồn đó không mang thông tin thực sự.",
    "hook": "Nguồn nhị phân lý tưởng: Độc lập + $\\Pr(0) = \\Pr(1) = 0{,}5$."
  },
  "46": {
    "hint": "Để truyền nhiều bit trên mỗi ký hiệu ($m = 2^k$), ta phải nhóm bit trước khi ánh xạ sang chòm sao.",
    "why": "Với điều chế $m$-ary ($m = 2^k$), mỗi ký hiệu trong chùm tín hiệu đại diện cho một tổ hợp $k$ bit. Vì vậy, sau khi có chuỗi bit nối tiếp, máy phát gom chúng thành từng khối/từ độ dài $k$ bit (S/P — Serial-to-Parallel) rồi mới đưa vào bộ gán nhãn ánh xạ $1$–$1$ sang chòm sao $\\mathcal{M}$.",
    "trap": "Không thể đưa thẳng chuỗi bit chưa điều chế/tạo dạng xung ra ăng-ten, cũng không biến chuỗi bit thành âm thanh.",
    "hook": "Chuỗi bit → Gom từng cụm $k = \\log_2 m$ bit → Gán nhãn sang $\\mathcal{M}$."
  },
  "47": {
    "hint": "Không gian này gồm các véc-tơ nhị phân dùng để đo khoảng cách Hamming.",
    "why": "Không gian Hamming $H_k = \\{0, 1\\}^k$ là tập hợp toàn bộ $2^k$ chuỗi/véc-tơ nhị phân độ dài $k$ bit. Trên không gian này, khoảng cách giữa hai phần tử được đo bằng số vị trí bit khác nhau (khoảng cách Hamming).",
    "trap": "Không gian Euclid $\\mathbb{R}^d$ mới chứa các véc-tơ dạng sóng/tọa độ tín hiệu liên tục sau điều chế, đừng nhầm với không gian Hamming rời rạc $H_k$.",
    "hook": "$H_k = \\{0, 1\\}^k$ gồm đúng $2^k$ từ nhị phân $k$-bit."
  },
  "48": {
    "hint": "Ký hiệu mũi tên hai chiều $\\leftrightarrow$ nói lên ánh xạ song ánh (1–1).",
    "why": "Phép gán nhãn nhị phân $e : H_k \\leftrightarrow \\mathcal{M}$ thiết lập tương ứng $1$–$1$ (song ánh) giữa mỗi từ $k$-bit trong không gian Hamming $H_k$ và mỗi ký hiệu/điểm tín hiệu trong chùm $\\mathcal{M}$ ($|\\mathcal{M}| = m = 2^k$). Nhờ tính $1$–$1$, phía thu mới ánh xạ ngược duy nhất từ ký hiệu quyết định về đúng cụm $k$ bit gốc.",
    "trap": "Gán nhãn không làm nén dữ liệu (giảm $k$), không đo khoảng cách địa lý và không lọc nhiễu.",
    "hook": "$e : H_k \\leftrightarrow \\mathcal{M}$ = Ánh xạ song ánh $1$–$1$ giữa bit và ký hiệu."
  },
  "49": {
    "hint": "Khi nhiễu làm trượt sang điểm chòm sao kế bên, ta muốn số bit sai là ít nhất có thể.",
    "why": "Ở tỷ số $\\mathrm{SNR}$ vừa và cao, hầu hết lỗi ký hiệu xảy ra do nhiễu đẩy tín hiệu sang vùng quyết định của điểm lân cận gần nhất. Gán nhãn Gray đảm bảo hai điểm lân cận chỉ khác nhau $1$ bit ⇒ mỗi lỗi ký hiệu thường chỉ gây $1$ bit lỗi thay vì $k$ bit lỗi, giúp giảm mạnh $\\mathrm{BER} \\approx \\dfrac{\\mathrm{SER}}{\\log_2 m}$.",
    "trap": "Gray code không thay đổi băng thông, không bỏ sai số lượng tử và không thay đổi số lượng điểm $m$ trên chòm sao.",
    "hook": "Gray coding ⇒ Nhầm 1 ký hiệu lân cận chỉ sai 1 bit ($\\mathrm{BER} \\approx \\mathrm{SER}/k$)."
  },
  "50": {
    "hint": "Nhớ quy tắc khoảng cách Hamming giữa hai nhãn sát cạnh nhau.",
    "why": "Định nghĩa cốt lõi của mã Gray (mã phản xạ nhị phân): với mọi cặp ký hiệu kề nhau (lân cận gần nhất) trên chòm sao điều chế (như $00, 01, 11, 10$ cho $4$-PSK/PAM), khoảng cách Hamming giữa hai nhãn nhị phân của chúng luôn bằng đúng $1$ ($d_H = 1$).",
    "trap": "Nếu hai điểm kề nhau khác tất cả các bit (ví dụ 01 và 10 trong mã nhị phân tự nhiên), một lỗi ký hiệu nhỏ nhất lại làm sai tới $2$ bit! Còn gán trùng nhãn sẽ không thể giải mã duy nhất.",
    "hook": "Mã Gray: Hai ký hiệu lân cận ⇒ $d_H = 1$ (VD: 00–01–11–10)."
  },
  "51": {
    "hint": "Giải phương trình $m = 2^k$ để tìm $k$.",
    "why": "Khi tập ký hiệu $\\mathcal{M}$ có $m = 2^k$ phần tử phân biệt, mỗi ký hiệu đại diện duy nhất cho một từ nhị phân độ dài $k$ bit. Lấy logarit cơ số $2$ hai vế ta được $k = \\log_2 m$ bit/ký hiệu (ví dụ: BPSK $m=2 \\Rightarrow 1$ bit; QPSK $m=4 \\Rightarrow 2$ bit; $16$-QAM $m=16 \\Rightarrow 4$ bit).",
    "trap": "Rất hay nhầm tuyến tính $m$ bit hoặc $m/2$ bit — số lượng thông tin tính theo hàm logarit $\\log_2 m$, không phải hàm tuyến tính theo $m$.",
    "hook": "$m = 2^k \\iff k = \\log_2 m$ bit trên mỗi ký hiệu."
  },
  "52": {
    "hint": "So sánh từng cặp bit cùng vị trí từ trái sang phải giữa hai chuỗi.",
    "why": "Khoảng cách Hamming $d_H(\\mathbf{x}, \\mathbf{y})$ giữa hai véc-tơ nhị phân cùng độ dài $k$ được định nghĩa là số vị trí $i$ mà $x_i \\neq y_i$. Ví dụ: $d_H(1011, 1110) = 2$ vì khác nhau ở vị trí thứ 2 và thứ 4.",
    "trap": "Đừng nhầm với hiệu giá trị thập phân ($|11 - 14| = 3$), tổng số bit $1$ (đó là trọng số Hamming $w_H$ của một véc-tơ đơn lẻ) hay khoảng cách Euclid hình học.",
    "hook": "Khoảng cách Hamming = Đếm số vị trí bit khác nhau."
  },
  "53": {
    "hint": "Cần cả chòm sao tốt (giảm $\\mathrm{SER}$) lẫn cách gán nhãn bit tốt (giảm bit sai trên mỗi ký hiệu sai).",
    "why": "Chất lượng liên kết số được tối ưu theo 2 tầng: (1) Thiết kế chòm sao hợp lý (tối đa hóa khoảng cách tối thiểu $d_{\\min}$ với cùng năng lượng phát) để giảm xác suất lỗi ký hiệu $\\mathrm{SER}$; (2) Gán nhãn Gray để mỗi lần sai ký hiệu lân cận chỉ kéo theo ít bit lỗi nhất, tối ưu hóa tỷ số $\\mathrm{BER}/\\mathrm{SER}$.",
    "trap": "Giảm công suất phát về $0$, bỏ đồng bộ hay tăng nhiễu đều làm hệ thống lỗi nặng hơn (tiến về $\\mathrm{BER} = 0{,}5$).",
    "hook": "Chòm sao tốt giảm $\\mathrm{SER}$; Mã Gray giảm $\\mathrm{BER}$ từ $\\mathrm{SER}$."
  },
  "54": {
    "hint": "Phân biệt thiết bị tầng 2 (LAN nội bộ) và thiết bị tầng 3 (liên mạng IP).",
    "why": "Trong mạng có dây chuẩn mô hình OSI/TCP-IP: Switch hoạt động chủ yếu ở tầng 2 (MAC) để chuyển tiếp khung dữ liệu giữa các máy trong cùng mạng cục bộ (LAN); Router hoạt động ở tầng 3 (IP) để tìm đường và định tuyến gói tin giữa các mạng khác nhau.",
    "trap": "Switch/Router không làm nhiệm vụ khuếch đại vô tuyến, không giới hạn ở cáp đồng trục hay vệ tinh và không phải bộ số hóa/lượng tử hóa.",
    "hook": "Switch = Chuyển mạch LAN (Tầng 2); Router = Định tuyến liên mạng (Tầng 3)."
  },
  "55": {
    "hint": "Truyền thông không dây không có đường dẫn vật lý bằng đồng hay thủy tinh.",
    "why": "Môi trường truyền dẫn không dây (wireless) sử dụng sóng điện từ (sóng vô tuyến, vi ba, hồng ngoại) lan truyền tự do trong không khí hoặc chân không để mang tín hiệu từ ăng-ten phát đến ăng-ten thu.",
    "trap": "Cáp đồng trục, dây xoắn đôi và sợi quang đều là môi trường truyền dẫn có dây (hữu tuyến / guided media).",
    "hook": "Không dây = Sóng vô tuyến/điện từ trong không gian."
  },
  "56": {
    "hint": "Ý nghĩa toán học của từ 'trực giao' (orthogonal) giữa các sóng mang con liền kề.",
    "why": "Trong OFDM, phổ của các sóng mang con được phép chồng lấn lên nhau nhưng nhờ chọn khoảng cách tần số $\\Delta f = 1/T$ đảm bảo tính trực giao $\\int_0^T e^{j2\\pi k\\Delta f t} e^{-j2\\pi l\\Delta f t} dt = 0$ ($k \\neq l$), tại đầu thu ta vẫn tách riêng từng sóng mang mà không gây giao thoa liên sóng mang (ICI). Điều này tiết kiệm rất lớn băng thông so với FDM truyền thống có băng bảo vệ.",
    "trap": "Trực giao không nhằm tăng công suất phát, không bỏ bước gán nhãn bit và càng không giới hạn tốc độ ở 1 bps.",
    "hook": "OFDM trực giao = Cho phép chồng phổ ⇒ tăng mạnh hiệu suất băng thông, không ICI."
  },
  "57": {
    "hint": "Hãy nghĩ đến điều kiện Nyquist không giao thoa liên ký hiệu khi truyền qua kênh hữu hạn băng thông.",
    "why": "Bộ lọc cos nâng (Raised-Cosine — RC) có phổ gọn trong dải $[-\\frac{1+\\alpha}{2T}, \\frac{1+\\alpha}{2T}]$ (giới hạn băng thông tùy hệ số cuốn $\\alpha \\in [0, 1]$) đồng thời đáp ứng xung miền thời gian cắt qua $0$ tại mọi bội số nguyên khác không của chu kỳ ký hiệu $t = nT$ ($n \\neq 0$), nhờ đó triệt tiêu hoàn toàn giao thoa liên ký hiệu (ISI) tại điểm lấy mẫu.",
    "trap": "Bộ lọc RC không mã hóa bảo mật, không chuyển số sang tương tự cho loa và không làm tốc độ lấy mẫu tiến tới vô hạn.",
    "hook": "Raised-Cosine (RC) = Gọn phổ theo hệ số $\\alpha$ + Bằng $0$ tại $nT$ (chống ISI)."
  },
  "58": {
    "hint": "Chữ S là Symbol, E là Error, R là Rate.",
    "why": "$\\mathrm{SER}$ là viết tắt của Symbol Error Rate (Tỷ lệ lỗi ký hiệu), đo xác suất một ký hiệu quyết định ở phía thu khác với ký hiệu đã phát: $\\mathrm{SER} = P_s(e) = \\Pr(\\hat{s} \\neq s)$.",
    "trap": "Đừng nhầm với $\\mathrm{SNR}$ (Signal-to-Noise Ratio) hay các cụm tự chế như 'Signal Energy Ratio' / 'Source Encoding Rate'.",
    "hook": "SER = Symbol Error Rate (Tỷ lệ lỗi ký hiệu $P_s(e)$)."
  },
  "59": {
    "hint": "Chữ B là Bit, E là Error, R là Rate.",
    "why": "$\\mathrm{BER}$ là viết tắt của Bit Error Rate (Tỷ lệ lỗi bit), đo xác suất một bit giải mã ở đầu thu bị lật sai so với bit gốc đã phát: $\\mathrm{BER} = P_b(e)$. Trong thực nghiệm, người ta ước lượng $\\mathrm{BER} = \\dfrac{\\text{số bit sai}}{\\text{tổng số bit truyền}}$.",
    "trap": "Đừng nhầm chữ B với Bandwidth (băng thông) — hiệu suất phổ là $\\eta$ [bps/Hz], không phải BER.",
    "hook": "BER = Bit Error Rate (Tỷ lệ lỗi bit $P_b(e)$)."
  },
  "60": {
    "hint": "Các hệ thống quan trọng đến tính mạng và an toàn đòi hỏi chất lượng liên kết rất nghiêm ngặt.",
    "why": "Với y tế từ xa (telemedicine), xe tự hành/V2X hay lưới điện/thành phố thông minh, gói tin điều khiển sai hoặc đến chậm có thể gây hậu quả nghiêm trọng — do đó mạng hiện đại (như 5G URLLC) đòi hỏi đồng thời độ tin cậy cao, độ trễ cực thấp (thời gian thực), chống nhiễu tốt và bảo mật mạnh.",
    "trap": "Tốc độ thấp không bảo mật hoặc chỉ dùng băng hẹp cho mọi dịch vụ đều không đáp ứng nổi yêu cầu đa dịch vụ hiện đại.",
    "hook": "Ứng dụng thiết yếu: Tin cậy cao + Trễ thấp + Chống nhiễu + Bảo mật."
  },
  "61": {
    "hint": "Biến dạng sóng liên tục phức tạp thành các điểm tọa độ quen thuộc trong không gian Euclid.",
    "why": "Nhờ ánh xạ mỗi dạng sóng $s_i(t)$ thành một điểm (véc-tơ) $\\mathbf{s}_i = (s_{i1}, \\dots, s_{id}) \\in \\mathbb{R}^d$, ta chuyển các bài toán tích phân phức tạp sang hình học véc-tơ trực quan: năng lượng bằng bình phương độ dài véc-tơ, mức giống nhau là tích vô hướng và khả năng chống nhiễu là khoảng cách Euclid giữa các điểm.",
    "trap": "Biểu diễn này làm giảm đáng kể độ phức tạp phân tích/giải điều chế chứ không tăng độ phức tạp hay thay thế bước điều chế.",
    "hook": "Không gian tín hiệu = Chuyển dạng sóng $s_i(t)$ thành điểm $\\mathbf{s}_i \\in \\mathbb{R}^d$."
  },
  "62": {
    "hint": "Bộ thu phải quan sát điểm nhận được rồi chọn xem ký hiệu nào đã được phát.",
    "why": "Ở phía thu, véc-tơ quan sát $\\mathbf{r} = \\mathbf{s}_i + \\mathbf{n}$ là ngẫu nhiên do nhiễu. Việc chia không gian thành các vùng quyết định để chọn $\\hat{\\mathbf{s}} \\in \\mathcal{M}$ sao cho xác suất lỗi nhỏ nhất chính là một bài toán cốt lõi của Lý thuyết ra quyết định thống kê (Decision Theory: MAP / ML).",
    "trap": "Lý thuyết đồ thị, số nguyên tố hay cơ học lượng tử không trực tiếp mô hình hóa bộ quyết định tối ưu ở máy thu AWGN.",
    "hook": "Nhận dạng ký hiệu thu = Lý thuyết ra quyết định (MAP/ML)."
  },
  "63": {
    "hint": "Tách hai từ 'trực' (vuông góc) và 'chuẩn' (độ dài / năng lượng đơn vị).",
    "why": "Trong đại số tuyến tính và xử lý tín hiệu, hệ $B = \\{b_1(t), \\dots, b_d(t)\\}$ là trực chuẩn (orthonormal) khi thỏa mãn đồng thời: (1) Trực giao đôi một: $\\langle b_j, b_i \\rangle = 0$ với $j \\neq i$; (2) Chuẩn hóa (năng lượng đơn vị): $\\langle b_j, b_j \\rangle = E\\{b_j\\} = 1$ với mọi $j$. Nhờ vậy ma trận biến đổi không làm méo năng lượng hay khoảng cách.",
    "trap": "Hệ chỉ vuông góc mà năng lượng khác $1$ thì gọi là trực giao (orthogonal), chưa phải trực chuẩn (orthonormal). Số chiều $d$ luôn $\\le m$, không lớn hơn $m$.",
    "hook": "Trực chuẩn = Trực giao ($\\langle b_j, b_i \\rangle = 0$) + Chuẩn hóa ($\\|b_j\\|^2 = 1$)."
  },
  "64": {
    "hint": "Tích vô hướng giữa hai hàm trực giao trên $[0, T]$ bằng bao nhiêu?",
    "why": "Hai hàm thực $b_j(t)$ và $b_i(t)$ trực giao trên khoảng $[0, T]$ khi tích vô hướng của chúng triệt tiêu: $\\langle b_j, b_i \\rangle = \\int_0^T b_j(t)b_i(t)\\,dt = 0$ với mọi $j \\neq i$. Điều này đảm bảo tọa độ trên trục $b_j$ không bị 'lẫn' sang trục $b_i$.",
    "trap": "Bằng $1$ là điều kiện năng lượng đơn vị (khi $j = i$), không phải điều kiện trực giao ($j \\neq i$).",
    "hook": "Trực giao ($j \\neq i$): $\\int_0^T b_j(t)b_i(t)\\,dt = 0$."
  },
  "65": {
    "hint": "Năng lượng tín hiệu thực tính bằng tích phân bình phương trên $[0, T]$.",
    "why": "Năng lượng của hàm cơ sở thực $b_j(t)$ trên chu kỳ ký hiệu $[0, T]$ là $E\\{b_j(t)\\} = \\int_0^T b_j^2(t)\\,dt$. Điều kiện chuẩn hóa (năng lượng đơn vị) đòi hỏi $E\\{b_j(t)\\} = 1$, giúp năng lượng của tín hiệu $s_i(t)$ bằng đúng tổng bình phương tọa độ $\\sum_{j=1}^d s_{ij}^2$ (định lý Parseval).",
    "trap": "Chớ quên dấu bình phương trên $b_j^2(t)$ hoặc nhầm kết quả bằng $0$ (đó là tín hiệu triệt tiêu) hay bằng $T$.",
    "hook": "Năng lượng đơn vị: $E\\{b_j\\} = \\int_0^T b_j^2(t)\\,dt = 1$."
  },
  "66": {
    "hint": "$d$ là số véc-tơ độc lập tuyến tính tối đa rút ra từ tập gồm $m$ véc-tơ.",
    "why": "Không gian tín hiệu $\\mathcal{S}$ được sinh bởi đúng $m$ tín hiệu $\\{s_1(t), \\dots, s_m(t)\\}$. Theo đại số tuyến tính, số chiều $d = \\dim(\\mathcal{S})$ luôn thỏa mãn $d \\le m$: dấu '$=$' xảy ra khi cả $m$ tín hiệu độc lập tuyến tính (như $m$-FSK), còn dấu '$<$' xảy ra khi có phụ thuộc tuyến tính (như $m$-PAM có $d=1$, $m$-PSK/$m$-QAM có $d=2$).",
    "trap": "Không bao giờ có $d > m$ vì $m$ véc-tơ không thể sinh ra không gian nhiều hơn $m$ chiều! Cũng đừng nhầm $d$ với $k = \\log_2 m$ (số bit/ký hiệu).",
    "hook": "Số chiều $d$ luôn thỏa mãn $1 \\le d \\le m$."
  },
  "67": {
    "hint": "Mỗi điểm trong không gian Euclid là tổ hợp tuyến tính của các véc-tơ cơ sở.",
    "why": "Vì $B = \\{b_1(t), \\dots, b_d(t)\\}$ là cơ sở trực chuẩn sinh ra không gian tín hiệu $\\mathcal{S}$, mọi tín hiệu $s_i(t) \\in \\mathcal{S}$ đều được biểu diễn duy nhất dưới dạng tổ hợp tuyến tính $s_i(t) = \\sum_{j=1}^d s_{ij} b_j(t)$, trong đó hệ số tọa độ chính là hình chiếu $s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt$.",
    "trap": "Không phải tích hay tổng bình phương của các hàm cơ sở — biểu diễn không gian véc-tơ luôn là tổ hợp tuyến tính.",
    "hook": "Khai triển tín hiệu: $s_i(t) = \\sum_{j=1}^d s_{ij} b_j(t)$."
  },
  "68": {
    "hint": "Thuật toán này nhận vào tập tín hiệu $s_1, \\dots, s_m$ và trả về tập hàm trực chuẩn $b_1, \\dots, b_d$.",
    "why": "Thủ tục trực chuẩn hóa Gram-Schmidt nhận đầu vào là một chùm tín hiệu $\\mathcal{M} = \\{s_1(t), \\dots, s_m(t)\\}$ bất kỳ, lần lượt khử thành phần hình chiếu song song lên các véc-tơ cơ sở đã tìm trước đó rồi chuẩn hóa năng lượng về $1$, tạo ra cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$ sinh ra đúng cùng không gian $\\mathcal{S}$.",
    "trap": "Gram-Schmidt không dùng để nén ảnh/âm thanh, không sinh nhiễu và không phải thuật toán gán nhãn Gray.",
    "hook": "Gram-Schmidt: Tập $s_i(t)$ bất kỳ → Cơ sở trực chuẩn $\\{b_j(t)\\}$."
  },
  "69": {
    "hint": "Nếu $b_1^*(t)$ có năng lượng $E$, chia cho hằng số $c$ sao cho $E\\{b_1^*/c\\} = 1$ thì $c$ bằng gì?",
    "why": "Vì năng lượng tỉ lệ với bình phương biên độ: $E\\!\\left\\{\\dfrac{b_1^*(t)}{c}\\right\\} = \\dfrac{E\\{b_1^*(t)\\}}{c^2}$. Để năng lượng mới bằng đúng $1$, ta phải chọn $c = \\sqrt{E\\{b_1^*(t)\\}}$, tức là $b_1(t) = \\dfrac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}}$.",
    "trap": "Rất hay bẫy chia trực tiếp cho năng lượng $E$ thay vì căn bậc hai $\\sqrt{E}$! Nếu chia cho $E$ thì năng lượng mới thành $1/E \\neq 1$.",
    "hook": "Chuẩn hóa véc-tơ: Chia cho chuẩn (căn bậc hai năng lượng) $\\sqrt{E}$."
  },
  "70": {
    "hint": "So sánh với tích vô hướng $\\mathbf{s}_2 \\cdot \\mathbf{b}_1$ khi $\\|\\mathbf{b}_1\\| = 1$.",
    "why": "Do $b_1(t)$ đã được chuẩn hóa đơn vị ($\\|b_1\\| = 1$), tích vô hướng $s_{21} = \\langle s_2, b_1 \\rangle = \\int_0^T s_2(t)b_1(t)\\,dt$ chính là độ dài đại số hình chiếu (tọa độ thứ nhất) của $s_2(t)$ dọc theo phương $b_1(t)$. Sau đó lấy $s_2(t) - s_{21}b_1(t)$ sẽ thu được phần vuông góc thuần túy với $b_1(t)$.",
    "trap": "Năng lượng tổng của $s_2(t)$ phải là $\\int_0^T s_2^2(t)\\,dt$, không phải $\\int_0^T s_2(t)b_1(t)\\,dt$.",
    "hook": "$s_{21} = \\langle s_2, b_1 \\rangle$ = Tọa độ hình chiếu của $s_2$ lên trục $b_1$."
  },
  "71": {
    "hint": "$b_2^*(t) = 0$ nghĩa là $s_2(t) = s_{21} b_1(t)$.",
    "why": "Khi $b_2^*(t) = s_2(t) - s_{21}b_1(t) \\equiv 0$, tức là $s_2(t) = s_{21}b_1(t)$ — tín hiệu $s_2(t)$ hoàn toàn nằm trên trục $b_1(t)$ (phụ thuộc tuyến tính vào $b_1(t)$). Do không có thành phần vuông góc mới, ta bỏ qua không thêm cơ sở mới và tiếp tục xét $s_3(t)$.",
    "trap": "Nếu $s_2$ trực giao với $b_1$ thì $s_{21} = 0$ và $b_2^* = s_2 \\neq 0$, ngược lại hoàn toàn! Đây cũng không phải lỗi thuật toán.",
    "hook": "$b_k^*(t) = 0$ ⇒ phụ thuộc tuyến tính ⇒ bỏ qua, không tăng số chiều $d$."
  },
  "72": {
    "hint": "Đổi thứ tự đưa vào $(s_2, s_1)$ thì $b_1$ sẽ chọn hướng theo $s_2$ thay vì $s_1$.",
    "why": "Thuật toán Gram-Schmidt luôn lấy tín hiệu đầu tiên làm hướng của $b_1(t)$, nên nếu đổi thứ tự $\\{s_1, s_2, \\dots\\}$ sẽ thu được một bộ cơ sở trực chuẩn khác (xoay/phản xạ trong không gian). Tuy nhiên, mọi cơ sở tìm được đều có cùng số chiều $d$ và sinh ra đúng cùng một không gian tín hiệu $\\mathcal{S}$.",
    "trap": "Cơ sở không duy nhất nhưng số chiều $d$ và không gian $\\mathcal{S}$ luôn duy nhất (bất biến theo thứ tự chọn).",
    "hook": "Cơ sở Gram-Schmidt: Phụ thuộc thứ tự (không duy nhất), nhưng $d$ và $\\mathcal{S}$ duy nhất."
  },
  "73": {
    "hint": "Nếu $u_2$ trực giao với $u_1$ thì sau khi chia $u_1, u_2$ cho độ dài của chúng, tính trực giao còn giữ không?",
    "why": "Tính trực giao $\\langle u_j, u_i \\rangle = 0$ không bị ảnh hưởng khi nhân/chia mỗi véc-tơ với một hằng số dương khác $0$ ($\\langle c_j u_j, c_i u_i \\rangle = c_j c_i \\cdot 0 = 0$). Do đó ta hoàn toàn có thể thực hiện hết bước trực giao hóa (dùng $b_j^*$) để tránh căn thức sớm rồi chuẩn hóa về năng lượng $1$ ở bước cuối cùng.",
    "trap": "Dù công thức chuẩn thường chuẩn hóa từng bước, về mặt toán học việc tách riêng 2 bước hoàn toàn hợp lệ và giúp tính tay gọn hơn (chú ý công thức chiếu khi chưa chuẩn hóa phải chia thêm cho $E\\{b_i^*\\}$).",
    "hook": "Có thể trực giao hóa hết trước rồi chuẩn hóa năng lượng sau cùng."
  },
  "74": {
    "hint": "Nhớ định lý Parseval / định lý Pythagoras trong không gian Euclid trực chuẩn.",
    "why": "Khai triển $E_i = \\int_0^T \\left(\\sum_{j=1}^d s_{ij} b_j(t)\\right)^2 dt$: nhờ tính trực giao các số hạng chéo $j \\neq l$ đều bằng $0$, và nhờ chuẩn hóa $\\int_0^T b_j^2(t)\\,dt = 1$, ta thu được ngay $E_i = \\sum_{j=1}^d s_{ij}^2 = \\|\\mathbf{s}_i\\|^2$ — chính là bình phương khoảng cách từ điểm $\\mathbf{s}_i$ tới gốc tọa độ.",
    "trap": "Đừng quên bình phương từng tọa độ! Không phải tổng đại số $\\sum s_{ij}$ và không lấy căn (lấy căn cho biên độ chuẩn $\\|\\mathbf{s}_i\\|$, không phải năng lượng).",
    "hook": "Năng lượng tín hiệu = Tổng bình phương tọa độ: $E_i = \\sum_{j=1}^d s_{ij}^2$."
  },
  "75": {
    "hint": "Một ký hiệu mang $k = \\log_2 m$ bit ⇒ năng lượng của 1 ký hiệu chia đều cho bao nhiêu bit?",
    "why": "Vì mỗi ký hiệu mang $k = \\log_2 m$ bit thông tin, tổng năng lượng trung bình của một ký hiệu $E_s$ được phân bổ cho $k$ bit đó: $E_s = k\\,E_b \\iff E_b = \\dfrac{E_s}{k} = \\dfrac{E_s}{\\log_2 m}$. Đại lượng $E_b/N_0$ giúp so sánh công bằng hiệu quả năng lượng giữa các mức điều chế $m$ khác nhau.",
    "trap": "Bẫy kinh điển là chia cho $m$ ($E_s/m$) thay vì $k = \\log_2 m$, hoặc nhân nhầm $E_b = E_s \\times k$ (phải là $E_s = k E_b$).",
    "hook": "$E_s = k E_b \\implies E_b = \\dfrac{E_s}{\\log_2 m}$ (chia cho $k$, không chia $m$)."
  },
  "76": {
    "hint": "Mọi thành phần nhiễu vuông góc với không gian tín hiệu $\\mathcal{S}$ có ảnh hưởng gì khi chiếu lên cơ sở $B$?",
    "why": "Phép chiếu $r_j = \\int_0^T r(t)b_j(t)\\,dt$ biến hàm liên tục $r(t)$ thành $d$ con số thực $(r_1, \\dots, r_d)$ phù hợp xử lý số. Quan trọng hơn, theo định lý không liên quan (Theorem of Irrelevance), phần nhiễu AWGN nằm ngoài không gian tín hiệu $\\mathcal{S}$ hoàn toàn trực giao với mọi $b_j(t)$ nên bị loại bỏ sạch mà không mất bất kỳ thông tin hữu ích nào.",
    "trap": "Chiếu trực chuẩn không làm tăng nhiễu trong $\\mathcal{S}$ và bảo toàn đầy đủ thông tin biên độ lẫn pha của tín hiệu.",
    "hook": "Chiếu lên cơ sở $B$: Biến sóng thành véc-tơ $\\mathbb{R}^d$ + triệt nhiễu ngoài $\\mathcal{S}$."
  },
  "77": {
    "hint": "Để tính $\\int_0^T r(t) b_j(t)\\,dt$ bằng phần cứng, ta cần thực hiện phép nhân và lấy tích phân.",
    "why": "Tọa độ quan sát thứ $j$ cần tính chính là $r_j = \\int_0^T r(t) b_j(t)\\,dt$. Trong thực tế, phép toán này được cài đặt tương đương bằng bộ tương quan (nhân $r(t)$ với $b_j(t)$ rồi tích phân trên $[0, T]$) hoặc bộ lọc phối hợp (matched filter với $h_j(t) = b_j(T - t)$ lấy mẫu tại $t = T$).",
    "trap": "Bộ nén MP3 là mã hóa nguồn, DAC biến số sang tương tự (thường ở phía phát), còn bộ tạo xung vuông nằm ở phía phát.",
    "hook": "Tính tọa độ $r_j$ ở Rx: Bộ tương quan (nhân + tích phân) $\\equiv$ Matched Filter."
  },
  "78": {
    "hint": "Cơ sở trực chuẩn gồm 2 hàm $\\phi_1(t), \\phi_2(t)$ sinh ra toàn bộ tổ hợp tuyến tính của chúng.",
    "why": "Vì Gram-Schmidt bảo toàn không gian bao tuyến tính (span), không gian $\\mathcal{S}$ sinh bởi 4 tín hiệu ban đầu bằng đúng tập mọi tổ hợp tuyến tính của 2 hàm cơ sở trực chuẩn thu được: $\\mathcal{S} = \\{\\alpha_1 \\phi_1(t) + \\alpha_2 \\phi_2(t) \\mid \\alpha_1, \\alpha_2 \\in \\mathbb{R}\\}$, và số chiều của $\\mathcal{S}$ là $d = 2$ (không phải $4$).",
    "trap": "Tổ hợp tuyến tính dùng hệ số bậc nhất $\\alpha_1, \\alpha_2$, không phải $\\alpha_i^2$. Và theo định nghĩa, hai hàm cơ sở trực chuẩn luôn độc lập tuyến tính.",
    "hook": "Span của $\\{\\phi_1, \\phi_2\\}$ = $\\{\\alpha_1 \\phi_1 + \\alpha_2 \\phi_2\\}$, số chiều $d = 2$."
  },
  "79": {
    "hint": "Hai điểm trên chòm sao càng sát nhau thì nhiễu nhỏ bao nhiêu đã đủ làm bộ thu chọn nhầm?",
    "why": "Ở $\\mathrm{SNR}$ cao, xác suất lỗi ký hiệu bị chi phối bởi cặp điểm gần nhau nhất trong chòm sao (Union bound / Nearest-neighbor approximation): $P_s(e) \\approx N_{\\min}\\,Q\\!\\left(\\dfrac{d_{\\min}}{\\sqrt{2N_0}}\\right)$. Do đó khoảng cách Euclid tối thiểu $d_{\\min}$ quyết định trực tiếp khả năng chống nhiễu của điều chế.",
    "trap": "Tên gọi hàm cơ sở, thứ tự chạy Gram-Schmidt hay chu kỳ lấy mẫu nguồn không làm thay đổi hình học khoảng cách $d_{\\min}$ giữa các điểm.",
    "hook": "Chống nhiễu AWGN tốt ⇔ $d_{\\min}$ lớn ($P_s \\sim Q(d_{\\min}/\\sqrt{2N_0})$)."
  },
  "80": {
    "hint": "Tên nhà toán học gắn liền với bài toán phân hoạch mặt phẳng theo điểm gần nhất.",
    "why": "Trong hình học và truyền thông số, vùng Voronoi $V_i$ ứng với điểm chòm sao $\\mathbf{s}_i$ là tập mọi điểm $\\mathbf{r} \\in \\mathbb{R}^d$ nằm gần $\\mathbf{s}_i$ hơn mọi điểm $\\mathbf{s}_j$ khác ($\\|\\mathbf{r} - \\mathbf{s}_i\\| \\le \\|\\mathbf{r} - \\mathbf{s}_j\\|$). Đó chính là vùng quyết định tối ưu theo tiêu chuẩn ML trong kênh AWGN.",
    "trap": "Nyquist gắn với lấy mẫu/triệt ISI; Hamming gắn với khoảng cách bit và mã sửa lỗi; Fading gắn với suy hao vô tuyến.",
    "hook": "Vùng quyết định theo khoảng cách Euclid nhỏ nhất = Vùng Voronoi."
  },
  "81": {
    "hint": "ASK là phiên bản thông dải (passband) của điều chế biên độ băng gốc PAM.",
    "why": "Điều chế $m$-ASK (Amplitude Shift Keying) truyền thông tin qua $m$ mức biên độ khác nhau của sóng mang cao tần: $s_i(t) = a_i\\,p(t)\\cos(2\\pi f_0 t)$. Nó thu được trực tiếp bằng cách nhân tín hiệu băng gốc $m$-PAM với sóng mang $\\cos(2\\pi f_0 t)$ để dịch phổ lên tần số $f_0$.",
    "trap": "Thay đổi tần số sóng mang là $m$-FSK; loại bỏ sóng mang sẽ quay về điều chế băng gốc $m$-PAM.",
    "hook": "$m$-ASK = $m$-PAM $\\times \\cos(2\\pi f_0 t)$ (biên độ thông dải)."
  },
  "82": {
    "hint": "Chỉ có biên độ thay đổi theo 1 hàm sóng mang duy nhất $\\cos(2\\pi f_0 t)$.",
    "why": "Vì $s_i(t) = a_i\\,p(t)\\cos(2\\pi f_0 t)$ chỉ thay đổi hệ số $a_i$ của duy nhất một hàm cơ sở chuẩn hóa tỉ lệ với $p(t)\\cos(2\\pi f_0 t)$, không gian tín hiệu của $m$-ASK là một chiều ($d = 1$, giống $m$-PAM). Do phép nhân với $\\cos(2\\pi f_0 t)$, mật độ phổ công suất (PSD) dịch lên tập trung quanh $\\pm f_0$ (điều chế thông dải).",
    "trap": "Phổ tập trung quanh tần số $0$ là băng gốc ($m$-PAM). Không gian hai chiều là $m$-PSK ($m \\ge 4$) hoặc $m$-QAM.",
    "hook": "$m$-ASK: $d = 1$ chiều + phổ quanh $\\pm f_0$ (passband)."
  },
  "83": {
    "hint": "Hai biên độ $+A$ và $-A$ khác pha nhau đúng $180^\\circ$ ($\\pi$).",
    "why": "Với $2$-ASK đối cực (antipodal), hai tín hiệu là $+A\\,p(t)\\cos(2\\pi f_0 t)$ và $-A\\,p(t)\\cos(2\\pi f_0 t) = A\\,p(t)\\cos(2\\pi f_0 t + \\pi)$. Việc đảo dấu biên độ hoàn toàn tương đương với dịch pha $\\pi$ rad — do đó $2$-ASK đối cực trùng hệt $2$-PSK (BPSK).",
    "trap": "Đừng nhầm với $2$-FSK (khác tần số, $d=2$) hay $4$-QAM/$8$-PSK ($m$ khác $2$).",
    "hook": "$2$-ASK đối cực $\\equiv$ $2$-PSK (BPSK) vì $-\\cos\\theta = \\cos(\\theta + \\pi)$."
  },
  "84": {
    "hint": "Chữ 'P' trong PSK là Phase (pha).",
    "why": "$m$-PSK (m-ary Phase Shift Keying) biểu diễn $m$ ký hiệu khác nhau bằng cách thay đổi pha $\\theta_i$ của sóng mang hình sin: $s_i(t) = A\\,p(t)\\cos(2\\pi f_0 t + \\theta_i)$ trong khi giữ biên độ $A$ và tần số $f_0$ hoàn toàn không đổi (đường bao không đổi — constant envelope).",
    "trap": "Đổi biên độ là ASK/PAM; đổi tần số là FSK; đổi cả biên độ lẫn pha là QAM.",
    "hook": "ASK đổi biên độ · FSK đổi tần số · PSK đổi pha."
  },
  "85": {
    "hint": "Với $m = 2$, chia đều vòng tròn pha $2\\pi$ thành $2$ điểm.",
    "why": "Trên đường tròn pha $2\\pi$, $m$-PSK đặt $m$ điểm cách đều góc $\\Delta\\theta = \\dfrac{2\\pi}{m}$. Khi $m = 2$ (BPSK), góc lệch pha giữa hai ký hiệu đối cực là $\\Delta\\theta = \\dfrac{2\\pi}{2} = \\pi$ rad ($180^\\circ$, ví dụ pha $0$ và pha $\\pi$), cho khoảng cách Euclid lớn nhất với cùng năng lượng.",
    "trap": "Góc $\\pi/2$ là khoảng cách pha của $4$-PSK (QPSK); góc $\\pi/4$ là của $8$-PSK.",
    "hook": "$m$-PSK: $\\Delta\\theta = 2\\pi/m \\implies$ BPSK ($m=2$) lệch $\\pi$."
  },
  "86": {
    "hint": "Với 2 pha $0$ và $\\pi$, thành phần $\\sin$ vuông pha đều triệt tiêu ($\\sin 0 = \\sin\\pi = 0$).",
    "why": "Hai tín hiệu $2$-PSK là $\\pm A\\,p(t)\\cos(2\\pi f_0 t)$, chỉ nằm dọc theo một trục cơ sở duy nhất ($\\phi_1(t) \\propto p(t)\\cos(2\\pi f_0 t)$) tại hai tọa độ đối xứng $+\\sqrt{E_b}$ và $-\\sqrt{E_b}$ — tức là chùm một chiều đối cực tương tự $2$-PAM.",
    "trap": "Chòm $4$ điểm góc vuông là $4$-PSK (QPSK). Hai điểm vuông góc trên 2 trục là $2$-FSK trực giao.",
    "hook": "$2$-PSK: 1 chiều đối cực ($\\pm\\sqrt{E_b}$), giống hệt $2$-PAM."
  },
  "87": {
    "hint": "Áp dụng công thức lượng giác $\\cos(2\\pi f_0 t + \\theta_i) = \\cos\\theta_i\\cos(2\\pi f_0 t) - \\sin\\theta_i\\sin(2\\pi f_0 t)$.",
    "why": "Khi $m \\ge 4$, các pha $\\theta_i$ không còn cùng nằm trên một đường thẳng nên cả $\\cos\\theta_i$ lẫn $\\sin\\theta_i$ đều khác $0$. Nhờ công thức cộng lượng giác, mọi tín hiệu $m$-PSK đều là tổ hợp tuyến tính của đúng 2 hàm cơ sở trực giao: $\\phi_1(t) \\propto p(t)\\cos(2\\pi f_0 t)$ (nhánh I) và $\\phi_2(t) \\propto p(t)\\sin(2\\pi f_0 t)$ (nhánh Q).",
    "trap": "Không gian tín hiệu của $m$-PSK luôn giữ nguyên $d = 2$ chiều dù $m = 4, 8, 16, 64$ — không tăng thành $m$ chiều!",
    "hook": "$m$-PSK ($m \\ge 4$): luôn $d = 2$ chiều với cơ sở I/Q ($\\cos$ và $\\sin$)."
  },
  "88": {
    "hint": "Khoảng cách từ mỗi điểm tới gốc là $\\sqrt{E_i} = \\sqrt{E_s(\\cos^2\\theta_i + \\sin^2\\theta_i)}$.",
    "why": "Do biên độ sóng mang giữ không đổi cho mọi ký hiệu, năng lượng của mọi điểm $m$-PSK đều bằng nhau: $E_i = E_s(\\cos^2\\theta_i + \\sin^2\\theta_i) = E_s$. Về hình học, cả $m$ điểm đều nằm cách đều góc $2\\pi/m$ trên cùng một đường tròn tâm tại gốc tọa độ bán kính $R = \\sqrt{E_s}$.",
    "trap": "Các điểm không nằm trên một đường thẳng (chỉ $2$-PSK/PAM mới thẳng hàng) và không có năng lượng khác nhau (đó là đặc trưng của $m$-QAM hay $m$-PAM với $m \\ge 4$).",
    "hook": "$m$-PSK: $m$ điểm cách đều trên đường tròn bán kính $\\sqrt{E_s}$ (đồng năng lượng)."
  },
  "89": {
    "hint": "Hai trục vuông góc của bộ điều chế thông dải gọi là In-phase (I) và Quadrature (Q).",
    "why": "Từ công thức $s(t) = \\sum_n (\\alpha[n]\\cos(2\\pi f_0 t) - \\beta[n]\\sin(2\\pi f_0 t))p(t - nT)$, bộ ánh xạ chuyển mỗi cụm $k = \\log_2 m$ bit thành cặp biên độ thực $(\\alpha[n], \\beta[n])$: $\\alpha[n]$ điều biên cho trục đồng pha I ($\\cos$), và $\\beta[n]$ điều biên cho trục vuông pha Q ($\\sin$).",
    "trap": "Fading diện rộng/diện hẹp là đặc tính kênh truyền; mã hóa nguồn/kênh là các khối xử lý bit trước điều chế.",
    "hook": "Cụm $k$ bit → $(\\alpha[n], \\beta[n])$ trên 2 nhánh I (đồng pha) & Q (vuông pha)."
  },
  "90": {
    "hint": "Hàm $\\cos$ và $\\sin$ lệch pha nhau bao nhiêu độ?",
    "why": "Vì $\\sin(2\\pi f_0 t) = \\cos\\!\\left(2\\pi f_0 t - \\dfrac{\\pi}{2}\\right)$, nên trong mạch phần cứng của bộ điều chế I/Q, người ta chỉ cần một bộ dao động tạo sóng mang $\\cos(2\\pi f_0 t)$ rồi cho qua bộ dịch pha $90^\\circ$ ($\\pi/2$) để sinh sóng mang vuông pha trực giao cho nhánh Q.",
    "trap": "Nhân đôi tần số sẽ ra $2f_0$ (không cùng tần số sóng mang). Đảo dấu chỉ cho $-\\cos(2\\pi f_0 t)$, vẫn cùng trục I chứ không trực giao.",
    "hook": "Nhánh Q trực giao nhánh I nhờ bộ dịch pha $90^\\circ$ ($\\pi/2$)."
  },
  "91": {
    "hint": "Tín hiệu thu từ ăng-ten chứa cả nhiễu trắng trải rộng khắp mọi tần số ngoài dải tín hiệu.",
    "why": "Trước khi nhân trộn tần giải điều chế, máy thu đưa tín hiệu đi qua bộ lọc thông dải (BPF / bộ lọc thích hợp) để giữ trọn năng lượng của tín hiệu hữu ích quanh $f_0$ đồng thời cắt sạch nhiễu và tín hiệu can nhiễu ở các băng tần lân cận (nhiễu ngoài băng), ngăn nhiễu lọt vào làm giảm $\\mathrm{SNR}$.",
    "trap": "Tuyệt đối không khuếch đại nhiễu ngoài băng hay giải ánh xạ bit ngay trước khi giải điều chế.",
    "hook": "Cửa ngõ Rx: Lọc dải thích hợp ⇒ chặn nhiễu ngoài băng."
  },
  "92": {
    "hint": "Dùng công thức hạ bậc lượng giác $\\cos^2(x) = \\dfrac{1 + \\cos(2x)}{2}$ và $\\sin(x)\\cos(x) = \\dfrac{\\sin(2x)}{2}$.",
    "why": "Khi nhân $\\alpha\\cos(\\omega_0 t) - \\beta\\sin(\\omega_0 t)$ với $\\cos(\\omega_0 t)$, ta thu được $\\dfrac{\\alpha}{2} + \\dfrac{\\alpha}{2}\\cos(2\\omega_0 t) - \\dfrac{\\beta}{2}\\sin(2\\omega_0 t)$. Thành phần mong muốn $\\alpha/2$ nằm ở băng gốc (tần số thấp), còn các số hạng rác nằm ở tần số cao $2f_0$. Bộ lọc thông thấp (LPF) giữ lại băng gốc $(\\alpha, \\beta)$ và triệt sạch phần $2f_0$.",
    "trap": "LPF không tăng tần số lên $4f_0$, không gán nhãn Gray và không dùng để dịch pha $90^\\circ$.",
    "hook": "Trộn với $\\cos/\\sin$ sinh hài $2f_0$ ⇒ qua LPF lấy lại $(\\alpha, \\beta)$."
  },
  "93": {
    "hint": "Bộ lọc phối hợp chỉ đạt $\\mathrm{SNR}$ cực đại tại đúng một thời điểm duy nhất trong mỗi chu kỳ ký hiệu $T$.",
    "why": "Trong mỗi chu kỳ $T$, biên độ tín hiệu sau LPF/matched filter đạt đỉnh rõ nét và không bị chồng lấn ISI tại đúng thời điểm lấy mẫu $t_0 + nT$. Khối đồng bộ ký hiệu (symbol synchronization) bám sát pha đồng hồ để bộ lấy mẫu (sampler) cắt trúng đỉnh từng ký hiệu, tránh trôi thời gian gây sai lệch biên độ/pha.",
    "trap": "Tạo sóng mang phát nằm ở Tx; mật độ phổ nhiễu là đặc tính vật lý kênh truyền; giải nén MP3 là giải mã nguồn.",
    "hook": "Đồng bộ ký hiệu = Lấy mẫu trúng đỉnh $t_0 + nT$ để tối đa $\\mathrm{SNR}$, tránh ISI."
  },
  "94": {
    "hint": "Hiệu suất phổ $\\eta = \\dfrac{R_b}{B}$ khi mỗi ký hiệu mang $k = \\log_2 m$ bit và băng thông Nyquist tối thiểu $B = R_s$.",
    "why": "Tốc độ bit là $R_b = R_s \\log_2 m$. Với xung Nyquist lý tưởng (hệ số cuốn $\\alpha = 0$), băng thông thông dải tối thiểu của tín hiệu $m$-PSK là $B = R_s$ [Hz]. Do đó hiệu suất phổ lý thuyết là $\\eta = \\dfrac{R_b}{B} = \\log_2 m$ [bps/Hz].",
    "trap": "Đừng nhầm $\\eta = m$ (tăng tuyến tính là sai) hay $2^m$; nếu có hệ số cuốn $\\alpha > 0$ thì băng thông thực tế là $B = (1+\\alpha)R_s$ nên $\\eta = \\dfrac{\\log_2 m}{1+\\alpha}$.",
    "hook": "Hiệu suất phổ lý thuyết $m$-PSK: $\\eta = \\log_2 m$ [bps/Hz]."
  },
  "95": {
    "hint": "Xem công thức băng thông thông dải của xung cos nâng: $B = (1 + \\alpha) R_s$.",
    "why": "Với tốc độ ký hiệu $R_s = 1/T$ cố định, bộ lọc tạo dạng xung cos nâng (RC/RRC) xác định độ rộng băng thông thông dải qua công thức $B = (1 + \\alpha) R_s$, trong đó $\\alpha \\in [0, 1]$ là hệ số cuốn (roll-off factor) kiểm soát phần băng thông dư vượt quá băng thông Nyquist tối thiểu.",
    "trap": "Nhiệt độ ảnh hưởng công suất nhiễu nhiệt ($N = kTB$) chứ không đổi băng thông dạng xung; số bit $0$ hay chiều dài dây nguồn không liên quan.",
    "hook": "Băng thông $m$-PSK: $B = (1 + \\alpha)R_s$ (phụ thuộc hệ số cuốn $\\alpha$)."
  },
  "96": {
    "hint": "Xếp nhiều điểm hơn ($4 \\to 16$) trên cùng một đường tròn bán kính không đổi $\\sqrt{E_s}$.",
    "why": "Vì $m$-PSK đặt toàn bộ $m$ điểm trên cùng một đường tròn bán kính $\\sqrt{E_s}$, khi tăng $m$, mỗi ký hiệu mang nhiều bit hơn ($k = \\log_2 m$ tăng ⇒ tốc độ bit tăng), nhưng góc kẹp giữa hai điểm lân cận $\\Delta\\theta = 2\\pi/m$ thu hẹp lại nên $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$ giảm mạnh ⇒ rất dễ bị nhiễu đẩy sang vùng khác (xác suất lỗi tăng).",
    "trap": "Không có chuyện tăng $m$ trên cùng năng lượng mà lỗi lại giảm hay giữ nguyên. Nếu muốn giữ nguyên $\\mathrm{BER}$ khi tăng $m$, bắt buộc phải tăng công suất phát / $\\mathrm{SNR}$.",
    "hook": "Cùng $E_s$, tăng $m$ trên PSK ⇒ nhanh hơn nhưng $d_{\\min}$ co lại ⇒ dễ lỗi hơn."
  },
  "97": {
    "hint": "Xác suất đuôi phân bố Gaussian trong kênh AWGN luôn được biểu diễn qua hàm $Q$ hoặc $\\operatorname{erfc}$.",
    "why": "Trong kênh AWGN, xác suất lỗi ở $\\mathrm{SNR}$ cao được quyết định chủ yếu bởi khoảng cách Euclid nhỏ nhất $d_{\\min}$ giữa hai điểm chòm sao kế cận và tích phân đuôi phân bố chuẩn Gaussian — viết gọn dưới dạng hàm $Q(x) = \\dfrac{1}{\\sqrt{2\\pi}}\\int_x^\\infty e^{-t^2/2}dt$ hoặc hàm sai số bù $\\operatorname{erfc}(y) = 2Q(\\sqrt{2}\\,y)$.",
    "trap": "Hàm $\\sin$, logarit tự nhiên hay hàm tuyến tính không mô tả đuôi xác suất nhiễu Gaussian.",
    "hook": "Xác suất lỗi AWGN = Khoảng cách $d_{\\min}$ + hàm $Q$ / $\\operatorname{erfc}$."
  },
  "98": {
    "hint": "Dùng $P_s(e) \\approx 2Q\\!\\left(\\sqrt{2\\dfrac{E_s}{N_0}}\\sin\\dfrac{\\pi}{m}\\right)$ với $m = 4$, $E_s = 2E_b$ và $2Q(\\sqrt{2}y) = \\operatorname{erfc}(y)$.",
    "why": "Với $m$-PSK có $m \\ge 4$, xác suất lỗi ký hiệu xấp xỉ: $P_s(e) \\approx 2Q\\!\\left(\\sqrt{\\dfrac{2E_s}{N_0}}\\sin\\dfrac{\\pi}{m}\\right)$. Thay $m = 4$ ($\\sin(\\pi/4) = 1/\\sqrt{2}$) và $E_s = (\\log_2 4)E_b = 2E_b$: đối số bên trong là $\\sqrt{\\dfrac{4E_b}{N_0}}\\cdot\\dfrac{1}{\\sqrt{2}} = \\sqrt{\\dfrac{2E_b}{N_0}}$. Dùng đồng nhất thức $2Q(\\sqrt{2}y) = \\operatorname{erfc}(y)$ với $y = \\sqrt{E_b/N_0}$, ta được $P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$.",
    "trap": "Coi chừng nhầm sang xác suất lỗi bit $P_b(e) \\approx \\dfrac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$ (đề hỏi xác suất lỗi ký hiệu $P_s(e)$ nên KHÔNG có hệ số $1/2$ phía trước, và cũng không phải $1/4$ hay $E_b/(2N_0)$).",
    "hook": "$4$-PSK (QPSK): $P_s(e) \\approx \\operatorname{erfc}(\\sqrt{E_b/N_0})$; $P_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$."
  },
  "99": {
    "hint": "Biểu đồ mắt cho thấy độ mở mắt (chịu nhiễu/ISI/jitter), đồ thị $\\mathrm{BER}$ cho biết tỷ lệ lỗi theo $E_b/N_0$.",
    "why": "Hai công cụ chuẩn khi mô phỏng và đo kiểm $m$-PSK: (1) Biểu đồ mắt (eye diagram) chồng các đoạn tín hiệu sau giải điều chế giúp quan sát trực quan ISI, nhiễu biên độ và độ lệch định thời qua độ mở mắt; (2) Đồ thị thác nước $\\mathrm{BER}$ theo $E_b/N_0$ giúp so sánh khả năng chống nhiễu giữa các mức $m = 2, 4, 8, 16$ để chọn thiết kế phù hợp.",
    "trap": "Chúng là công cụ đo lường và đánh giá hiệu năng, không thay thế phần cứng matched filter, không mã hóa mật khẩu và không chỉ dùng cho Wi-Fi.",
    "hook": "Eye diagram (ISI/jitter trực quan) + đồ thị BER (chống nhiễu theo SNR)."
  },
  "100": {
    "hint": "Bài toán thiết kế viễn thông kinh điển luôn là sự đánh đổi giữa tốc độ/băng thông và độ tin cậy/công suất.",
    "why": "Theo định lý dung lượng kênh Shannon và đặc tính $m$-PSK: tăng $m$ giúp tăng hiệu suất phổ $\\eta = \\log_2 m$ (truyền nhanh hơn trong cùng băng thông), nhưng lại làm $d_{\\min}$ thu nhỏ nên phải tốn thêm $\\mathrm{SNR}$/công suất phát để giữ $\\mathrm{BER}$ chấp nhận được. Chọn $m$ là bài toán tối ưu cân bằng giữa băng thông – tốc độ dữ liệu – khả năng chống nhiễu ($\\mathrm{SNR}$).",
    "trap": "Trong kỹ thuật truyền thông không có 'miễn phí': không bao giờ tồn tại quy luật $m$ càng lớn càng tốt trong mọi điều kiện kênh truyền (kênh nhiễu nặng vẫn phải quay về BPSK/QPSK).",
    "hook": "Chọn $m$-PSK = Đánh đổi Băng thông / Tốc độ ($\\log_2 m$) ↔ Chống nhiễu ($\\mathrm{SNR}$)."
  }
};

window.IT4593_THEORY = [
  // ================= PHẦN I: CHƯƠNG 1 (CÂU 1–20) =================
  [1, 1, 1, 'Mục đích chính của một hệ thống truyền thông là gì?', [
    'Chỉ lưu trữ dữ liệu cục bộ trên máy tính cá nhân.',
    'Truyền tải thông tin từ đầu phát đến đầu thu nhằm cung cấp dịch vụ giao tiếp và trao đổi thông tin.',
    'Chuyển đổi mọi tín hiệu số sang tín hiệu tương tự để lưu trữ.',
    'Loại bỏ hoàn toàn môi trường truyền dẫn vật lý.'
  ], 1],
  [2, 1, 1, 'Ba thành phần cơ bản nhất trong kiến trúc tổng quát của một hệ thống truyền thông bao gồm:', [
    'Bộ định tuyến, bộ chuyển mạch và dây cáp.',
    'Bên phát (transmitter), môi trường truyền dẫn và bên thu (receiver).',
    'Nguồn tin, bộ lọc thông thấp và bộ hiển thị.',
    'Máy tính, ăng-ten và bộ lặp tín hiệu.'
  ], 1],
  [3, 1, 1, 'Trong tháp Dữ liệu – Thông tin – Tri thức – Giá trị, thứ tự tiến hóa từ thấp đến cao là:', [
    'Thông tin → Dữ liệu → Giá trị → Tri thức.',
    'Dữ liệu → Tri thức → Thông tin → Giá trị.',
    'Dữ liệu → Thông tin → Tri thức → Giá trị.',
    'Giá trị → Tri thức → Thông tin → Dữ liệu.'
  ], 2],
  [4, 1, 1, 'Vì sao tín hiệu tương tự (analog) thu được từ các hiện tượng vật lý cần phải trải qua quá trình số hóa?', [
    'Vì tín hiệu tương tự không thể truyền qua sóng vô tuyến.',
    'Vì máy tính chỉ có thể xử lý được dữ liệu ở dạng số (digital).',
    'Vì tín hiệu tương tự luôn có biên độ rời rạc.',
    'Vì tín hiệu số không cần băng thông khi truyền dẫn.'
  ], 1],
  [5, 1, 1, 'Quá trình số hóa (digitization) chuyển đổi tín hiệu tương tự sang tín hiệu số gồm ba bước chính theo đúng thứ tự là:', [
    'Mã hóa, lấy mẫu, lượng tử hóa.',
    'Lượng tử hóa, lấy mẫu, mã hóa.',
    'Lấy mẫu, lượng tử hóa, mã hóa.',
    'Lấy mẫu, giải mã, lượng tử hóa.'
  ], 2],
  [6, 1, 1, 'Trong quá trình số hóa tín hiệu, bước lượng tử hóa (quantization) thực hiện nhiệm vụ gì?', [
    'Đo giá trị biên độ của tín hiệu tại các thời điểm rời rạc.',
    'Chuyển mỗi giá trị mẫu thực liên tục thành giá trị rời rạc gần nhất trong một tập hữu hạn các mức.',
    'Chuyển các mức rời rạc thành sóng mang hình sin.',
    'Thêm các bit dư thừa để phát hiện lỗi đường truyền.'
  ], 1],
  [7, 1, 1, 'Việc tăng số mức lượng tử (tăng số bit mã hóa cho mỗi mẫu) dẫn đến hệ quả nào sau đây?', [
    'Sai số lượng tử tăng lên và dung lượng lưu trữ giảm xuống.',
    'Sai số lượng tử giảm xuống, tín hiệu khôi phục gần tín hiệu gốc hơn nhưng tăng dung lượng lưu trữ.',
    'Không làm thay đổi sai số lượng tử nhưng tăng tốc độ truyền.',
    'Làm giảm chất lượng tín hiệu khôi phục.'
  ], 1],
  [8, 1, 1, 'Ưu điểm nổi bật của tín hiệu số khi truyền qua kênh có nhiễu và sử dụng các bộ lặp (repeaters) là gì?', [
    'Có thể tái tạo nguyên vẹn mà không làm tích lũy nhiễu như tín hiệu tương tự.',
    'Hoàn toàn miễn nhiễm với mọi loại nhiễu ở mọi mức công suất.',
    'Không bao giờ bị suy hao theo khoảng cách truyền dẫn.',
    'Không cần sử dụng mã hóa kênh để phát hiện lỗi.'
  ], 0],
  [9, 1, 1, 'Trong kiến trúc cơ bản của hệ thống truyền thông số, mục đích chính của khối Mã hóa nguồn (source coding) là gì?', [
    'Thêm các bit dư thừa để chống nhiễu trên kênh truyền.',
    'Loại bỏ phần dư thừa (redundancy) nhằm giảm thiểu số bit cần thiết để biểu diễn tín hiệu.',
    'Biến đổi tín hiệu băng gốc lên tần số sóng mang cao tần.',
    'Đồng bộ thời gian giữa bên phát và bên thu.'
  ], 1],
  [10, 1, 1, 'Ví dụ nào sau đây minh họa điển hình cho kỹ thuật mã hóa nguồn?', [
    'Chuẩn nén âm thanh MP3 loại bỏ các tần số mà tai người không nghe thấy được.',
    'Sử dụng mã sửa lỗi để bảo vệ dữ liệu khỏi nhiễu không gian.',
    'Dùng cáp đồng trục để truyền tín hiệu truyền hình.',
    'Dùng bộ lọc phối hợp ở phía thu để tối đa hóa $\\mathrm{SNR}$.'
  ], 0],
  [11, 1, 1, 'Mục đích chính của khối Mã hóa kênh (channel coding) ở phía phát là gì?', [
    'Nén dữ liệu để tiết kiệm dung lượng ổ cứng.',
    'Thêm các bit dư thừa để giúp phát hiện và sửa lỗi xảy ra khi truyền qua kênh có nhiễu, suy hao.',
    'Loại bỏ hoàn toàn các bit $0$ trong chuỗi dữ liệu.',
    'Giảm số mức lượng tử của tín hiệu đầu vào.'
  ], 1],
  [12, 1, 1, 'Kênh truyền dẫn (transmission channel) được định nghĩa là gì?', [
    'Thuật toán nén dữ liệu tại nguồn tin.',
    'Môi trường vật lý truyền tín hiệu từ đầu phát đến đầu thu (ví dụ: cáp dẫn, sóng vô tuyến).',
    'Thiết bị đầu cuối nhận thông tin của người dùng.',
    'Tập hợp các bit nhị phân sau khi giải mã nguồn.'
  ], 1],
  [13, 1, 1, 'Trong mô hình kênh truyền vô tuyến, hiện tượng fading diện rộng (large-scale fading) bao gồm những yếu tố nào?', [
    'Chỉ bao gồm nhiễu trắng cộng Gaussian (AWGN).',
    'Suy hao theo khoảng cách (pathloss) và hiệu ứng che khuất bởi các vật thể lớn (shadow fading).',
    'Sự kết hợp ngẫu nhiên của các tia sóng đa đường ở quy mô bước sóng.',
    'Sai số lượng tử do bộ chuyển đổi tương tự sang số gây ra.'
  ], 1],
  [14, 1, 1, 'Hiện tượng fading diện hẹp (small-scale fading) trong kênh truyền không dây mô tả điều gì?', [
    'Quá trình suy giảm công suất trung bình tỉ lệ thuận với khoảng cách lớn.',
    'Quá trình ngẫu nhiên mô tả sự kết hợp đa đường truyền dẫn từ phía phát tới phía thu.',
    'Sự suy hao tín hiệu bên trong sợi cáp quang.',
    'Hiệu ứng che chắn bởi các tòa nhà cao tầng hoặc đồi núi.'
  ], 1],
  [15, 1, 1, 'Trong chuỗi xử lý ở phía phát của hệ thống truyền thông số, bộ tạo dạng xung (ví dụ bộ lọc cos nâng) có vai trò gì?', [
    'Tăng công suất nhiễu trắng trên kênh truyền.',
    'Sinh ra dạng sóng truyền có băng thông phù hợp và hạn chế giao thoa giữa các ký hiệu liên tiếp.',
    'Giải mã ngược chuỗi bit về dữ liệu gốc ban đầu.',
    'Thay thế hoàn toàn chức năng của khối mã hóa nguồn.'
  ], 1],
  [16, 1, 1, 'Vì sao mô hình nhiễu trắng cộng Gaussian (AWGN) thường được sử dụng trong phân tích hệ thống truyền thông?', [
    'Vì nó có phổ phẳng theo tần số và tính ngẫu nhiên theo thời gian, thuận tiện cho việc phân tích toán học.',
    'Vì nó chỉ xuất hiện tại một tần số duy nhất.',
    'Vì nó là tín hiệu tất định có thể dự đoán chính xác từng giá trị.',
    'Vì nó chỉ tồn tại trong truyền thông có dây.'
  ], 0],
  [17, 1, 1, 'Ở phía thu của hệ thống truyền thông số, bộ lọc phối hợp (matched filter) được thiết kế nhằm mục đích chính nào?', [
    'Khuếch đại đồng đều cả tín hiệu lẫn nhiễu ngoài băng.',
    'Tối đa hóa tỷ lệ tín hiệu trên nhiễu ($\\mathrm{SNR}$) tại thời điểm lấy mẫu.',
    'Nén dữ liệu trước khi đưa ra thiết bị người dùng.',
    'Tạo ra sóng mang cao tần để phát ngược lại trạm gốc.'
  ], 1],
  [18, 1, 1, 'Vai trò của bộ đồng bộ thời gian và tần số ở phía thu là gì?', [
    'Bảo đảm việc lấy mẫu diễn ra tại vị trí thích hợp của mỗi ký hiệu.',
    'Tăng số lượng bit dư thừa trong khung truyền.',
    'Chuyển đổi tín hiệu tương tự thành tín hiệu số tại nguồn phát.',
    'Thay đổi sơ đồ gán nhãn Gray thành gán nhãn nhị phân tự nhiên.'
  ], 0],
  [19, 1, 1, 'Đối với kênh nhiễu trắng cộng Gaussian, bộ quyết định theo tiêu chuẩn cực đại khả năng (ML) hoạt động theo nguyên tắc nào?', [
    'Chọn ngẫu nhiên một ký hiệu bất kỳ trong chùm tín hiệu.',
    'Chọn ký hiệu có điểm biểu diễn gần nhất với đại lượng quan sát trong không gian tín hiệu.',
    'Chọn ký hiệu có năng lượng lớn nhất trong chùm tín hiệu.',
    'Chọn ký hiệu có khoảng cách xa nhất so với gốc tọa độ.'
  ], 1],
  [20, 1, 1, 'Khối Giải mã kênh (channel decoding) ở phía thu thực hiện chức năng nào sau đây?', [
    'Sử dụng các bit dư thừa đã thêm ở phía phát để phát hiện và sửa lỗi truyền dẫn.',
    'Loại bỏ các tần số âm thanh tai người không nghe thấy.',
    'Điều chế tín hiệu lên sóng mang vô tuyến.',
    'Chuyển đổi trực tiếp sóng điện từ thành văn bản.'
  ], 0],

  // ================= PHẦN II: CHƯƠNG 2 (CÂU 21–40) =================
  [21, 2, 2, 'Khái niệm cơ bản về tín hiệu trong kỹ thuật truyền thông là gì?', [
    'Một thiết bị phần cứng dùng để khuếch đại dòng điện.',
    'Một hàm mang thông tin thay đổi theo thời gian (hoặc các biến độc lập khác).',
    'Một hằng số không bao giờ thay đổi giá trị.',
    'Một giao thức định tuyến gói tin trong mạng máy tính.'
  ], 1],
  [22, 2, 2, 'Vì sao việc phân loại tín hiệu lại đóng vai trò nền tảng trong xử lý và truyền thông tín hiệu?', [
    'Giúp lựa chọn phương pháp xử lý, thiết kế bộ lọc, bộ mã hóa và giải pháp lưu trữ/truyền dẫn phù hợp.',
    'Giúp loại bỏ hoàn toàn nhu cầu sử dụng bộ thu.',
    'Giúp biến mọi tín hiệu ngẫu nhiên thành tín hiệu tất định.',
    'Chỉ dùng để đặt tên cho các tệp tin âm thanh.'
  ], 0],
  [23, 2, 2, 'Dựa trên tính chất, giáo trình chia thành bao nhiêu cách phân loại tín hiệu cơ bản?', [
    '3 cách phân loại.',
    '4 cách phân loại.',
    '5 cách phân loại.',
    '7 cách phân loại.'
  ], 2],
  [24, 2, 2, 'Năm cặp phân loại tín hiệu cơ bản được trình bày trong Chương 2 là:', [
    'Liên tục/rời rạc; Tương tự/số; Tuần hoàn/không tuần hoàn; Năng lượng/công suất; Ngẫu nhiên/tất định.',
    'Có dây/không dây; Băng hẹp/băng rộng; Tuyến tính/phi tuyến; Chẵn/lẻ; Thực/phức.',
    'Âm thanh/hình ảnh; 2G/3G; 4G/5G; WiFi/Bluetooth; Quang/vô tuyến.',
    'Lấy mẫu/lượng tử hóa; Mã hóa nguồn/mã hóa kênh; Điều chế/giải điều chế; Đồng bộ/không đồng bộ; Phát/thu.'
  ], 0],
  [25, 2, 2, 'Tiêu chí nào dùng để phân biệt giữa tín hiệu liên tục và tín hiệu rời rạc?', [
    'Miền thời gian (biến độc lập) xác định trên mọi thời điểm hay chỉ tại các thời điểm rời rạc.',
    'Công suất trung bình của tín hiệu lớn hơn hay nhỏ hơn $1$.',
    'Tín hiệu có lặp lại theo chu kỳ hay không.',
    'Tín hiệu có mô tả được bằng công thức toán học hay không.'
  ], 0],
  [26, 2, 2, 'Điểm khác biệt cốt lõi giữa tín hiệu tương tự (analog) và tín hiệu số (digital) là gì?', [
    'Tín hiệu tương tự có biên độ liên tục; tín hiệu số có biên độ chỉ nhận một tập hợp hữu hạn các giá trị.',
    'Tín hiệu tương tự luôn tuần hoàn; tín hiệu số luôn không tuần hoàn.',
    'Tín hiệu tương tự dễ nén dữ liệu bằng máy tính hơn tín hiệu số.',
    'Tín hiệu số không bao giờ bị ảnh hưởng bởi nhiễu.'
  ], 0],
  [27, 2, 2, 'Để thu được tín hiệu số thời gian rời rạc từ một tín hiệu tương tự thời gian liên tục, ta cần thực hiện các quá trình nào?', [
    'Dịch thời gian và đảo ngược thời gian.',
    'Lấy mẫu (sampling) và lượng tử hóa (quantization).',
    'Điều chế pha và lọc thông dải.',
    'Trực giao hóa Gram-Schmidt.'
  ], 1],
  [28, 2, 2, 'Định lý nào là cơ sở lý thuyết quan trọng nhất cho quá trình lấy mẫu chuyển đổi tín hiệu liên tục sang dạng rời rạc?', [
    'Định lý Pythagoras.',
    'Định lý lấy mẫu Nyquist–Shannon.',
    'Định lý bảo toàn năng lượng.',
    'Định lý giới hạn trung tâm.'
  ], 1],
  [29, 2, 2, 'Tín hiệu tuần hoàn (periodic signal) có đặc điểm quan trọng nào trong phân tích và xử lý tín hiệu?', [
    'Không thể biểu diễn trong miền tần số.',
    'Lặp lại sau mỗi chu kỳ xác định và có thể biểu diễn bằng chuỗi Fourier.',
    'Luôn có năng lượng tổng hữu hạn và bằng $0$ khi $t \\to \\infty$.',
    'Chỉ tồn tại ở dạng tín hiệu ngẫu nhiên.'
  ], 1],
  [30, 2, 2, 'Việc xác định chu kỳ của tín hiệu tuần hoàn mang lại lợi ích gì trong thiết kế hệ thống truyền thông?', [
    'Giúp tiết kiệm tài nguyên và dễ dàng phân tích, tổng hợp, thiết kế hệ thống.',
    'Giúp loại bỏ hoàn toàn nhiễu lượng tử.',
    'Giúp tăng số chiều của không gian tín hiệu lên vô hạn.',
    'Không có ý nghĩa thực tế nào.'
  ], 0],
  [31, 2, 2, 'Đặc trưng nào sau đây đúng với một tín hiệu năng lượng (energy signal)?', [
    'Có năng lượng tổng hữu hạn ($0 < E < \\infty$) và công suất trung bình bằng $0$.',
    'Có năng lượng tổng vô hạn và công suất trung bình hữu hạn khác $0$.',
    'Luôn là tín hiệu tuần hoàn kéo dài vô tận theo thời gian.',
    'Có biên độ tăng dần ra vô cùng theo thời gian.'
  ], 0],
  [32, 2, 2, 'Trong các ứng dụng thực tế, tín hiệu công suất (power signal) thường gặp trong lĩnh vực nào?', [
    'Truyền dữ liệu ngắt quãng dạng xung đơn lẻ.',
    'Phát thanh, truyền hình liên tục theo thời gian.',
    'Các xung đơn vị tồn tại trong khoảng thời gian rất ngắn.',
    'Tín hiệu tắt dần nhanh về $0$.'
  ], 1],
  [33, 2, 2, 'Trong các ứng dụng thực tế, tín hiệu năng lượng thường được sử dụng để mô hình hóa loại tín hiệu nào?', [
    'Tín hiệu truyền dữ liệu ngắt quãng hoặc các xung có thời lượng hữu hạn.',
    'Sóng mang hình sin kéo dài từ $-\\infty$ đến $+\\infty$.',
    'Nguồn điện xoay chiều liên tục không ngừng.',
    'Tín hiệu tuần hoàn vô hạn.'
  ], 0],
  [34, 2, 2, 'Điểm khác biệt cốt lõi giữa tín hiệu tất định (deterministic) và tín hiệu ngẫu nhiên (random) là gì?', [
    'Tín hiệu tất định có thể mô tả chính xác bằng công thức toán học; tín hiệu ngẫu nhiên chỉ mô tả được qua các đặc trưng thống kê.',
    'Tín hiệu tất định luôn là tín hiệu số; tín hiệu ngẫu nhiên luôn là tín hiệu tương tự.',
    'Tín hiệu tất định không mang thông tin; tín hiệu ngẫu nhiên không có nhiễu.',
    'Tín hiệu tất định chỉ tồn tại trong miền tần số.'
  ], 0],
  [35, 2, 2, 'Để mô tả và phân tích tín hiệu ngẫu nhiên, người ta thường sử dụng các công cụ toán học nào?', [
    'Xác suất và thống kê như kỳ vọng, phương sai và hàm tự tương quan.',
    'Chỉ dùng phương trình bậc nhất đơn giản.',
    'Chỉ dùng phép dịch thời gian.',
    'Không có công cụ toán học nào mô tả được.'
  ], 0],
  [36, 2, 2, 'Phép dịch thời gian (time shifting) tác động lên tín hiệu như thế nào?', [
    'Làm thay đổi biên độ cực đại của tín hiệu.',
    'Làm trễ hoặc làm sớm tín hiệu dọc theo trục thời gian mà không đổi hình dạng.',
    'Nén hoặc giãn bề rộng của tín hiệu.',
    'Lật ngược tín hiệu qua trục hoành.'
  ], 1],
  [37, 2, 2, 'Phép thu phóng theo thời gian (time scaling) thực hiện biến đổi gì đối với tín hiệu?', [
    'Mở rộng (giãn) hoặc thu hẹp (nén) tín hiệu theo trục thời gian.',
    'Cộng thêm một hằng số vào biên độ tín hiệu.',
    'Chuyển tín hiệu từ dạng liên tục sang dạng rời rạc.',
    'Loại bỏ các thành phần tần số cao.'
  ], 0],
  [38, 2, 2, 'Trong các phép toán cơ bản với tín hiệu theo miền thời gian, phép đảo ngược tín hiệu theo thời gian (time inversion) là trường hợp đặc biệt của phép toán nào?', [
    'Phép dịch thời gian.',
    'Phép thu phóng tín hiệu theo thời gian (với hệ số tỉ lệ bằng $-1$).',
    'Phép lượng tử hóa biên độ.',
    'Phép lấy mẫu tuần hoàn.'
  ], 1],
  [39, 2, 2, 'Vai trò chung của các phép toán cơ bản với tín hiệu (dịch thời gian, thu phóng, đảo ngược) là gì?', [
    'Là công cụ trực quan và quan trọng để phân tích, tổng hợp và biến đổi tín hiệu trong cả miền thời gian và miền tần số.',
    'Chỉ dùng để vẽ đồ thị minh họa mà không có ứng dụng kỹ thuật.',
    'Dùng để thay thế bộ mã hóa kênh.',
    'Dùng để loại bỏ fading diện rộng.'
  ], 0],
  [40, 2, 2, 'Trong quá trình chuyển đổi tương tự sang số, sai số phát sinh do việc làm tròn biên độ thực liên tục về mức rời rạc gần nhất được gọi là gì?', [
    'Nhiễu trắng cộng Gaussian.',
    'Sai số lượng tử (hay nhiễu lượng tử).',
    'Fading đa đường.',
    'Giao thoa liên ký hiệu (ISI).'
  ], 1],

  // ================= PHẦN III: CHƯƠNG 3 (CÂU 41–60) =================
  [41, 3, 3, 'Hệ thống truyền thông số (digital communication system) được hiểu là gì?', [
    'Phương pháp truyền tải thông tin trong đó tín hiệu được mã hóa và điều chế thành tín hiệu số để truyền qua kênh truyền thông.',
    'Hệ thống chỉ sử dụng dây dẫn kim loại để truyền dòng điện một chiều.',
    'Hệ thống chỉ dùng cho giao tiếp trực tiếp bằng lời nói giữa con người.',
    'Hệ thống không cần sử dụng bất kỳ bộ điều chế nào.'
  ], 0],
  [42, 3, 3, 'Những ưu điểm chính giúp hệ thống truyền thông số trở thành nền tảng của hầu hết các ứng dụng hiện đại là:', [
    'Tăng cường khả năng chống nhiễu, bảo mật thông tin và tối ưu hóa hiệu quả truyền tải.',
    'Không cần nguồn điện và không cần ăng-ten.',
    'Không chịu tác động của suy hao khoảng cách.',
    'Loại bỏ hoàn toàn độ trễ truyền dẫn.'
  ], 0],
  [43, 3, 3, 'Ví dụ nào sau đây thuộc nhóm các hệ thống truyền thông số tiêu biểu?', [
    'Các thế hệ mạng di động 2G/3G/4G/5G, thông tin vệ tinh, thông tin quang, modem.',
    'Hệ thống phát thanh AM tương tự truyền thống.',
    'Loa phóng thanh cơ học.',
    'Đĩa than ghi âm tương tự.'
  ], 0],
  [44, 3, 3, 'Thuật ngữ "Modem" là viết tắt của hai chức năng chính nào?', [
    'Monitor – Demodulator.',
    'Modulator – Demodulator (Bộ điều chế – Bộ giải điều chế).',
    'Memory – Decoder.',
    'Multiplexer – Demultiplexer.'
  ], 1],
  [45, 3, 3, 'Trong mô hình nguồn nhị phân lý tưởng (chuỗi bit ngẫu nhiên đồng đều), các bit $u[i]$ thường được giả thiết có tính chất nào?', [
    'Các bit độc lập thống kê với nhau và xác suất xuất hiện bit $0$, bit $1$ bằng nhau: $\\Pr(u[i] = 0) = \\Pr(u[i] = 1) = 0.5$.',
    '$\\Pr(u[i] = 1) = 1$ và $\\Pr(u[i] = 0) = 0$.',
    'Chuỗi bit phải luôn tuần hoàn với chu kỳ cố định.',
    'Bit sau luôn bằng đảo ngược của bit trước.'
  ], 0],
  [46, 3, 3, 'Ở phía phát của hệ thống truyền thông số, sau khi nguồn thông tin được chuyển thành chuỗi bit nhị phân, bước tiếp theo trước khi gán nhãn là gì?', [
    'Gom các bit thành từng từ (cụm) có độ dài cố định $k$ bit để thuận tiện cho việc ánh xạ.',
    'Chuyển ngay chuỗi bit thành tín hiệu âm thanh.',
    'Bỏ qua bước ánh xạ và đưa thẳng ra ăng-ten.',
    'Lọc thông thấp chuỗi bit bằng bộ lọc tương tự.'
  ], 0],
  [47, 3, 3, 'Không gian Hamming $H_k$ trong hệ thống truyền thông số là gì?', [
    'Tập hợp tất cả các véc-tơ nhị phân có độ dài $k$ bit (gồm $2^k$ phần tử).',
    'Không gian Euclid chứa các dạng sóng liên tục.',
    'Tập hợp các tần số sóng mang vô tuyến.',
    'Tập hợp các mức công suất nhiễu trắng.'
  ], 0],
  [48, 3, 3, 'Quá trình gán nhãn nhị phân $e : H_k \\leftrightarrow \\mathcal{M}$ được định nghĩa là gì?', [
    'Quá trình ánh xạ $1$–$1$ giữa các véc-tơ nhị phân $k$-bit trong không gian Hamming $H_k$ và các tín hiệu trong chùm tín hiệu $\\mathcal{M}$.',
    'Quá trình nén chuỗi bit để giảm độ dài $k$.',
    'Quá trình đo khoảng cách địa lý giữa trạm phát và trạm thu.',
    'Quá trình lọc nhiễu ngoài băng ở phía thu.'
  ], 0],
  [49, 3, 3, 'Lý do chính khiến kỹ thuật gán nhãn Gray (Gray coding) thường được ưu tiên sử dụng khi ánh xạ từ bit sang ký hiệu là gì?', [
    'Giúp tăng băng thông của tín hiệu phát.',
    'Giúp giảm số bit bị sai khi máy thu nhầm lẫn giữa hai ký hiệu lân cận nhau.',
    'Giúp loại bỏ hoàn toàn sai số lượng tử.',
    'Giúp giảm số lượng điểm trong chùm tín hiệu $\\mathcal{M}$.'
  ], 1],
  [50, 3, 3, 'Nguyên tắc cốt lõi của quy tắc gán nhãn Gray đối với hai ký hiệu lân cận nhau trên chòm sao tín hiệu là gì?', [
    'Hai nhãn nhị phân của hai ký hiệu lân cận chỉ khác nhau đúng $1$ bit (khoảng cách Hamming bằng $1$).',
    'Hai nhãn nhị phân của hai ký hiệu lân cận phải khác nhau ở tất cả các bit.',
    'Hai ký hiệu lân cận có cùng một nhãn nhị phân giống hệt nhau.',
    'Nhãn nhị phân được gán hoàn toàn ngẫu nhiên không theo quy luật.'
  ], 0],
  [51, 3, 3, 'Nếu một chùm tín hiệu $\\mathcal{M}$ có $m$ ký hiệu (với $m = 2^k$), thì mỗi ký hiệu mang theo bao nhiêu bit thông tin?', [
    '$k = \\log_2 m$ bit.',
    '$m$ bit.',
    '$2m$ bit.',
    '$\\dfrac{m}{2}$ bit.'
  ], 0],
  [52, 3, 3, 'Khoảng cách Hamming giữa hai véc-tơ nhị phân cùng độ dài được định nghĩa là gì?', [
    'Hiệu giá trị thập phân của hai véc-tơ.',
    'Số vị trí bit mà tại đó hai véc-tơ có giá trị khác nhau.',
    'Tổng số bit $1$ có trong cả hai véc-tơ.',
    'Khoảng cách hình học đo bằng mét giữa hai ăng-ten.'
  ], 1],
  [53, 3, 3, 'Mối quan hệ giữa tỷ lệ lỗi ký hiệu ($\\mathrm{SER}$) và tỷ lệ lỗi bit ($\\mathrm{BER}$) được tối ưu hóa nhờ yếu tố nào sau đây?', [
    'Kết hợp thiết kế chòm sao điều chế hợp lý với kỹ thuật gán nhãn Gray.',
    'Giảm công suất phát về $0$.',
    'Bỏ qua bước đồng bộ ký hiệu ở máy thu.',
    'Tăng mức nhiễu trắng trên kênh truyền.'
  ], 0],
  [54, 3, 3, 'Trong truyền thông có dây, thiết bị mạng nào thường dùng để kết nối các máy tính trong cùng mạng cục bộ và thiết bị nào dùng để định tuyến giữa các mạng?', [
    'Switch dùng để chuyển mạch nội bộ; Router dùng để định tuyến giữa các mạng.',
    'Cả Switch và Router đều chỉ làm nhiệm vụ khuếch đại sóng vô tuyến.',
    'Router chỉ dùng cho cáp đồng trục, Switch chỉ dùng cho vệ tinh.',
    'Switch dùng để số hóa tín hiệu tương tự, Router dùng để lượng tử hóa.'
  ], 0],
  [55, 3, 3, 'Môi trường truyền dẫn không dây sử dụng phương tiện vật lý nào để mang thông tin từ máy phát đến máy thu?', [
    'Cáp đồng trục.',
    'Sóng vô tuyến (sóng điện từ truyền trong không gian).',
    'Dây đồng xoắn đôi.',
    'Cáp sợi quang thủy tinh.'
  ], 1],
  [56, 3, 3, 'Trong truyền thông đa sóng mang (như OFDM), vì sao các sóng mang con trực giao lại được sử dụng?', [
    'Cho phép khai thác hiệu quả băng thông mà không gây giao thoa giữa các sóng mang con.',
    'Để tăng công suất tiêu thụ của máy phát.',
    'Để loại bỏ hoàn toàn bước gán nhãn nhị phân.',
    'Để chỉ truyền được $1$ bit trên mỗi giây.'
  ], 0],
  [57, 3, 3, 'Bộ lọc cos nâng (raised-cosine filter) thường được nhắc đến trong hệ thống truyền thông số nhằm giải quyết vấn đề nào?', [
    'Giới hạn băng thông tín hiệu và triệt tiêu/hạn chế giao thoa giữa các ký hiệu liên tiếp (ISI).',
    'Mã hóa bảo mật dữ liệu tầng ứng dụng.',
    'Chuyển đổi tín hiệu số thành tín hiệu tương tự tại loa.',
    'Tăng tốc độ lấy mẫu lên vô hạn.'
  ], 0],
  [58, 3, 3, 'Chỉ số $\\mathrm{SER}$ trong đánh giá hiệu năng hệ thống truyền thông số là viết tắt của cụm từ nào?', [
    'Signal Energy Ratio.',
    'Symbol Error Rate (Tỷ lệ lỗi ký hiệu).',
    'Source Encoding Rate.',
    'Spectrum Efficiency Ratio.'
  ], 1],
  [59, 3, 3, 'Chỉ số $\\mathrm{BER}$ trong đánh giá hiệu năng hệ thống truyền thông số là viết tắt của cụm từ nào?', [
    'Bandwidth Efficiency Rate.',
    'Bit Error Rate (Tỷ lệ lỗi bit).',
    'Binary Encoding Rule.',
    'Baseband Energy Ratio.'
  ], 1],
  [60, 3, 3, 'Trong các ứng dụng thực tế như y tế, thành phố thông minh hay phương tiện kết nối, yêu cầu quan trọng đối với liên kết truyền thông là gì?', [
    'Độ tin cậy cao, độ trễ thấp (thời gian thực), chống nhiễu tốt và bảo mật an toàn.',
    'Chỉ cần tốc độ thấp và không cần bảo mật.',
    'Chỉ sử dụng duy nhất truyền thông băng hẹp cho mọi dịch vụ.',
    'Không cần quản lý phổ tần và năng lượng.'
  ], 0],

  // ================= PHẦN IV: CHƯƠNG 4 (CÂU 61–80) =================
  [61, 4, 4, 'Mục đích chính của việc biểu diễn tín hiệu trong không gian tín hiệu (không gian Euclid $\\mathbb{R}^d$) là gì?', [
    'Đơn giản hóa việc phân tích, trực quan hóa và giải quyết bài toán nhận dạng tín hiệu ở phía thu bằng hình học véc-tơ.',
    'Biến tín hiệu rời rạc thành dạng sóng liên tục phức tạp hơn.',
    'Loại bỏ hoàn toàn bước điều chế sóng mang.',
    'Tăng độ phức tạp tính toán của bộ giải điều chế.'
  ], 0],
  [62, 4, 4, 'Bài toán nhận dạng tín hiệu ở phía thu có liên quan mật thiết đến lĩnh vực lý thuyết nào?', [
    'Lý thuyết ra quyết định (Decision Theory).',
    'Lý thuyết đồ thị.',
    'Lý thuyết số nguyên tố.',
    'Cơ học lượng tử.'
  ], 0],
  [63, 4, 4, 'Một tập hợp các véc-tơ $B = \\{b_1(t), b_2(t), \\dots, b_d(t)\\}$ được gọi là một cơ sở trực chuẩn của không gian tín hiệu khi thỏa mãn đồng thời hai tính chất nào?', [
    'Đôi một trực giao với nhau và mỗi véc-tơ có năng lượng đơn vị (bằng $1$).',
    'Đôi một song song với nhau và mỗi véc-tơ có năng lượng bằng $0$.',
    'Có cùng biên độ cực đại và cùng chu kỳ.',
    'Số lượng véc-tơ luôn lớn hơn số lượng tín hiệu trong chùm $\\mathcal{M}$.'
  ], 0],
  [64, 4, 4, 'Điều kiện trực giao giữa hai véc-tơ cơ sở $b_j(t)$ và $b_i(t)$ (với $j \\neq i$) trên khoảng $[0, T]$ được biểu diễn bằng công thức nào?', [
    '$\\int_0^T b_j(t)\\,b_i(t)\\,dt = 1$.',
    '$\\int_0^T b_j(t)\\,b_i(t)\\,dt = 0$.',
    '$\\int_0^T [b_j(t) + b_i(t)]\\,dt = 0$.',
    '$\\int_0^T b_j^2(t)\\,dt = 0$.'
  ], 1],
  [65, 4, 4, 'Điều kiện năng lượng đơn vị của mỗi véc-tơ cơ sở trực chuẩn $b_j(t)$ trên khoảng $[0, T]$ là:', [
    '$E\\{b_j(t)\\} = \\int_0^T b_j^2(t)\\,dt = 0$.',
    '$E\\{b_j(t)\\} = \\int_0^T b_j^2(t)\\,dt = 1$.',
    '$E\\{b_j(t)\\} = \\int_0^T b_j(t)\\,dt = T$.',
    '$E\\{b_j(t)\\} = \\infty$.'
  ], 1],
  [66, 4, 4, 'Quan hệ giữa số chiều $d$ của không gian tín hiệu (số phần tử của cơ sở trực chuẩn $B$) và số lượng tín hiệu $m$ trong chùm tín hiệu $\\mathcal{M}$ là:', [
    '$d$ luôn lớn hơn $m$ ($d > m$).',
    '$d$ nhỏ hơn hoặc bằng $m$ ($d \\le m$).',
    '$d$ luôn bằng $2^m$.',
    '$d$ luôn bằng $1$ với mọi chùm tín hiệu.'
  ], 1],
  [67, 4, 4, 'Mỗi tín hiệu $s_i(t)$ thuộc chùm tín hiệu $\\mathcal{M}$ được biểu diễn qua cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$ như thế nào?', [
    'Là một tổ hợp tuyến tính: $s_i(t) = \\sum_{j=1}^d s_{ij}\\,b_j(t)$, với $s_{ij} \\in \\mathbb{R}$.',
    'Là tích của tất cả các véc-tơ cơ sở.',
    'Là tổng bình phương của các véc-tơ cơ sở.',
    'Không thể biểu diễn được qua cơ sở trực chuẩn.'
  ], 0],
  [68, 4, 4, 'Thuật toán Gram-Schmidt được sử dụng trong Chương 4 nhằm mục đích gì?', [
    'Xây dựng một cơ sở trực chuẩn cho không gian tín hiệu từ một chùm tín hiệu $\\mathcal{M}$ cho trước.',
    'Nén dữ liệu âm thanh và hình ảnh.',
    'Tạo ra nhiễu trắng cộng Gaussian.',
    'Thực hiện gán nhãn Gray cho chùm tín hiệu.'
  ], 0],
  [69, 4, 4, 'Trong Bước 1 của thuật toán Gram-Schmidt, sau khi đặt $b_1^*(t) = s_1(t)$ (với $s_1(t) \\neq 0$), ta thu được véc-tơ cơ sở trực chuẩn đầu tiên $b_1(t)$ bằng cách nào?', [
    'Chia $b_1^*(t)$ cho căn bậc hai năng lượng của nó: $b_1(t) = \\dfrac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}}$.',
    'Nhân $b_1^*(t)$ với năng lượng của nó.',
    'Lấy đạo hàm của $b_1^*(t)$ theo thời gian.',
    'Giữ nguyên $b_1(t) = s_1(t)$ mà không cần chuẩn hóa.'
  ], 0],
  [70, 4, 4, 'Trong thuật toán Gram-Schmidt, phép tính $s_{21} = \\int_0^T s_2(t)\\,b_1(t)\\,dt$ có ý nghĩa hình học là gì?', [
    'Năng lượng tổng của tín hiệu $s_2(t)$.',
    'Hệ số chiếu (tọa độ hình chiếu) của tín hiệu $s_2(t)$ lên véc-tơ cơ sở $b_1(t)$.',
    'Khoảng cách Hamming giữa $s_1(t)$ và $s_2(t)$.',
    'Tần số sóng mang của tín hiệu.'
  ], 1],
  [71, 4, 4, 'Trong Bước 2 của thuật toán Gram-Schmidt, nếu ta tính được $b_2^*(t) = s_2(t) - s_{21}\\,b_1(t) = 0$ thì điều này chứng tỏ điều gì?', [
    'Tín hiệu $s_2(t)$ trực giao với $b_1(t)$.',
    'Tín hiệu $s_2(t)$ phụ thuộc tuyến tính vào $b_1(t)$, do đó không thêm véc-tơ cơ sở mới vào $B$.',
    'Thuật toán bị lỗi và phải dừng lại ngay lập tức.',
    'Không gian tín hiệu có số chiều bằng $0$.'
  ], 1],
  [72, 4, 4, 'Phát biểu nào sau đây là chính xác về tính duy nhất của cơ sở trực chuẩn thu được từ thuật toán Gram-Schmidt?', [
    'Cơ sở trực chuẩn là duy nhất tuyệt đối, không phụ thuộc thứ tự chọn tín hiệu.',
    'Cơ sở trực chuẩn không duy nhất vì phụ thuộc vào thứ tự chọn tín hiệu khởi tạo, nhưng chúng đều sinh ra cùng một không gian tín hiệu $\\mathcal{S}$.',
    'Thay đổi thứ tự chọn tín hiệu sẽ làm thay đổi số chiều $d$ của không gian tín hiệu.',
    'Bắt buộc phải khởi tạo bằng tín hiệu có năng lượng lớn nhất.'
  ], 1],
  [73, 4, 4, 'Trong thuật toán Gram-Schmidt, ta có thể tách riêng hai quá trình trực giao hóa và chuẩn hóa năng lượng không?', [
    'Có, có thể tìm toàn bộ $d$ véc-tơ trực giao trước rồi mới chuẩn hóa năng lượng của chúng ở bước cuối.',
    'Không, bắt buộc phải chuẩn hóa trước khi trực giao hóa.',
    'Chỉ tách được khi $d = 1$.',
    'Chỉ tách được khi các tín hiệu có năng lượng bằng $0$.'
  ], 0],
  [74, 4, 4, 'Khi đã biểu diễn tín hiệu $s_i(t)$ dưới dạng véc-tơ tọa độ $(s_{i1}, s_{i2}, \\dots, s_{id})$ trong cơ sở trực chuẩn, năng lượng của tín hiệu đó được tính nhanh bằng công thức nào?', [
    '$E_i = \\sum_{j=1}^d s_{ij}$.',
    '$E_i = \\sum_{j=1}^d s_{ij}^2$ (tổng bình phương các tọa độ).',
    '$E_i = \\sqrt{\\sum_{j=1}^d s_{ij}}$.',
    '$E_i = 1$ với mọi tín hiệu.'
  ], 1],
  [75, 4, 4, 'Mối quan hệ giữa năng lượng trên mỗi bit ($E_b$) và năng lượng trung bình trên mỗi ký hiệu ($E_s$) đối với chùm tín hiệu có $m = 2^k$ ký hiệu là:', [
    '$E_b = E_s \\times k$.',
    '$E_b = \\dfrac{E_s}{k}$ (với $k = \\log_2 m$).',
    '$E_b = \\dfrac{E_s}{m}$.',
    '$E_b = E_s + k$.'
  ], 1],
  [76, 4, 4, 'Quá trình rời rạc hóa tín hiệu bằng cơ sở trực chuẩn mang lại lợi ích gì cho việc xử lý ở phía thu?', [
    'Ánh xạ mỗi tín hiệu liên tục thành một véc-tơ trong không gian Euclid $\\mathbb{R}^d$, thuận lợi cho tính toán số và loại bỏ phần nhiễu nằm ngoài không gian tín hiệu $\\mathcal{S}$.',
    'Giúp tăng công suất nhiễu trong không gian tín hiệu.',
    'Làm mất hoàn toàn thông tin pha của tín hiệu.',
    'Thay thế hoàn toàn ăng-ten thu.'
  ], 0],
  [77, 4, 4, 'Ở phía thu, để chiếu tín hiệu thu được $r(t) = s(t) + n(t)$ lên các véc-tơ cơ sở trực chuẩn $b_j(t)$, máy thu sử dụng cấu trúc nào?', [
    'Các bộ nhân – tích phân (bộ tương quan) hoặc bộ lọc phối hợp.',
    'Bộ nén dữ liệu MP3.',
    'Bộ chuyển đổi số sang tương tự (DAC).',
    'Bộ tạo xung hình chữ nhật.'
  ], 0],
  [78, 4, 4, 'Xét không gian tín hiệu $\\mathcal{S}$ được sinh bởi hệ $\\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$. Sau khi thực hiện chuẩn trực Gram-Schmidt, ta thu được cơ sở trực chuẩn $\\{\\phi_1(t), \\phi_2(t)\\}$. Phát biểu nào sau đây là đúng?', [
    '$\\mathcal{S} = \\{\\alpha_1 \\phi_1(t) + \\alpha_2 \\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$.',
    '$\\mathcal{S} = \\{\\alpha_1^2 \\phi_1(t) + \\alpha_2^2 \\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$.',
    'Không gian $\\mathcal{S}$ có số chiều bằng $4$.',
    'Hai hàm $\\phi_1(t)$ và $\\phi_2(t)$ phụ thuộc tuyến tính với nhau.'
  ], 0],
  [79, 4, 4, 'Đại lượng nào trong không gian tín hiệu đóng vai trò quyết định trực tiếp đến khả năng chống nhiễu (xác suất lỗi) của một sơ đồ điều chế trong kênh AWGN?', [
    'Khoảng cách Euclid tối thiểu ($d_{\\min}$) giữa các điểm trong chòm sao tín hiệu.',
    'Tên gọi của các véc-tơ cơ sở.',
    'Thứ tự sắp xếp các tín hiệu khi chạy thuật toán Gram-Schmidt.',
    'Chu kỳ lấy mẫu của nguồn âm thanh gốc.'
  ], 0],
  [80, 4, 4, 'Vùng quyết định chia không gian tín hiệu dựa trên tiêu chuẩn khoảng cách Euclid tối thiểu đến từng điểm tín hiệu được gọi là gì?', [
    'Vùng Nyquist.',
    'Vùng Voronoi.',
    'Vùng Hamming.',
    'Vùng Fading.'
  ], 1],

  // ================= PHẦN V: CHƯƠNG 11 (CÂU 81–100) =================
  [81, 5, 11, 'Điều chế $m$-ASK (Amplitude Shift Keying – khóa dịch biên độ) thu được bằng cách nào?', [
    'Áp dụng điều chế tuyến tính (nhân với sóng mang) cho điều chế băng gốc $m$-PAM.',
    'Thay đổi tần số sóng mang theo chuỗi bit đầu vào.',
    'Chỉ thay đổi chu kỳ lấy mẫu của tín hiệu.',
    'Loại bỏ hoàn toàn sóng mang $\\cos(2\\pi f_0 t)$.'
  ], 0],
  [82, 5, 11, 'Đặc điểm về không gian tín hiệu và phổ của điều chế $m$-ASK là gì?', [
    'Không gian tín hiệu một chiều (giống $m$-PAM) và mật độ phổ công suất tập trung quanh tần số $f_0$ (điều chế thông dải).',
    'Không gian tín hiệu ba chiều và là điều chế băng gốc.',
    'Không gian tín hiệu hai chiều và phổ tập trung quanh tần số $0$.',
    'Không thể biểu diễn bằng cơ sở trực chuẩn.'
  ], 0],
  [83, 5, 11, 'Trong thực tế, điều chế $2$-ASK đối cực luôn được gọi bằng tên nào khác?', [
    '$2$-FSK.',
    '$2$-PSK (hay BPSK – Binary Phase Shift Keying).',
    '$4$-QAM.',
    '$8$-PSK.'
  ], 1],
  [84, 5, 11, 'Điều chế khóa dịch pha $m$-PSK (m-ary Phase Shift Keying) truyền thông tin bằng cách thay đổi đại lượng nào của sóng mang?', [
    'Biên độ của sóng mang.',
    'Pha của sóng mang (giữ nguyên biên độ và tần số).',
    'Tần số của sóng mang.',
    'Độ rộng xung của bộ lọc thông thấp.'
  ], 1],
  [85, 5, 11, 'Trong điều chế $2$-PSK, hai pha sóng mang đại diện cho bit $0$ và bit $1$ lệch nhau một góc bằng bao nhiêu?', [
    '$\\dfrac{\\pi}{4}$.',
    '$\\dfrac{\\pi}{2}$.',
    '$\\pi$ (ví dụ pha $0$ và pha $\\pi$).',
    '$2\\pi$.'
  ], 2],
  [86, 5, 11, 'Đặc điểm hình học của chùm tín hiệu điều chế $2$-PSK trên chòm sao điều chế là gì?', [
    'Chùm tín hiệu một chiều và đối cực, gồm hai điểm nằm trên trục số thực tương tự $2$-PAM.',
    'Gồm $4$ điểm nằm trên bốn góc của hình vuông.',
    'Gồm $2$ điểm nằm vuông góc với nhau trên hai trục khác nhau.',
    'Gồm vô số điểm phân bố đều trên trục tung.'
  ], 0],
  [87, 5, 11, 'Đối với điều chế $m$-PSK (với $m \\ge 4$), không gian tín hiệu có số chiều là bao nhiêu và hai cơ sở trực giao là gì?', [
    'Không gian một chiều với cơ sở $p(t)$.',
    'Không gian hai chiều với hai cơ sở trực giao tỉ lệ với $p(t)\\cos(2\\pi f_0 t)$ và $p(t)\\sin(2\\pi f_0 t)$.',
    'Không gian $m$ chiều với $m$ cơ sở độc lập.',
    'Không gian ba chiều với ba sóng mang khác tần số.'
  ], 1],
  [88, 5, 11, 'Đặc điểm hình học chính xác mô tả các điểm tín hiệu của điều chế $m$-PSK trong không gian tín hiệu hai chiều là gì?', [
    'Các điểm nằm rải rác ngẫu nhiên trong mặt phẳng.',
    'Các điểm nằm đều pha trên cùng một đường tròn tâm tại gốc tọa độ, do đó có cùng năng lượng.',
    'Các điểm nằm trên cùng một đường thẳng đi qua gốc tọa độ.',
    'Các điểm có năng lượng hoàn toàn khác nhau.'
  ], 1],
  [89, 5, 11, 'Trong bộ điều chế $m$-PSK ở phía phát, mỗi cụm $k = \\log_2 m$ bit được ánh xạ thành hai thành phần nào?', [
    'Thành phần đồng pha $\\alpha[n]$ (trục I) và thành phần vuông pha $\\beta[n]$ (trục Q).',
    'Thành phần tần số thấp và thành phần tần số cao.',
    'Thành phần mã hóa nguồn và thành phần mã hóa kênh.',
    'Thành phần fading diện rộng và fading diện hẹp.'
  ], 0],
  [90, 5, 11, 'Trong cấu trúc bộ điều chế $m$-PSK, sóng mang nhân với nhánh vuông pha (trục Q) được tạo ra từ sóng mang $\\cos(2\\pi f_0 t)$ của nhánh đồng pha (trục I) bằng cách nào?', [
    'Nhân đôi tần số sóng mang.',
    'Đưa qua bộ dịch pha $90^\\circ$ ($\\dfrac{\\pi}{2}$) để tạo thành $\\sin(2\\pi f_0 t)$.',
    'Đưa qua bộ lọc thông thấp.',
    'Đảo dấu biên độ sóng mang.'
  ], 1],
  [91, 5, 11, 'Trong bộ giải điều chế $m$-PSK ở phía thu, bước đầu tiên khi tín hiệu đi từ kênh truyền vào máy thu là đưa qua bộ lọc thích hợp nhằm mục đích gì?', [
    'Giới hạn phổ, chỉ giữ lại thành phần trong miền tần số của tín hiệu đã điều chế và loại bỏ nhiễu ngoài băng.',
    'Nhân tín hiệu với sóng mang tần số $2f_0$.',
    'Ánh xạ ngược ký hiệu thành chuỗi bit ngay lập tức.',
    'Khuếch đại nhiễu ngoài băng để dễ quan sát.'
  ], 0],
  [92, 5, 11, 'Ở bộ giải điều chế $m$-PSK, sau khi chia tín hiệu làm hai nhánh và nhân với $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$, vì sao mỗi nhánh phải đi qua bộ lọc thông thấp?', [
    'Để loại bỏ các thành phần tần số cao phát sinh do phép nhân (đặc biệt ở tần số $2f_0$), giữ lại biên độ $\\alpha[i]$ và $\\beta[i]$.',
    'Để tăng tần số sóng mang lên $4f_0$.',
    'Để thực hiện gán nhãn Gray.',
    'Để tạo ra hiệu ứng dịch pha $90^\\circ$.'
  ], 0],
  [93, 5, 11, 'Trong bộ giải điều chế $m$-PSK, khối Đồng bộ ký hiệu có nhiệm vụ gì?', [
    'Xác định chính xác thời điểm lấy mẫu tối ưu $t_0 + nT$ trùng với đỉnh của mỗi ký hiệu để giảm sai số lấy mẫu.',
    'Tạo ra sóng mang $\\cos(2\\pi f_0 t)$ ở phía phát.',
    'Tính toán mật độ phổ công suất của nhiễu trắng.',
    'Giải nén dữ liệu âm thanh MP3.'
  ], 0],
  [94, 5, 11, 'Hiệu quả sử dụng phổ (hiệu suất phổ) lý thuyết của hệ thống điều chế $m$-PSK được xác định bởi công thức nào?', [
    '$\\eta = m\\;[\\text{bps/Hz}]$.',
    '$\\eta = \\log_2 m\\;[\\text{bps/Hz}]$.',
    '$\\eta = \\dfrac{1}{m}\\;[\\text{bps/Hz}]$.',
    '$\\eta = 2^m\\;[\\text{bps/Hz}]$.'
  ], 1],
  [95, 5, 11, 'Băng thông yêu cầu của tín hiệu điều chế $m$-PSK phụ thuộc vào thông số nào của bộ lọc tạo dạng xung?', [
    'Hệ số cuốn (roll-off factor) của bộ lọc.',
    'Nhiệt độ môi trường.',
    'Số lượng bit $0$ trong bản tin.',
    'Chiều dài dây cáp nguồn.'
  ], 0],
  [96, 5, 11, 'Trong phương pháp điều chế $m$-PSK, khi tăng số mức điều chế $m$ (ví dụ từ $4$-PSK lên $16$-PSK) trong cùng điều kiện năng lượng phát (không tăng $\\mathrm{SNR}$), điều gì sẽ xảy ra?', [
    'Tốc độ truyền dữ liệu tăng lên, khoảng cách giữa các điểm chòm sao giảm nên xác suất lỗi (độ nhạy với nhiễu) tăng lên.',
    'Tốc độ truyền dữ liệu giảm xuống và xác suất lỗi cũng giảm xuống.',
    'Khoảng cách giữa các điểm chòm sao tăng lên làm giảm xác suất lỗi.',
    'Xác suất lỗi hoàn toàn không thay đổi.'
  ], 0],
  [97, 5, 11, 'Trong kênh nhiễu trắng cộng Gaussian (AWGN), xác suất lỗi bit ($\\mathrm{BER}$) của điều chế $m$-PSK thường được phân tích dựa trên yếu tố nào và xấp xỉ bằng hàm toán học nào?', [
    'Dựa trên khoảng cách tối thiểu giữa các điểm chòm sao và xấp xỉ bằng hàm $Q$ hoặc hàm $\\operatorname{erfc}$.',
    'Dựa trên chu kỳ lấy mẫu và xấp xỉ bằng hàm $\\sin$.',
    'Dựa trên số lượng bộ lặp và xấp xỉ bằng hàm logarit tự nhiên.',
    'Dựa trên kích thước tệp tin và xấp xỉ bằng hàm tuyến tính.'
  ], 0],
  [98, 5, 11, 'Với mức điều chế $4$-PSK trong kênh AWGN, khi tỷ số $\\dfrac{E_b}{N_0} \\to +\\infty$, xác suất lỗi ký hiệu $P_s(e)$ được xấp xỉ bởi biểu thức nào sau đây?', [
    '$P_s(e) \\approx \\dfrac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{2N_0}}\\right)$.',
    '$P_s(e) \\approx \\dfrac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$.',
    '$P_s(e) \\approx \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$.',
    '$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$.'
  ], 3],
  [99, 5, 11, 'Trong đánh giá chất lượng hệ thống điều chế $m$-PSK (trên hai kênh I và Q), biểu đồ mắt (eye diagram) và đồ thị $\\mathrm{BER}$ có tác dụng gì?', [
    'Giúp đánh giá trực quan hiệu năng, mức độ nhiễu/méo của hệ thống theo từng mức điều chế $m$ để hỗ trợ thiết kế thực tế.',
    'Dùng để thay thế cho bộ lọc phối hợp trong phần cứng máy thu.',
    'Dùng để mã hóa mật khẩu người dùng.',
    'Chỉ dùng để đo tốc độ mạng Wi-Fi.'
  ], 0],
  [100, 5, 11, 'Khi thiết kế hệ thống truyền thông số sử dụng $m$-PSK, việc lựa chọn giá trị $m$ (như $2, 4, 8, 16$) cần cân nhắc sự đánh đổi giữa các yếu tố nào?', [
    'Băng thông, tốc độ dữ liệu (hiệu suất phổ) và chất lượng tín hiệu (khả năng chống nhiễu / tỷ số $\\mathrm{SNR}$).',
    'Chỉ phụ thuộc vào kích thước vật lý của màn hình hiển thị.',
    'Chỉ phụ thuộc vào loại cáp mạng sử dụng ở tầng liên kết.',
    'Không có sự đánh đổi nào, $m$ càng lớn càng tốt trong mọi điều kiện kênh truyền.'
  ], 0]
].map(([num, part, chapter, prompt, opts, correct]) => {
  const ex = (window.IT4593_THEORY_EXPLANATIONS && window.IT4593_THEORY_EXPLANATIONS[num]) || {};
  return {
    id: 'th_' + num,
    num,
    part,
    chapter,
    tier: 2,
    isTheory: true,
    prompt: `Câu ${num}. ${prompt}`,
    options: opts.map(text => ({ text })),
    correct,
    hint: ex.hint || 'Đọc kỹ từ khóa chính trong câu hỏi và loại trừ các phương án sai rõ ràng.',
    feedback: {
      why: ex.why || `Đáp án đúng: ${opts[correct]}`,
      trap: ex.trap || 'Đọc kỹ từ khóa khái niệm trong đề để tránh nhầm với các định nghĩa gần giống.',
      hook: ex.hook || `Thuộc Phần ${['I', 'II', 'III', 'IV', 'V'][part - 1]} (Chương ${chapter}) — Bấm ôn lại trong Kho Lý thuyết nếu cần củng cố!`
    }
  };
});
