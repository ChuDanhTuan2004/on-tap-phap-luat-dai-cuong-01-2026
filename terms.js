const quizData = [
    {
        "term": "Câu 1: Nhà nước ra đời và tồn tại khi:\nA. Con người xuất hiện\nB. Xã hội có giai cấp\nC. Xã hội không có giai cấp\nD. Tổ chức Thị tộc ra đời",
        "definition": "B"
    },
    {
        "term": "Câu 2: Xã hội loài người đã trải qua thời kỳ không có nhà nước và pháp luật đó là:\nA. Xã hội cộng sản nguyên thủy\nB. Xã hội phong kiến\nC. Xã hội chiếm hữu nô lệ\nD. Xã hội tư bản chủ nghĩa",
        "definition": "A"
    },
    {
        "term": "Câu 3: Nguồn thu chủ yếu nào của ngân sách quốc gia dùng để chi trả các hoạt động của bộ máy nhà nước?\nA. Nguồn thuế đóng góp từ xã hội\nB. Nhà nước trực tiếp tạo ra của cải vật chất\nC. Nhà nước huy động đóng góp từ các tổ chức quốc tế\nD. Từ các tổ chức từ thiện trong và ngoài nước",
        "definition": "A"
    },
    {
        "term": "Câu 4: Lịch sử xã hội có giai cấp đã tồn tại mấy kiểu nhà nước:\nA. 2\nB. 3\nC. 4\nD. 5",
        "definition": "C"
    },
    {
        "term": "Câu 5: Kiểu nhà nước đầu tiên trong lịch sử xã hội có giai cấp là:\nA. Nhà nước chủ nô\nB. Nhà nước phong kiến\nC. Nhà nước tư sản\nD. Nhà nước xã hội chủ nghĩa",
        "definition": "A"
    },
    {
        "term": "Câu 6: Nhà nước đơn nhất được hiểu là:\nA. Nhà nước bao gồm nhiều quốc gia hợp thành, có hệ thống pháp luật riêng\nB. Nhà nước có chủ quyền chung, có hệ thống cơ quan quyền lực và quản lý thống nhất từ Trung ương đến địa phương\nC. Nhà nước có nhiều hệ thống pháp luật được áp dụng cho mỗi vùng lãnh thổ khác nhau\nD. Nhà nước chỉ có một hệ thống pháp luật áp dụng cho một liên bang",
        "definition": "B"
    },
    {
        "term": "Câu 7: Nhà nước Liên bang được hiểu là:\nA. Nhà nước do từ hai hay nhiều thành viên có chủ quyền hợp lại\nB. Nhà nước chỉ có một lãnh thổ toàn vẹn thống nhất\nC. Nhà nước chỉ có một hệ thống pháp luật áp dụng cho toàn liên bang\nD. Nhà nước chỉ có một hệ thống cơ quan nhà nước chung cho toàn liên bang",
        "definition": "A"
    },
    {
        "term": "Câu 8: Nước nào sau đây có hình thức nhà nước là chính thể cộng hòa tổng thống:\nA. Mỹ\nB. Cuba\nC. Việt Nam\nD. Trung Quốc",
        "definition": "A"
    },
    {
        "term": "Câu 9: Nhà nước CHXHCN Việt Nam có hình thức cấu trúc nhà nước:\nA. Nhà nước đơn nhất\nB. Nhà nước liên bang\nC. Nhà nước quân chủ\nD. Nhà nước cộng hòa tổng thống",
        "definition": "A"
    },
    {
        "term": "Câu 10: Văn bản nào sau đây có hiệu lực cao nhất trong hệ thống pháp luật Việt Nam:\nA. Luật\nB. Pháp lệnh\nC. Hiến pháp\nD. Nghị quyết",
        "definition": "C"
    },
    {
        "term": "Câu 11: Quốc hội nước Cộng Hòa XHCN Việt Nam được hiểu là:\nA. Cơ quan đại biểu cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất của nước Cộng hòa XHCN Việt Nam\nB. Cơ quan hành chính nhà nước cao nhất của nước cộng hòa XHCN Việt Nam\nC. Cơ quan tư pháp có vị trí tương đối độc lập trong bộ máy nhà nước Việt Nam\nD. Cơ quan có chức năng xét xử của nhà nước",
        "definition": "A"
    },
    {
        "term": "Câu 12: Chọn đáp án đúng nhất: Chức năng của Quốc Hội là:\nA. Chức năng lập hiến, lập pháp; chức năng quyết định các vấn đề quan trọng của đất nước; chức năng giám sát tối cao\nB. Chức năng quyết định các vấn đề quan trọng của đất nước\nC. Chức năng giám sát tối cao\nD. Chức năng lập hiến, lập pháp",
        "definition": "A"
    },
    {
        "term": "Câu 13: Nhiệm kỳ mỗi khóa của Quốc hội là:\nA. 3 năm\nB. 4 năm\nC. 5 năm\nD. 6 năm",
        "definition": "C"
    },
    {
        "term": "Câu 14: Chủ tịch nước Cộng hòa XHCN Việt Nam được hiểu là:\nA. Người đứng đầu Quốc hội nước Cộng hòa XHCN Việt Nam\nB. Người đứng đầu Đảng cộng sản Việt Nam\nC. Người đứng đầu Nhà nước, thay mặt nước Cộng hòa XHCN Việt Nam về đối nội và đối ngoại\nD. Người đứng đầu cơ quan hành chính nhà nước",
        "definition": "C"
    },
    {
        "term": "Câu 15: Chính phủ nước Cộng hòa XHCN Việt Nam được hiểu là:\nA. Cơ quan đại biểu cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất của nước Cộng hòa XHCN Việt Nam\nB. Cơ quan hành chính nhà nước cao nhất của nước Cộng hòa XHCN Việt Nam\nC. Cơ quan tư pháp có vị trí tương đối độc lập trong bộ máy nhà nước Việt Nam\nD. Cơ quan nhà nước có chức năng xét xử",
        "definition": "B"
    },
    {
        "term": "Câu 16: Viện kiểm sát nhân dân được hiểu là:\nA. Cơ quan đại biểu cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất của nước Cộng hòa XHCN Việt Nam\nB. Cơ quan hành chính nhà nước cao nhất của nước cộng hòa XHCN Việt Nam\nC. Cơ quan tư pháp có vị trí tương đối độc lập trong bộ máy nhà nước Cộng hòa XHCN Việt Nam\nD. Cơ quan nhà nước có chức năng xét xử",
        "definition": "C"
    },
    {
        "term": "Câu 17: Hội đồng nhân dân các cấp được hiểu là:\nA. Cơ quan quyền lực nhà nước ở địa phương, đại diện cho ý chí, nguyện vọng của nhân dân, do nhân dân địa phương bầu ra...\nB. Cơ quan đại biểu cao nhất của nhân dân, cơ quan quyền lực nhà nước cao nhất của nước Cộng hòa XHCN Việt Nam\nC. Cơ quan hành chính nhà nước cao nhất của nước cộng hòa XHCN Việt Nam\nD. Cơ quan tư pháp có vị trí tương đối độc lập trong bộ máy nhà nước Việt Nam",
        "definition": "A"
    },
    {
        "term": "Câu 18: Hội đồng nhân dân do ai bầu ra?\nA. Ủy ban nhân dân\nB. Nhân dân bầu ra\nC. Quốc hội\nD. Chính phủ",
        "definition": "B"
    },
    {
        "term": "Câu 19: Ủy ban nhân dân các cấp được hiểu là:\nA. Cơ quan hành chính ở địa phương, do Hội đồng nhân dân cùng cấp bầu ra là cơ quan chấp hành của Hội đồng nhân dân...\nB. Cơ quan quyền lực nhà nước ở địa phương, đại diện cho ý chí, nguyện vọng của nhân dân...\nC. Cơ quan hành chính nhà nước cao nhất của nước cộng hòa XHCN Việt Nam\nD. Cơ quan tư pháp có vị trí tương đối độc lập trong bộ máy nhà nước Việt Nam",
        "definition": "A"
    },
    {
        "term": "Câu 20: Ủy ban nhân dân bao gồm:\nA. Chủ tịch, Phó Chủ tịch và các ủy viên\nB. Chủ tịch và Phó Chủ tịch\nC. Chủ tịch ủy ban nhân dân và chủ tịch hội đồng nhân dân\nD. Chủ tịch và Chủ tịch mặt trận tổ quốc Việt Nam",
        "definition": "A"
    },
    {
        "term": "Câu 21: Chức năng của Tòa án:\nA. Chức năng xét xử\nB. Chức năng thực hành quyền công tố\nC. Chức năng kiểm sát hoạt động tư pháp\nD. Chức năng quản lý nhà nước",
        "definition": "A"
    },
    {
        "term": "Câu 22: Đặc điểm của pháp luật là gì?\nA. Tính quyền lực nhà nước, tính quy phạm phổ biến, tính bắt buộc chung, tính hệ thống, tính xác định về hình thức.\nB. Tính xác định chặt chẽ về mặt hình thức, tính khoa học\nC. Tính được bảo đảm bằng nhà nước, tính thực tiễn\nD. Tính quyền lực nhà nước, tính quy phạm phổ biến",
        "definition": "A"
    },
    {
        "term": "Câu 23: Vai trò của pháp luật là gì?\nA. Cơ sở cho việc tổ chức hoạt động và giám sát đối với bộ máy nhà nước\nB. Góp phần tổ chức, quản lý, điều tiết nền kinh tế\nC. Góp phần tổ chức, quản lý, điều tiết nền kinh tế; cơ sở cho việc tổ chức hoạt động và giám sát đối với bộ máy nhà nước; thiết lập các mối quan hệ ngoại giao...\nD. Góp phần tổ chức, quản lý, điều tiết nền kinh tế; thiết lập các mối quan hệ ngoại giao...",
        "definition": "C"
    },
    {
        "term": "Câu 24: Đặc điểm của pháp luật?\nA. Mang tính quyền lực nhà nước\nB. Quy tắc xử sự có tính bắt buộc chung\nC. Có mối quan hệ mật thiết với nhau tạo thành hệ thống thống nhất các quy phạm pháp luật\nD. Tất cả các đáp án trên",
        "definition": "D"
    },
    {
        "term": "Câu 25: Quy phạm pháp luật là gì?\nA. Là quy tắc xử sự chung do nhà nước đặt ra và bảo đảm thực hiện\nB. Là quy tắc xử sự chung do nhà nước đặt ra hoặc thừa nhận và bảo đảm thực hiện nhằm điều chỉnh quan hệ xã hội...\nC. Nhằm điều chỉnh quan hệ xã hội theo hướng nhất định và nhằm đạt được mục đích mà nhà nước đặt ra\nD. Là quy tắc xử sự chung do nhà nước đặt ra",
        "definition": "B"
    },
    {
        "term": "Câu 26: Cơ cấu của quy phạm pháp luật gồm:\nA. Phần giả định, phần quy định, phần chế tài\nB. Phần quy định, phần chế tài\nC. Phần chế tài, phần giả định\nD. Phần giả định, phần quy định",
        "definition": "A"
    },
    {
        "term": "Câu 27: Phần giả định của quy phạm pháp luật thực chất là trả lời cho câu hỏi:\nA. Ai, khi nào, trong những điều kiện, hoàn cảnh nào\nB. Được làm gì, không được làm gì, phải làm gì\nC. Chủ thể phải chịu hậu quả gì nếu không thực hiện đúng quy định của pháp luật\nD. Ai trong hoàn cảnh nào, được làm gì và không được làm gì",
        "definition": "A"
    },
    {
        "term": "Câu 28: Phần quy định của quy phạm pháp luật thực chất là trả lời cho câu hỏi:\nA. Ai, trong hoàn cảnh, điều kiện nào\nB. Được làm gì, không được làm gì, phải làm gì và làm như thế nào\nC. Chủ thể phải chịu hậu quả gì nếu không thực hiện đúng quy định của pháp luật\nD. Ai trong hoàn cảnh nào, được làm già và không được làm gì",
        "definition": "B"
    },
    {
        "term": "Câu 29: Chủ thể của quan hệ pháp luật là cá nhân phải đáp ứng những điều kiện về:\nA. Năng lực pháp luật\nB. Năng lực về tài sản\nC. Năng lực về chuyên môn\nD. Năng lực pháp luật và năng lực hành vi",
        "definition": "D"
    },
    {
        "term": "Câu 30: Năng lực pháp luật là:\nA. Khả năng của chủ thể được hưởng quyền và làm nghĩa vụ trong một quan hệ pháp luật nhất định\nB. Khả năng tài sản của một chủ thể để tham gia một quan hệ pháp luật\nC. Khả năng chuyên môn để tham gia một quan hệ pháp luật\nD. Khả năng sức khỏe tốt để tham gia một quan hệ pháp luật",
        "definition": "A"
    },
    {
        "term": "Câu 31: Chủ thể của quan hệ pháp luật bao gồm:\nA. Chỉ là cá nhân\nB. Chỉ là pháp nhân\nC. Cá nhân hoặc pháp nhân\nD. Tất cả đáp án trên đều sai",
        "definition": "C"
    },
    {
        "term": "Câu 32: Những dấu hiệu cơ bản của vi phạm pháp luật:\nA. Là hành vi của con người và hành vi đó phải trái trái quy định của pháp luật\nB. Là hành vi có chứa đựng lỗi của chủ thể\nC. Hành vi do chủ thể có năng lục trách nhiệm pháp lý thực hiện\nD. Tất cả các đáp án trên",
        "definition": "D"
    },
    {
        "term": "Câu 33: Các yếu tố cấu thành vi phạm pháp luật:\nA. Mặt khách thể của vi phạm pháp luật\nB. Mặt khách quan của vi phạm pháp luật\nC. Chủ thể của vi phạm pháp luật\nD. Bốn yếu tố, bao gồm: Mặt khách thể, mặt khách quan, chủ thể và mặt chủ quan của vi phạm pháp luật",
        "definition": "D"
    },
    {
        "term": "Câu 34: Các loại vi phạm pháp luật:\nA. Vi phạm pháp luật hình sự\nB. Vi phạm pháp luật hành chính; pháp luật dân sự\nC. Vi phạm pháp luật kỷ luật\nD. Tất cả các đáp án trên",
        "definition": "D"
    },
    {
        "term": "Câu 35: Mặt khách quan của vi phạm pháp luật là những biểu hiện bên ngoài của vi phạm pháp luật, bao gồm:\nA. Hành vi vi phạm; hậu quả của hành vi vi phạm; mối quan hệ nhân quả giữa hành vi và hậu quả\nB. Hành vi vi phạm và hậu quả\nC. Mối quan hệ nhân quả giữa hành vi vi phạm và hậu quả\nD. Giữa hành vi vi phạm và hậu quả không có mối quan hệ nhân quả với nhau",
        "definition": "A"
    },
    {
        "term": "Câu 36: Chủ thể của vi phạm pháp luật, bao gồm:\nA. Cá nhân\nB. Cá nhân hoặc tổ chức có năng lực trách nhiệm pháp lý\nC. Tổ chức có năng lực trách nhiệm pháp lý\nD. Tất cả đáp án trên",
        "definition": "B"
    },
    {
        "term": "Câu 37: Mặt chủ quan của vi phạm pháp luật là diễn biến bên trong của người thực hiện hành vi vi phạm pháp luật, bao gồm:\nA. Lỗi; động cơ\nB. Lỗi; động cơ; mục đích\nC. Động cơ; mục đích\nD. Lỗi; mục đích",
        "definition": "B"
    },
    {
        "term": "Câu 38: Sự kiện pháp lý là gì?\nA. Là các quy phạm pháp luật\nB. Là căn cứ làm xuất hiện, thay đổi, chấm dứt quan hệ pháp luật\nC. Là những sự kiện xảy ra trong tư tưởng con người\nD. Là những sự kiện được con người suy đoán",
        "definition": "B"
    },
    {
        "term": "Câu 39: Nguồn trực tiếp của Luật dân sự là:\nA. Luật Xử lí vi phạm hành chính\nB. Bộ luật Dân sự\nC. Bộ luật Hình sự\nD. Luật Hôn nhân và Gia đình",
        "definition": "B"
    },
    {
        "term": "Câu 40: Người mất năng lực hành vi dân sự được hiểu là:\nA. Người do bị bệnh tâm thần hoặc mắc bệnh khác mà không thể nhận thức, làm chủ được hành vi.\nB. Có quyết định của tòa án tuyên bố người này là người mất năng lực hành vi dân sự trên cơ sở kết luận giám định pháp y tâm thần.\nC. Người bị cụt chân cụt tay không có khả năng đi lại\nD. Người dưới 6 tuổi",
        "definition": "B"
    },
    {
        "term": "Câu 41: Đối tượng điều chỉnh của pháp luật dân sự là:\nA. Quan hệ tài sản và quan hệ sở hữu\nB. Quan hệ tài sản và quan hệ nhân thân\nC. Quan hệ nhân thân và quyền sử dụng tài sản\nD. Quan hệ tài sản và quyền định đoạt tài sản",
        "definition": "B"
    },
    {
        "term": "Câu 42: Quan hệ tài sản là:\nA. Là quan hệ giữa các chủ thể thông qua tài sản hay mối quan hệ nhất định\nB. Là quan hệ giữa các chủ thể thông qua vật chất hay lợi ích cá nhân nhất định\nC. Là quan hệ giữa các chủ thể thông qua tài sản hay lợi ích vật chất nhất định\nD. Là quan hệ giữa các chủ thể với nhau.",
        "definition": "C"
    },
    {
        "term": "Câu 43: Các hình thức sở hữu bao gồm:\nA. Sở hữu toàn dân, sở hữu riêng và sở hữu chung\nB. Sở hữu riêng và sở hữu chung\nC. Sở hữu toàn dân và sở hữu chung\nD. Sở hữu riêng, sở hữu chung theo phần và sở hữu chung hợp nhất",
        "definition": "A"
    },
    {
        "term": "Câu 44: Tài sản được hiểu là:\nA. Tiền\nB. Vật\nC. Tiền, vật, giấy tờ có giá và các quyền tài sản\nD. Giấy tờ có giá và các quyền tài sản",
        "definition": "C"
    },
    {
        "term": "Câu 45: Bất động sản là tài sản bao gồm:\nA. Tài sản khác gắn liền với đất đai, nhà, công trình xây dựng; tài sản khác theo quy định pháp luật\nB. Đất đai, nhà công trình xây dựng gắn liền với đất đai\nC. Đất đai, nhà công trình xây dựng gắn liền với đất đai; tài sản khác gắn liền với đất đai...; tài sản khác theo quy định pháp luật\nD. Tài sản khác gắn liền với đất đai, nhà, công trình xây dựng; tài sản khác theo quy định pháp luật.",
        "definition": "C"
    },
    {
        "term": "Câu 46: Quyền sở hữu bao gồm:\nA. Quyền chiếm hữu, quyền sử dụng\nB. Quyền sử dụng, quyền định đoạt\nC. Quyền định đoạt, quyền chiếm hữu\nD. Quyền chiếm hữu, quyền sử dụng, quyền định đoạt",
        "definition": "D"
    },
    {
        "term": "Câu 47: Trách nhiệm bồi thường thiệt hại ngoài hợp đồng gồm có các điều kiện:\nA. Có thiệt hại, hành vi gây thiệt hại trái pháp luật\nB. Có thiệt hại; hành vi gây thiệt hại trái pháp luật; có mối quan hệ nhân quả giữa hành vi và thiệt hại, chủ thể có lỗi\nC. Có mối quan hệ nhân quả giữa hành vi và thiệt hại, chủ thể có lỗi\nD. Chỉ thiệt hại về vật chất mới được bồi thường",
        "definition": "B"
    },
    {
        "term": "Câu 48: Di sản được hiểu là:\nA. Khối tài sản riêng của người chết\nB. Khối tài sản chung của người chết với người khác\nC. Khối tài sản riêng và tài sản chung với người khác của người chết\nD. Khối tài sản được thừa kế",
        "definition": "C"
    },
    {
        "term": "Câu 49: Thời điểm mở thừa kế là:\nA. Thời điểm người có tài sản chết\nB. Thời điểm người được hưởng thừa kế muốn mở thừa kế\nC. Do thỏa thuận của người để lại di sản thừa kế và người thừa kế\nD. Do bên thứ 3 yêu cầu mở thừa kế",
        "definition": "A"
    },
    {
        "term": "Câu 50: Di chúc là gì?\nA. Là lời nói cuối cùng của một người trước khi chết\nB. Là sự thể hiện ý chí của cá nhân nhằm chuyển tài sản của mình cho người khác sau khi chết.\nC. Là hành vi cuối cùng của một người trước khi chết\nD. Là sự thể hiện ý chí của cá nhân, tổ chức nhằm chuyển tài sản của mình cho người khác sau khi chết hoặc giải thể.",
        "definition": "B"
    },
    {
        "term": "Câu 51: Người thừa kế không phụ thuộc vào nội dung của di chúc gồm:\nA. Con chưa thành niên, cha, mẹ, vợ, chồng\nB. Cha, mẹ, vợ, chồng\nC. Con đã thành niên, cha, mẹ, vợ, chồng\nD. Con chưa thành niên, Con đã thành niên mà không có khả năng lao động, cha, mẹ, vợ, chồng.",
        "definition": "D"
    },
    {
        "term": "Câu 52: Có mấy hình thức thừa kế?\nA. 2\nB. 3\nC. 4\nD. 5",
        "definition": "A"
    },
    {
        "term": "Câu 53: Hình thức của di chúc:\nA. Trong mọi trường hợp di chúc phải được lập bằng văn bản\nB. Di chúc bắt buộc phải lập bằng miệng\nC. Di chúc phải được lập bằng văn bản, trong một số trường hợp có thể lập di chúc bằng miệng\nD. Di chúc bắt buộc phải viết tay và có chữ ký của người để lại di chúc",
        "definition": "C"
    },
    {
        "term": "Câu 54: Thừa kế theo pháp luật được áp dụng trong trường hợp nào?\nA. Không có di chúc, di chúc không hợp pháp, người thừa kế chết trước hoặc chết cùng người để lại di chúc, người được hưởng di sản từ chối nhận\nB. Di chúc được lập bằng văn bản\nC. Di chúc được lập bằng miệng\nD. Di chúc viết tay",
        "definition": "A"
    },
    {
        "term": "Câu 55: Hàng thừa kế được pháp luật quy định thành mấy hàng?\nA. 2\nB. 3\nC. 4\nD. 5",
        "definition": "B"
    },
    {
        "term": "Câu 56: Cơ quan tiến hành tố tụng dân sự gồm:\nA. Viện kiểm sát, cơ quan thi hành án\nB. Tòa án, Cơ quan thi hành án\nC. Cơ quan điều tra, tòa án\nD. Tòa án, viện kiểm sát",
        "definition": "D"
    },
    {
        "term": "Câu 57: Đương sự trong vụ án dân sự gồm:\nA. Nguyên đơn, bị đơn\nB. Nguyên đơn, bị đơn, người có quyền lợi và nghĩa vụ liên quan\nC. Người có quyền lợi và nghĩa vụ liên quan, người phiên dịch\nD. Người làm chứng, người phiên dịch",
        "definition": "B"
    },
    {
        "term": "Câu 58: Hàng thừa kế thứ nhất bao gồm:\nA. Vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ của người chết\nB. Vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết\nC. Vợ, chồng, ông bà nội ngoại, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết\nD. Vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi, anh ruột, chị ruột, em ruột của người chết",
        "definition": "B"
    },
    {
        "term": "Câu 59: Hòa giải là thủ tục bắt buộc ở giai đoạn nào trong quá trình tố tụng dân sự:\nA. Chuẩn bị xét xử sơ thẩm\nB. Xét xử sơ thẩm\nC. Xét xử phúc thẩm\nD. Thi hành bản án và quyết định của tòa án",
        "definition": "A"
    },
    {
        "term": "Câu 60: Hội đồng xét xử phiền tòa sơ thẩm vụ án dân sự thông thường bao gồm:\nA. Ba thẩm phán\nB. Một thẩm phán và hai hội thẩm nhân dân\nC. Ba hội thẩm nhân dân\nD. Hai thẩm phán và hai hội thẩm nhân dân",
        "definition": "B"
    },
    {
        "term": "Câu 61: Tố tụng dân sự được chia làm mấy cấp xét xử?\nA. 2\nB. 4\nC. 5\nD. 6",
        "definition": "A"
    },
    {
        "term": "Câu 62. Xét xử phúc thẩm là:\nA. Xét xử phúc thẩm là việc Tòa án cấp sơ thẩm trực tiếp xét xử lại vụ án...\nB. Xét xử phúc thẩm là việc Tòa án cấp phúc thẩm trực tiếp xét xử lại vụ án mà bản án, quyết định của Tòa án cấp sơ thẩm chưa có hiệu lực pháp luật bị kháng cáo, kháng nghị.\nC. Xét xử phúc thẩm là việc Tòa án cấp phúc thẩm trực tiếp xét xử lại vụ án mà bản án, quyết định của Tòa án cấp sơ thẩm đã có hiệu lực pháp luật bị kháng cáo, kháng nghị\nD. Xét xử phúc thẩm là việc Tòa án cấp sơ thẩm trực tiếp xét xử lại vụ án...",
        "definition": "B"
    },
    {
        "term": "Câu 63. Các nguyên tắc cơ bản của Luật Hình sự Việt Nam gồm:\nA. Nguyên tắc pháp chế; Nguyên tắc mọi cá nhân, pháp nhân thương mại đều bình đẳng; Nguyên tắc trách nhiệm cá nhân, pháp nhân; Nguyên tắc trách nhiệm trên cơ sở lỗi; Nguyên tắc nhân đạo.\nB. Nguyên tắc pháp chế; Nguyên tắc mọi cá nhân...; Nguyên tắc trách nhiệm cá nhân...; Nguyên tắc nhân đạo.\nC. Nguyên tắc pháp chế; Nguyên tắc nhân đạo.\nD. Đáp án khác",
        "definition": "A"
    },
    {
        "term": "Câu 64: Phương pháp điều chỉnh luật hình sự:\nA. Phương pháp tự thỏa thuận giữa nhà nước với người phạm tôi\nB. Phương pháp mệnh lệnh và phục tùng\nC. Phương pháp hành chính\nD. Phương pháp thuyết phục",
        "definition": "B"
    },
    {
        "term": "Câu 65: Đặc điểm của Tội phạm gồm:\nA. Là hành vi thực hiện một cách có lỗi; nguy hiểm cho xã hội...\nB. Là hành vi nguy hiểm cho xã hội; trái pháp luật hình sự; có lỗi; do người có năng lực TNHS hoặc pháp nhân thương mại thực hiện.\nC. Là hành vi nguy hiểm cho xã hội; trái pháp luật; có lỗi...\nD. Là hành vi nguy hiểm cho xã hội...",
        "definition": "B"
    },
    {
        "term": "Câu 66: Đồng phạm là:\nA. Trường hợp có ba người trở lên cố ý cùng thực hiện một tội phạm\nB. Trường hợp có bốn người trở lên cố ý cùng thực hiện một tội phạm\nC. Trường hợp có nhiều người trở lên cố ý cùng thực hiện một tội phạm\nD. Trường hợp có hai người trở lên cố ý cùng thực hiện một tội phạm",
        "definition": "D"
    },
    {
        "term": "Câu 67: Các yếu tố cấu thành tội phạm gồm:\nA. Khách thể của tội phạm, mặt khách quan của tội phạm, chủ thể của tội phạm, mặt chủ quan của tội phạm.\nB. Mặt khách quan của tội phạm, mặt chủ quan của tội phạm.\nC. Khách thể của tội phạm, mặt chủ quan của tội phạm.\nD. Khách thể của tội phạm, mặt khách quan của tội phạm, chủ thể của tội phạm.",
        "definition": "A"
    },
    {
        "term": "Câu 68. Lỗi của người phạm tội gồm:\nA. Lỗi cố ý trực tiếp, lỗi cố ý gián tiếp, lỗi vô ý vì quá tự tin, lỗi vô ý do cẩu thả.\nB. Lỗi cố ý trực tiếp, lỗi vô ý do cẩu thả.\nC. Lỗi cố ý gián tiếp, lỗi vô ý vì quá tự tin, lỗi vô ý do cẩu thả.\nD. Lỗi cố ý trực tiếp, lỗi cố ý gián tiếp, lỗi vô ý vì quá tự tin.",
        "definition": "A"
    },
    {
        "term": "Câu 69. Đâu là loại tội phạm nghiêm trọng?\nA. ...phạt tù đến 03 năm\nB. là tội phạm có tính chất và mức độ nguy hiểm cho xã hội lớn mà mức cao nhất của khung hình phạt... là từ trên 03 năm tù đến 07 năm tù\nC. ...từ trên 07 năm tù đến 15 năm tù\nD. ...từ trên 15 năm tù đến 20 năm tù, tù chung thân hoặc tử hình",
        "definition": "B"
    },
    {
        "term": "Câu 70: Người đồng phạm bao gồm?\nA. người tổ chức, người thực hành, người xúi giục, người giúp sức\nB. người tổ chức, người thực hành, người xúi giục\nC. người tính kế, người thực hành, người xúi giục, người giúp sức\nD. người tính kế. người tiến hành, người xúi giục, người giúp sức",
        "definition": "A"
    },
    {
        "term": "Câu 71: Trong Bộ luật Tố tụng hình sự khi nào thì gọi là bị cáo?\nA. Khi có quyết định khởi tố vụ án\nB. Khi có quyết định khởi tố bị can\nC. Khi có quyết định đưa vụ án ra xét xử\nD. Khi có bản án, quyết định của Tòa án",
        "definition": "C"
    },
    {
        "term": "Câu 72: Trong Bộ luật Tố tụng hình sự, bị can là:\nA. Người hoặc pháp nhân đã bị tòa án đưa ra xét xử\nB. Người hoặc pháp nhân bị khởi tố về hình sự\nC. Cá nhân hoặc cơ quan tổ chức trực tiếp bị thiệt hại...\nD. Cá nhân, cơ quan, tổ chức mà pháp luật quy định phải chịu trách nhiệm bồi thường thiệt hại",
        "definition": "B"
    },
    {
        "term": "Câu 73: Quá trình giải quyết vụ án hình sự gồm có các giai đoạn nào?\nA. Khởi tố vụ án hình sự, điều tra, truy tố, xét xử và thi hành án hình sự.\nB. Điều tra, truy tố, xét xử.\nC. Khởi tố vụ án hình sự, truy tố, xét xử\nD. Khởi tố vụ án hình sự, điều tra, truy tố, xét xử",
        "definition": "A"
    },
    {
        "term": "Câu 74: Người phạm tội có thể được miễn truy cứu trách nhiệm hình sự trong trường hợp nào sau đây:\nA. Thành khẩn khai báo\nB. Tự thú\nC. Có hoàn cảnh khó khăn\nD. Khi tiến hành điều tra, truy tố, xét xử người phạm tội mắc bệnh hiểm nghèo dẫn đến không còn khả năng gây nguy hiểm cho xã hội",
        "definition": "D"
    },
    {
        "term": "Câu 75: Cơ quan tiến hành tố tụng hình sự gồm:\nA. Cơ quan điều tra, viện kiểm sát, tòa án\nB. Cơ quan điều tra, viện kiểm sát\nC. Viện kiểm sát, tòa án\nD. Cơ quan điều tra, tòa án",
        "definition": "A"
    },
    {
        "term": "Câu 76. Xét xử sơ thẩm vụ án hình sự được hiểu là gì?\nA. Là xét xử lần đầu\nB. Là xét xử toàn bộ nội dung vụ án\nC. Là xét xử lần đầu và toàn bộ nội dung vụ án\nD. Là giai đoạn sau khi viện kiểm sát quyết định truy tố bị can ra trước tòa án.",
        "definition": "C"
    },
    {
        "term": "Câu 77: Trong tố tụng hình sự nghĩa vụ chứng minh thuộc về\nA. Người bị tạm giữ\nB. Bị can, bị cáo\nC. Cơ quan tiến hành tố tụng, người tiến hành tố tụng và những người khác theo quy định của pháp luật\nD. Bị hại",
        "definition": "C"
    },
    {
        "term": "Câu 78: xét xử phúc thẩm là gì?\nA. Là việc tòa án cấp trên trực tiếp xét xử lại vụ án hoặc xét lại quyết định sơ thẩm mà bản án, quyết định sơ thẩm đối với vụ án đó chưa có hiệu lực pháp luật bị kháng cáo hoặc kháng nghị.\nB. Là việc tòa án cấp trên trực tiếp xét xử lại vụ án hoặc xét lại quyết định sơ thẩm... chưa có hiệu lực pháp luật.\nC. Là việc tòa án cấp trên trực tiếp xét xử lại vụ án hoặc xét lại quyết định sơ thẩm... bị kháng cáo.\nD. Là việc tòa án cấp trên trực tiếp xét xử lại vụ án hoặc xét lại quyết định sơ thẩm... bị kháng nghị.",
        "definition": "A"
    },
    {
        "term": "Câu 79: Kết thúc điều tra, Cơ quan điều tra ban hành loại văn bản nào sau đây:\nA. Quyết định thi hành án.\nB. Cáo trạng\nC. Bản án\nD. Kết luận điều tra và quyết định đề nghị truy tố hoặc đình chỉ điều tra",
        "definition": "D"
    },
    {
        "term": "Câu 80: Thi hành bản án là gì?\nA. Là một giai đoạn của tố tụng hình sự nhằm thực hiện bản án và quyết định của tòa án đã có hiệu lực pháp luật.\nB. Là sau khi tóa án xét xử xong.\nC. Là sau khi người phạm tội bị bắt.\nD. Là sau khi người phạm tội rời khỏi phòng xử án.",
        "definition": "A"
    },
    {
        "term": "Câu 81: Khám nghiệm tử thi do ai thực hiện?\nA. Công an viên\nB. Kiểm sát viên\nC. Nhân viên y tế\nD. Giám định viên pháp y",
        "definition": "D"
    },
    {
        "term": "Câu 82: Người không có quyền kháng cáo:\nA. Bị hại\nB. Người phiên dịch\nC. Bị cáo\nD. Người có quyền lợi và nghã vụ liên quan đến vụ án",
        "definition": "B"
    },
    {
        "term": "Câu 83: Phạm vi xét xử của Tòa án cấp phúc thẩm:\nA. Xét xử lại toàn bộ nội dung vụ án\nB. Chỉ xét xử những phần kháng cáo, kháng nghị, trong trường hợp cần thiết có thể xem xét những phần không bị kháng cáo, kháng nghị\nC. Xét xử cả những phần Tòa án cấp sơ thẩm chưa xét xử\nD. Xét xử theo tội danh trong bản cáo trạng của Viện kiểm sát",
        "definition": "B"
    },
    {
        "term": "Câu 84: Giám đốc thẩm là:\nA. Xét lại bản án, quyết định của Tòa án đã có hiệu lực pháp luật nhưng bị kháng nghị vì phát hiện vì có vi phạm nghiêm trong trong việc giải quyết vụ án\nB. Xét lại bản án... vì có tình tiết mới...\nC. Xét lại bản án của Tòa án cấp sơ thẩm nhưng bị kháng cáo\nD. Xét lại bản án của Tòa án cấp sơ thẩm nhưng bị kháng nghị",
        "definition": "A"
    },
    {
        "term": "Câu 85: Tái thẩm là:\nA. Xét lại bản án... đã có hiệu lực pháp luật nhưng bị kháng nghị vì phát hiện vì có vi phạm nghiêm trọng...\nB. Xét lại bản án, quyết định của Tòa án đã có hiệu lực pháp luật nhưng bị kháng nghị vì có tình tiết mới được phát hiện có thể làm thay đổi nội dung của vụ án\nC. Xét lại bản án của Tòa án cấp sơ thẩm nhưng bị kháng cáo\nD. Xét lại bản án của Tòa án cấp sơ thẩm nhưng bị kháng nghị",
        "definition": "B"
    },
    {
        "term": "Câu 86: Luật Hành chính là gì?\nA. Quản lý nhà nước là mọi hoạt động của nhà nước do các chủ thể có quyền nhân danh nhà nước tiến hành trên các lĩnh vực lập pháp, hành pháp và tư pháp...\nB. Quản lý của cá nhân với cá nhân trong lĩnh vực dân sự, kinh doanh thương mại.\nC. Quản lý giữa pháp nhân với nhau trong lĩnh vực kinh doanh nhằm thực hiện xúc tiến thương mại.\nD. Quản lý giữa pháp nhân với pháp nhân trong lĩnh vực hoạt động sản xuất kinh doanh.",
        "definition": "A"
    },
    {
        "term": "Câu 87: Khoa học Luật Hành chính chia các quan hệ pháp luật hành chính thành:\nA. Quan hệ pháp luật hành hình thành giữa các chủ thể có quan hệ lệ thuộc về mặt tổ chức.\nB. Quan hệ pháp luật hành chínhhình thành giữa các chủ thể của Luật Hành chính mà giữa họ không có sự lệ thuộc mặt tổ chức...\nC. Cả đáp án A và đáp án B.\nD. Quan hệ pháp luật hành chính giữa các chủ thể là cá nhân với nhau không bị ràng buộc bởi nhà nước.",
        "definition": "C"
    },
    {
        "term": "Câu 88: Chọn đáp an chính xác nhất: Cơ quan hành chính nhà nước gồm:\nA. Chính phủ; bộ và các cơ quan ngang bộ, cơ quan thuộc chính phủ; ủy ban nhân dân các cấp.\nB. Bộ và các cơ quan ngang bộ, cơ quan thuộc chính phủ.\nC. Ủy ban nhân dân các cấp, các cơ quan chuyên môn thuộc UBND.\nD. Chính phủ và cơ quan thuộc chính phủ.",
        "definition": "A"
    },
    {
        "term": "Câu 89: Phạm vi thẩm quyền của các cơ quan hành chính có thể phân chia thành:\nA. Các cơ quan hành chính nhà nước Trung ương\nB. Các cơ quan hành chính nhà nước địa phương\nC. Cơ quan lập pháp Trung ương\nD. Cơ quan hành chính nhà nước Trung ương và Các cơ quan hành chính nhà nước địa phương.",
        "definition": "D"
    },
    {
        "term": "Câu 90: Cán bộ là:\nA. Công dân Việt Nam, được bầu cử, phê chuẩn, bổ nhiệm giữ chức vụ, chức danh theo nhiệm kì trong cơ quan của Đảng Cộng Sản Việt Nam, nhà nước...\nB. Công dân Việt Nam, được tuyển dụng, bổ nhiệm vào ngạch, chức vụ, chức danh trong cơ quan của Đảng, Nhà nước...\nC. Công dân Việt Nam được tuyển dụng theo vị trí việc làm...\nD. Công dân Việt Nam từ đủ 15 tuổi trở lên, có khả năng lao động...",
        "definition": "A"
    },
    {
        "term": "Câu 91: Công chức là:\nA. Công dân Việt Nam, được bầu cử, phê chuẩn, bổ nhiệm giữ chức vụ...\nB. Công dân Việt Nam, được tuyển dụng, bổ nhiệm vào ngạch, chức vụ, chức danh trong cơ quan của Đảng, Nhà nước, tổ chức chính trị - xã hội trong biên chế và hưởng lương từ ngân sách nhà nước\nC. Công dân Việt Nam được tuyển dụng theo vị trí việc làm...\nD. Công dân Việt Nam từ đủ 15 tuổi trở lên, có khả năng lao động...",
        "definition": "B"
    },
    {
        "term": "Câu 92: Viên chức là:\nA. Công dân Việt Nam, được bầu cử, phê chuẩn, bổ nhiệm giữ chức vụ...\nB. Công dân Việt Nam, được tuyển dụng, bổ nhiệm vào ngạch, chức vụ...\nC. Công dân Việt Nam được tuyển dụng theo vị trí việc làm, làm việc tại đơn vị sự nghiệp công lập theo chế độ hợp đồng lao động...\nD. Công dân Việt Nam từ đủ 15 tuổi trở lên, có khả năng lao động...",
        "definition": "C"
    },
    {
        "term": "Câu 93: Cán bộ xã, phường, thị trấn là:\nA. Là công dân Việt Nam, được bầu cử giữ chức vụ theo nhiệm kỳ trong Thường trực Hội đồng nhân dân, Ủy ban nhân dân, Bí thư, Phó Bí thư Đảng ủy...\nB. Là công dân Việt Nam, tự ứng cử vào Hội đồng nhân dân, Ủy ban nhân dân...\nC. Là công dân Việt Nam, được đề cử giữ chức vụ theo nhiệm kỳ...\nD. Là công dân, không phân biệt người quốc tịch hay không có quốc tịch...",
        "definition": "A"
    },
    {
        "term": "Câu 94: Theo quy định của Luật Cán bộ, Công chức cấp xã có các chức danh nào?\nA. Đảng viên Đảng Cộng Sản Việt Nam, Đoàn viên Đoàn thanh niên...\nB. Hội viên Hội nông dân Việt Nam.\nC. Hội viên Hội Phụ nữ Việt Nam.\nD. Trưởng Công an; Chỉ huy trưởng Quân sự; Văn phòng - thống kê; Địa chính...; Tài chính - kế toán; Tư pháp - hộ tịch; Văn hóa xã hội.",
        "definition": "D"
    },
    {
        "term": "Câu 95: Các loại thủ tục hành chính:\nA. Thủ tục hành chính nội bộ; Thủ tục hành chính liên hệ.\nB. Thủ tục hành chính nội bộ; Thủ tục hành chính liên hệ; Thủ tục văn thư.\nC. Thủ tục hành chính văn thư; Thủ tục hành chính nội bộ.\nD. Thủ tục hành chính liên hệ; Thủ tục văn thư.",
        "definition": "A"
    },
    {
        "term": "Câu 96: Đối tượng áp dụng của Luật Thực hành chống lãng phí sau đây:\nA. Cá nhân hoạt động buôn bán kinh doanh tự do.\nB. Tổ chức phi chính phủ, Doanh nghiệp ngoài quốc doanh.\nC. Cơ quan, tổ chức, cá nhân quản lý, sử dụng ngân sách nhà nước, vốn nhà nước, tài sản nhà nước, lao động, thời gian lao động trong khu vực nhà nước...\nD. Doanh nghiệp nước ngoài hoạt động sản xuất kinh doanh trên lãnh thổ Việt Nam.",
        "definition": "C"
    },
    {
        "term": "Câu 97: Đối tượng của khiếu nại\nA. Quyết định hành chính\nB. Hành vi hành chính\nC. Quyết định kỷ luật\nD. Quyết định hành chính; Hành Vi Hành Chính; Quyết định kỷ luật",
        "definition": "D"
    },
    {
        "term": "Câu 98: Các hình thức xử phạt áp dụng đối với người chưa thành niên vi phạm hành chính gồm có:\nA. Phạt tiền; Tịch thu tang vật, phương tiện vi phạm hành chính.\nB. Cảnh cáo; Phạt tiền; phương tiện vi phạm hành chính.\nC. Cảnh cáo; Phạt tiền; Tịch thu tang vật, phương tiện vi phạm hành chính.\nD. Cảnh cáo; Phạt tiền; Tịch thu tang vật, phương tiện vi phạm hành chính Truy cứu trách nhiệm hình sự.",
        "definition": "C"
    },
    {
        "term": "Câu 99: Đối tượng của các khiếu kiện hành chính là\nA. Là quyết định hành chính, hành vi hành chính và quyết định kỷ luật buộc thôi việc đối với công chức.\nB. Là quyết định hành chính, hành vi hành chính, cưỡng chế hành chính.\nC. Là vi hành chính và quyết định kỷ luật buộc thôi việc đối với công chức.\nD. Là quyết định hành chính, hành vi hành chính và quyết định kỷ luật buộc thôi việc đối với công chức, Cưỡng chế Hành chính.",
        "definition": "A"
    },
    {
        "term": "Câu 100: Phạm vi điều chỉnh của Pháp luật Lao động\nA. Quan hệ xã Hội\nB. Quan hệ lao động và quan hệ xã hội liên quan trực tiếp đến quan hệ lao động\nC. Quan hệ lao động\nD. quan hệ lao động xã hội",
        "definition": "B"
    },
    {
        "term": "Câu 101: Chọn đáp án đúng nhất về chủ thể của hợp đồng lao động:\nA. Người lao động\nB. Người sử dụng lao động\nC. Người lao động và người sử dụng lao động\nD. Chỉ có thể là Tổ chức chính trị xã hội",
        "definition": "C"
    },
    {
        "term": "Câu 102: Độ tuổi của người lao động:\nA. Người từ đủ 14 tuổi trở lên...\nB. Người từ đủ 15 tuổi trở lên, có khả năng lao động, làm việc theo hợp đồng lao động, được trả lương và chịu sự quản lý của người sử dụng lao động\nC. Người từ đủ 16 tuổi trở lên...\nD. Người từ đủ 17 tuổi trở lên...",
        "definition": "B"
    },
    {
        "term": "Câu 103: Thời gian thử việc đối với người lao động kí hợp đồng là bao nhiêu ngày? (công việc cần CĐ trở lên - theo luật hiện hành thường là 60 ngày)\nA. Không quá 15 ngày\nB. Không quá 20 ngày\nC. Không quá 25 ngày\nD. Không quá ngày 60 ngày",
        "definition": "D"
    },
    {
        "term": "Câu 104: Hợp đồng không xác định thời hạn là:\nA. Là hợp đồng lao động mà khi giao kết hai bên chỉ xác định thời điểm bắt đầu mà không xác định thời điểm chấm dứt\nB. Là hợp đồng xác định thời điểm bắt đầu\nC. Là hợp đồng xác định thời gian kết thúc\nD. Là hợp đồng xác định thời gian bắt đầu và xác định thời gian kết thúc",
        "definition": "A"
    },
    {
        "term": "Câu 105: Chọn câu trả lời đúng nhất về Hợp đồng lao động:\nA. Về xử lý kỷ luật lao động\nB. Về đào tạo và chi phí đào tạo\nC. Hợp đồng lao động là sự thỏa thuận giữa người lao động và người sử dụng lao động về việc làm có trả công, tiền lương, điều kiện lao động, quyền và nghĩa vụ của mỗi bên trong quan hệ lao động.\nD. Về việc hoàn trả chi phí đào tạo",
        "definition": "C"
    },
    {
        "term": "Câu 106: Người sử dụng lao động có quyền yêu cầu thử việc với người lao động nhưng không được quá...lần đối với cùng một công việc:\nA. …1 lần\nB. ...2 lần\nC. ….3 lần\nD. ...4 lần",
        "definition": "A"
    },
    {
        "term": "Câu 107: Người lao động được đơn phương chấm dứt hợp đồng lao động trong trường hợp nào sau đây:\nA. Người lao động bị ốm đau, tai nạn đã điều trị liên tục 16 tháng\nB. Do thiên tai hỏa hoạn\nC. Không được trả lương đầy đủ\nD. Do bất khả kháng",
        "definition": "C"
    },
    {
        "term": "Câu 108: Khi đơn phương chấm dứt hợp đồng xác đinh thời hạn, người lao động phải báo trước cho người sử dụng lao động biết trước ít nhất:\nA. 20 ngày\nB. 30 ngày\nC. 40 ngày\nD. 45 ngày",
        "definition": "B"
    },
    {
        "term": "Câu 109: Lương của người lao động được hiểu là:\nA. Lương là khoản tiền người sử dụng lao động trả cho người lao động để thực hiện một công việc theo thỏa thuận.\nB. Tiền lương bao gồm mức lương theo công việc hoặc chức danh, phụ cấp lương và các khoản bổ sung khác.\nC. Mức lương của người lao động không được thấp hơn mức lương tối thiếu mà chính phủ quy định\nD. Tất cả đáp án A, B, C đều đúng.",
        "definition": "D"
    },
    {
        "term": "Câu 110: Các nội dung của chế độ tiền lương là:\nA. Mức lương tối thiểu; Hình thức trả lương; Thang bảng lương.\nB. Mức lương tối thiểu; Thang bảng lương; Chế độ cấp lương; Hình thức trả lương.\nC. Mức lương tối thiểu; Thang bảng lương; Chế độ cấp lương.\nD. Thang bảng lương; Hình thức trả lương; Chế độ cấp lương.",
        "definition": "A"
    },
    {
        "term": "Câu 111: Thời giờ làm việc bình thường:\nA. Không quá 06 giờ trong 01 ngày và 48 giờ trong 01 tuần\nB. Không quá 07 giờ trong 01 ngày và 48 giờ trong 01 tuần\nC. Không quá 08 giờ trong 01 ngày và 48 giờ trong 01 tuần\nD. Không quá 09 giờ trong 01 ngày và 48 giờ trong 01 tuần",
        "definition": "C"
    },
    {
        "term": "Câu 112: Giờ làm việc ban đêm được tính:\nA. Từ 24 giờ đến 6 giờ sáng ngày hôm sau\nB. Từ 23 giờ đến 6 giờ sáng ngày hôm sau\nC. Từ 22 giờ đến 6 giờ sáng ngày hôm sau\nD. Từ 21 giờ đến 6 giờ sáng ngày hôm sau",
        "definition": "C"
    },
    {
        "term": "Câu 113: Với công việc bình thường người lao động được nghỉ hàng năm là bao nhiêu ngày?\nA. 16 ngày\nB. 14 ngày\nC. 12 ngày\nD. 10 ngày",
        "definition": "C"
    },
    {
        "term": "Câu 114: Người lao động nghỉ việc riêng mà vẫn hưởng nguyên lương trong trường hợp nào sau đây:\nA. Anh chị em ruột kết hôn\nB. Kết hôn, con kết hôn, bố mẹ đẻ, bố mẹ chồng; vợ; chồng; con chết\nC. Bố, mẹ đẻ tái hôn\nD. Bố, mẹ chồng tái hôn",
        "definition": "B"
    },
    {
        "term": "Câu 115: Nội dung của kỷ luật Lao động là:\nA. Vấn đề chấp hành thời gian làm việc, thời gian nghỉ ngơi; Sự điều hành của người sử dụng lao động.\nB. Vấn đề chấp hành thời gian...; Sự điều hành...; Chấp hành công nghệ vệ sinh an toàn lao động; Tài sản doanh nghiệp, bí mật công nghệ, bí mật kinh doanh.\nC. Vấn đề chấp hành thời gian...; Chấp hành công nghệ...; Tài sản doanh nghiệp...\nD. Vấn đề Sự điều hành...; Chấp hành công nghệ...; Tài sản doanh nghiệp.",
        "definition": "B"
    },
    {
        "term": "Câu 116: Thỏa ước lao động tập thể là gì?\nA. Thỏa ước lao động tập thể là thỏa ước giữa cơ quan nhà nước với Người lao động.\nB. Thỏa ước lao động tập thể là thỏa ước giữa cơ quan nhà nước với người sử dụng lao động.\nC. Thỏa ước lao động tập thể là tỏa ước giữa Doanh nghiệp ký kết với doanh nghiệp khác.\nD. Là thỏa thuận được thông qua thương lượng tập thể và được các bên ký kết bằng văn bản.",
        "definition": "D"
    },
    {
        "term": "Câu 117: Thỏa ước lao động tập thể bao gồm:\nA. Thỏa ước lao động tập thể doanh nghiệp, thỏa ước lao động tập thể ngành và các thỏa ước lao động tập thể khác.\nB. Thỏa ước lao động tập thể doanh nghiệp, thỏa ước lao động tập thể ngành, thỏa ước lao động tập thể có nhiều doanh nghiệp và các thỏa ước lao động tập thể khác.\nC. Thỏa ước lao động tập thể doanh nghiệp, thỏa ước lao động tập thể ngành.\nD. Thỏa ước lao động tập thể doanh nghiệp, thỏa ước lao động tập thể ngành.",
        "definition": "A"
    },
    {
        "term": "Câu 118: Tranh chấp lao động là:\nA. Tranh chấp về quyền và nghĩa vụ, lợi ích phát sinh giữa các bên trong quá trình lao động.\nB. Tranh chấp về quyền và nghĩa vụ, lợi ích phát sinh giữa các bên trong quá trình xác lập, thực hiện hoặc chấm dứt quan hệ lao động; tranh chấp giữa các tổ chức đại diện người lao động với nhau.\nC. Tranh chấp về quyền và nghĩa vụ, giữa các tổ chức đại diện người lao động với nhau.\nD. Tranh chấp giữa các tổ chức đại diện người lao động với nhau.",
        "definition": "B"
    },
    {
        "term": "Câu 119: Thẩm quyền giải quyết tranh chấp lao động cá nhân:\nA. Hòa giải viên lao động\nB. Hội đồng trọng tài lao động\nC. Tòa án nhân dân.\nD. Tất cả phương án trên.",
        "definition": "D"
    },
    {
        "term": "Câu 120: Cơ quan, tổ chức, cá nhân có thẩm quyền giải quyết tranh chấp lao động tập thể về quyền bao gồm:\nA. Hòa giải viên lao động;\nB. Hội đồng trọng tài lao động;\nC. Tòa án nhân dân.\nD. Tất cả đáp án trên đều đúng",
        "definition": "D"
    }
]