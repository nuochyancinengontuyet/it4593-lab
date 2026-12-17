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
].map(([num, part, chapter, prompt, opts, correct]) => ({
  id: 'th_' + num,
  num,
  part,
  chapter,
  tier: 2,
  isTheory: true,
  prompt: `Câu ${num}. ${prompt}`,
  options: opts.map(text => ({ text })),
  correct,
  feedback: {
    why: `Đáp án đúng: ${opts[correct]}`,
    trap: 'Đọc kỹ từ khóa khái niệm trong đề để tránh nhầm với các định nghĩa gần giống.',
    hook: `Thuộc Phần ${['I', 'II', 'III', 'IV', 'V'][part - 1]} (Chương ${chapter}) — Bấm ôn lại trong Kho Lý thuyết nếu cần củng cố!`
  }
}));
