(() => {
  const primary = ["Toán", "Tiếng Việt", "Tiếng Anh", "Tự nhiên và Xã hội", "Đạo đức", "Nghệ thuật", "Giáo dục thể chất"];
  const primaryUpper = ["Toán", "Tiếng Việt", "Tiếng Anh", "Khoa học", "Lịch sử và Địa lý", "Đạo đức", "Tin học và Công nghệ", "Nghệ thuật", "Giáo dục thể chất"];
  const middle = ["Toán", "Ngữ văn", "Tiếng Anh", "Khoa học tự nhiên", "Lịch sử và Địa lý", "Giáo dục công dân", "Tin học", "Công nghệ", "Nghệ thuật", "Giáo dục thể chất"];
  const high = ["Toán", "Ngữ văn", "Tiếng Anh", "Vật lý", "Hóa học", "Sinh học", "Lịch sử", "Địa lý", "Giáo dục kinh tế và pháp luật", "Tin học", "Công nghệ", "Giáo dục thể chất"];

  const commonUnits = {
    "Toán": [
      ["Số và phép tính", "Hiểu số, biểu diễn số và chọn phép tính phù hợp."],
      ["Đại số và mô hình hóa", "Dùng biểu thức, quy luật hoặc phương trình để mô tả bài toán."],
      ["Hình học và đo lường", "Nhận biết tính chất hình, đo đạc và giải quyết tình huống thực tế."]
    ],
    "Tiếng Việt": [
      ["Đọc hiểu", "Đọc văn bản phù hợp lứa tuổi, nắm ý chính và chi tiết quan trọng."],
      ["Tiếng Việt và giao tiếp", "Mở rộng vốn từ, hiểu cấu trúc câu và diễn đạt ý rõ ràng."],
      ["Viết và trình bày", "Lập ý, viết đúng mục đích, đọc lại và chỉnh sửa bài."]
    ],
    "Ngữ văn": [
      ["Đọc hiểu văn bản", "Phân tích nội dung, hình thức, nhân vật và thông điệp của văn bản."],
      ["Tiếng Việt và lập luận", "Vận dụng kiến thức tiếng Việt, đưa luận điểm và bằng chứng."],
      ["Viết và nói - nghe", "Tạo lập văn bản theo mục đích, trình bày và phản hồi có căn cứ."]
    ],
    "Tiếng Anh": [
      ["Từ vựng và ngữ âm", "Phát triển vốn từ theo chủ đề, nghe và phát âm dễ hiểu."],
      ["Ngữ pháp trong ngữ cảnh", "Dùng cấu trúc ngôn ngữ để hiểu và tạo câu có nghĩa."],
      ["Giao tiếp và đọc viết", "Luyện nghe, nói, đọc, viết qua tình huống phù hợp cấp lớp."]
    ],
    "Tự nhiên và Xã hội": [
      ["Em và cộng đồng", "Tìm hiểu gia đình, trường học, cộng đồng và cách ứng xử an toàn."],
      ["Tự nhiên quanh em", "Quan sát cây, con vật, thời tiết và môi trường sống."],
      ["Sức khỏe và an toàn", "Thực hành thói quen chăm sóc bản thân và bảo vệ môi trường."]
    ],
    "Khoa học": [
      ["Chất và năng lượng", "Quan sát đặc điểm của vật chất, âm thanh, ánh sáng và nhiệt."],
      ["Sinh vật và môi trường", "Tìm hiểu cơ thể, nhu cầu sống và quan hệ trong hệ sinh thái."],
      ["Con người và sức khỏe", "Vận dụng hiểu biết khoa học để chăm sóc sức khỏe, sống an toàn."]
    ],
    "Khoa học tự nhiên": [
      ["Chất và sự biến đổi", "Mô tả cấu tạo, tính chất và biến đổi của chất bằng chứng cứ."],
      ["Sự sống và môi trường", "Giải thích cấu trúc sống, cơ thể và quan hệ sinh thái."],
      ["Năng lượng và Trái Đất", "Khảo sát lực, năng lượng, thiên văn và môi trường tự nhiên."]
    ],
    "Lịch sử và Địa lý": [
      ["Dòng thời gian và sự kiện", "Đọc tư liệu, xác định mốc và giải thích nguyên nhân - kết quả."],
      ["Không gian địa lý", "Sử dụng bản đồ, lược đồ và dữ liệu để mô tả lãnh thổ."],
      ["Con người và di sản", "Tìm hiểu cộng đồng, văn hóa, kinh tế và trách nhiệm bảo tồn."]
    ],
    "Lịch sử": [
      ["Lịch sử Việt Nam", "Đọc tư liệu để nhận biết sự kiện, nhân vật và tiến trình lịch sử."],
      ["Lịch sử thế giới", "So sánh các nền văn minh và biến đổi lịch sử theo thời kỳ."],
      ["Sử học và di sản", "Đánh giá nguồn sử liệu, liên hệ lịch sử với việc bảo tồn di sản."]
    ],
    "Địa lý": [
      ["Địa lý tự nhiên", "Phân tích bản đồ, khí hậu, địa hình và các quá trình tự nhiên."],
      ["Dân cư và kinh tế", "Đọc số liệu về dân cư, đô thị hóa và hoạt động kinh tế."],
      ["Lãnh thổ và phát triển bền vững", "So sánh vùng, quốc gia và giải pháp sử dụng tài nguyên."]
    ],
    "Vật lý": [
      ["Đại lượng và chuyển động", "Đo đạc, mô hình hóa chuyển động và giải bài tập theo dữ kiện."],
      ["Lực và năng lượng", "Vận dụng quy luật vật lý để giải thích hiện tượng thực tiễn."],
      ["Điện, sóng và ứng dụng", "Phân tích mạch điện, sóng và ứng dụng công nghệ an toàn."]
    ],
    "Hóa học": [
      ["Cấu tạo và liên kết", "Dùng mô hình hạt, nguyên tử và liên kết để giải thích tính chất."],
      ["Phản ứng và tính toán", "Viết phương trình, bảo toàn đại lượng và giải bài tập hóa học."],
      ["Hóa học với đời sống", "Liên hệ hóa học với vật liệu, sức khỏe và môi trường."]
    ],
    "Sinh học": [
      ["Tế bào và cơ thể", "Mô tả cấu trúc, chức năng và quá trình sống của cơ thể."],
      ["Di truyền và tiến hóa", "Giải thích sự truyền đạt đặc điểm và đa dạng sinh học."],
      ["Sinh thái và ứng dụng", "Phân tích hệ sinh thái, bảo tồn và ứng dụng sinh học."]
    ],
    "Đạo đức": [
      ["Em với bản thân", "Nhận biết cảm xúc, rèn tự chủ và chăm sóc bản thân."],
      ["Em với mọi người", "Thực hành tôn trọng, trung thực, hợp tác và trách nhiệm."],
      ["Em với cộng đồng", "Ứng xử có trách nhiệm với cộng đồng và môi trường."]
    ],
    "Giáo dục công dân": [
      ["Quyền và trách nhiệm", "Nhận biết quyền, nghĩa vụ và trách nhiệm của công dân."],
      ["Pháp luật trong đời sống", "Vận dụng quy tắc pháp luật vào tình huống gần gũi."],
      ["Công dân và cộng đồng", "Rèn phẩm chất, kỹ năng hợp tác và tham gia xã hội."]
    ],
    "Giáo dục kinh tế và pháp luật": [
      ["Kinh tế cá nhân và thị trường", "Phân tích lựa chọn, cung cầu, sản xuất và tiêu dùng có trách nhiệm."],
      ["Pháp luật và công dân", "Vận dụng nguyên tắc pháp luật, quyền và nghĩa vụ trong tình huống."],
      ["Phát triển bền vững", "Đánh giá quyết định kinh tế, đạo đức và trách nhiệm xã hội."]
    ],
    "Tin học": [
      ["Thông tin và dữ liệu", "Tổ chức dữ liệu, đánh giá nguồn tin và thực hành an toàn số."],
      ["Thuật toán và lập trình", "Phân rã nhiệm vụ, mô tả thuật toán và viết chương trình."],
      ["Sáng tạo số", "Dùng công cụ số để tạo sản phẩm, cộng tác và giải quyết vấn đề."]
    ],
    "Tin học và Công nghệ": [
      ["Kỹ năng số", "Sử dụng thiết bị, học liệu số và Internet an toàn."],
      ["Tư duy thuật toán", "Sắp xếp bước giải quyết vấn đề và làm quen lập trình."],
      ["Thiết kế và kỹ thuật", "Tìm hiểu sản phẩm công nghệ, vật liệu và quy trình thiết kế."]
    ],
    "Công nghệ": [
      ["Thiết kế kỹ thuật", "Nhận biết nhu cầu, đề xuất ý tưởng và tạo giải pháp phù hợp."],
      ["Công nghệ trong đời sống", "Phân tích cách công nghệ hỗ trợ sản xuất và sinh hoạt."],
      ["Nghề nghiệp và đổi mới", "Khám phá lĩnh vực nghề nghiệp và tác động của đổi mới công nghệ."]
    ],
    "Nghệ thuật": [
      ["Quan sát và cảm thụ", "Nhận biết đường nét, màu sắc, nhịp điệu và biểu cảm."],
      ["Thực hành sáng tạo", "Tạo sản phẩm nghệ thuật bằng vật liệu hoặc hình thức phù hợp."],
      ["Chia sẻ và thưởng thức", "Trình bày ý tưởng, nhận xét tích cực và trân trọng tác phẩm."]
    ],
    "Giáo dục thể chất": [
      ["Vận động cơ bản", "Thực hành tư thế, phối hợp vận động và an toàn khi tập luyện."],
      ["Thể thao và chiến thuật", "Rèn kỹ thuật vận động, phối hợp nhóm và tinh thần fair-play."],
      ["Sức khỏe cá nhân", "Xây dựng thói quen luyện tập và theo dõi thể lực phù hợp."]
    ]
  };

  const mathByGrade = [
    ["Số đến 10 và phép cộng, trừ", "Số đến 100 và phép tính", "Hình phẳng và đo độ dài"],
    ["Số đến 1000", "Cộng, trừ, nhân, chia cơ bản", "Hình học, đo lường và thời gian"],
    ["Số đến 100 000", "Nhân chia, biểu thức và phân số ban đầu", "Chu vi, diện tích và yếu tố hình học"],
    ["Số tự nhiên lớn", "Phân số và bốn phép tính", "Góc, hai đường thẳng và đo lường"],
    ["Số thập phân và tỉ số", "Phân số, phần trăm và bài toán thực tế", "Diện tích, thể tích và thống kê"],
    ["Số tự nhiên, số nguyên và chia hết", "Phân số, số thập phân và tỉ số", "Hình học trực quan và dữ liệu"],
    ["Số hữu tỉ và số thực", "Tỉ lệ thức, đại lượng tỉ lệ và biểu thức đại số", "Góc, tam giác và xác suất đơn giản"],
    ["Đa thức và phân thức", "Phương trình, hàm số và đồ thị", "Tứ giác, định lý Pythagore và thống kê"],
    ["Căn thức và lũy thừa", "Phương trình, hệ phương trình và hàm số", "Đường tròn, hình không gian và xác suất"],
    ["Mệnh đề, tập hợp và hàm số", "Hàm số bậc hai, phương trình và lượng giác", "Vectơ, tọa độ, xác suất và thống kê"],
    ["Hàm số lượng giác và dãy số", "Giới hạn, đạo hàm và ứng dụng", "Quan hệ không gian, xác suất và thống kê"],
    ["Ứng dụng đạo hàm", "Nguyên hàm, tích phân và số phức", "Tọa độ không gian, xác suất và thống kê"]
  ];

  const vietnameseByGrade = [
    ["Âm, vần và tiếng", "Đọc câu và đoạn ngắn", "Viết chữ, từ và câu đơn giản"],
    ["Đọc truyện và thơ", "Từ loại, câu và dấu câu", "Viết đoạn kể, tả ngắn"],
    ["Đọc truyện, thơ và văn bản thông tin", "Từ ngữ, câu và biện pháp tu từ", "Viết kể chuyện và miêu tả"],
    ["Đọc hiểu văn bản theo chủ đề", "Cấu tạo câu và vốn từ", "Viết bài kể chuyện, miêu tả"],
    ["Đọc văn học và thông tin", "Liên kết câu và mở rộng vốn từ", "Viết bài văn và trình bày ý kiến"],
    ["Truyện, thơ và văn bản thông tin", "Từ loại, thành phần câu", "Kể lại và viết đoạn có luận điểm"],
    ["Truyện ngắn, thơ và văn bản nghị luận", "Từ Hán Việt và liên kết văn bản", "Viết bài biểu cảm, nghị luận"],
    ["Truyện, thơ và văn bản thông tin", "Câu, từ và sắc thái biểu đạt", "Thuyết minh và nghị luận"],
    ["Văn học trung đại và hiện đại", "Phong cách ngôn ngữ và câu phức", "Nghị luận xã hội, văn học"],
    ["Sử thi, thần thoại và văn bản nghị luận", "Ngôn ngữ, ngữ cảnh và lập luận", "Viết báo cáo, nghị luận"],
    ["Văn học Việt Nam và thế giới", "Phong cách, biện pháp và tiếng Việt", "Nghị luận, thuyết trình và nghiên cứu"],
    ["Văn học theo thể loại và thời kỳ", "Đọc phê bình, ngôn ngữ và lập luận", "Nghị luận, hồ sơ học tập và ôn tập"]
  ];

  const englishByGrade = [
    ["Chào hỏi và lớp học", "Gia đình và màu sắc", "Nghe, nói từ và câu ngắn"],
    ["Bạn bè và trường học", "Đồ vật, thời gian và hoạt động", "Câu hỏi và hội thoại ngắn"],
    ["Gia đình và sở thích", "Đồ ăn, hoạt động và địa điểm", "Đọc hiểu và viết câu đơn"],
    ["Cuộc sống hằng ngày", "Sức khỏe và cộng đồng", "Hội thoại, đoạn đọc ngắn"],
    ["Thế giới quanh em", "Nghề nghiệp và môi trường", "Viết đoạn và giao tiếp"],
    ["Trường học và bạn bè", "Sức khỏe và cộng đồng", "Hiện tại đơn, tiếp diễn và hội thoại"],
    ["Sở thích và lối sống", "Cộng đồng và môi trường", "Quá khứ, tương lai và viết đoạn"],
    ["Phong tục và đời sống", "Môi trường và truyền thông", "Câu điều kiện, câu bị động cơ bản"],
    ["Du lịch và thế giới", "Tiếng Anh toàn cầu", "Mệnh đề quan hệ và viết bài"],
    ["Gia đình và môi trường", "Văn hóa và phát triển bền vững", "Đọc, nghe và viết theo chủ đề"],
    ["Sức khỏe và thành tựu", "Giáo dục và tương lai", "Ngữ pháp nâng cao và thuyết trình"],
    ["Nghề nghiệp và lựa chọn", "Công nghệ và toàn cầu hóa", "Đọc học thuật, viết và ôn thi"]
  ];

  const subjectNames = Object.keys(commonUnits);
  const grades = {};
  for (let grade = 1; grade <= 12; grade++) {
    const subjects = grade <= 2 ? primary : grade <= 5 ? primaryUpper : grade <= 9 ? middle : high;
    const topics = {};
    for (const subject of subjects) {
      let units = commonUnits[subject];
      if (subject === "Toán") units = mathByGrade[grade - 1].map((title) => [title, "Nắm kiến thức trọng tâm, luyện bài từ cơ bản đến vận dụng."]);
      if (subject === "Tiếng Việt" || subject === "Ngữ văn") units = vietnameseByGrade[grade - 1].map((title) => [title, "Đọc, nhận biết đặc điểm và thực hành tạo lập nội dung phù hợp."]);
      if (subject === "Tiếng Anh") units = englishByGrade[grade - 1].map((title) => [title, "Luyện từ vựng, cấu trúc và kỹ năng giao tiếp theo chủ đề."]);
      topics[subject] = units.map(([title, goal]) => [title, goal, "Học theo lộ trình: khám phá kiến thức, xem ví dụ, thực hành và tự đánh giá."]);
    }
    grades[grade] = { subjects, topics };
  }
  window.EDUSPARK_CURRICULUM = { grades, subjectNames };
})();
