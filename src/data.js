export const profile = {
  name: 'Nguyễn Đức Chính Nhân',
  role: 'Fullstack Developer (Web & Mobile)',
  email: 'nhanmit120604@gmail.com',
  phone: '0328104037',
  location: 'Đống Đa, Hà Nội',
  github: 'https://github.com/nhan12062004',
  website: 'https://nguyenducchinhnhan.id.vn/',
  intro:
    'Kỹ sư An toàn thông tin chuyển hướng sang phát triển Fullstack. Xây dựng ứng dụng web và mobile với React, React Native, Node.js; luôn đặt bảo mật ngay từ kiến trúc.',
}

export const education = {
  school: 'Đại học Kinh tế – Kỹ thuật Công nghiệp',
  period: '2022 – 2026',
  degree: 'Kỹ sư An toàn thông tin',
  points: [
    'Nền tảng vững về an toàn mạng, bảo mật hệ thống, bảo mật ứng dụng Web, mật mã học và phát triển phần mềm.',
    'Chuyên sâu xác thực, phân quyền truy cập, bảo vệ dữ liệu và áp dụng Secure Coding vào kiến trúc ứng dụng.',
    'Thực hiện các bài lab chuyên ngành về phòng ngừa tấn công và xử lý an toàn dữ liệu tầng ứng dụng.',
  ],
}

export const experience = [
  {
    company: 'Công ty TNHH Thương mại dịch vụ và Đầu tư Phát triển Công Nghệ Việt',
    role: 'Intern Fullstack Developer',
    period: '01/2026 – Hiện tại',
    points: [
      'Fitly App: ứng dụng mobile iOS/Android với React Native, Expo, TypeScript; đồng bộ dữ liệu thời gian thực, xác thực & phân quyền an toàn.',
      'Fitly Website: nền tảng fitness với React, Node.js, Express, Supabase/PostgreSQL, AI Coach; cấu hình Row Level Security.',
      'TaskList Website: quản lý công việc với REST API, JWT, Telegram Bot và AI.',
    ],
  },
  {
    company: 'Công ty TNHH Uncommon',
    role: 'Nhân viên sản xuất & thiết kế sản phẩm da',
    period: '11/2023 – 02/2025',
    points: ['Hoàn thiện sản phẩm da cho thương hiệu Noteworthy theo tiêu chuẩn chất lượng khắt khe.'],
  },
  {
    company: 'Overa Group',
    role: 'Research and Development (R&D)',
    period: '03/2023 – 08/2023',
    points: ['Phân tích số liệu, xu hướng và phản hồi người dùng trên Etsy để đề xuất tối ưu sản phẩm.'],
  },
]

export const skills = [
  { group: 'Lập trình Full-stack', items: ['React.js', 'React Native', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'PHP', 'RESTful API', 'Expo'] },
  { group: 'Cơ sở dữ liệu & Công cụ', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Git', 'GitHub', 'Docker', 'Postman'] },
  { group: 'An toàn ứng dụng', items: ['Authentication', 'Authorization', 'JWT', 'Input Validation', 'Password Hashing', 'Row Level Security', 'Prepared Statements'] },
  { group: 'Linux & Môi trường', items: ['Ubuntu', 'Linux', 'Docker container', 'Máy ảo'] },
]

export const certificates = [{ name: 'Chứng chỉ mạng Draytek', year: '2026' }]

export const projects = [
  {
    name: 'Fitly App',
    period: '08/2026 – Hiện tại',
    desc: 'Ứng dụng di động đa nền tảng iOS/Android cho tập luyện và dinh dưỡng, tích hợp backend/API, xác thực an toàn và bảo vệ dữ liệu người dùng.',
    tech: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    name: 'Fitly Website',
    period: '05/2026 – 07/2026',
    desc: 'Trợ lý cá nhân Fitness & Gym: Workout, Diet Plan, theo dõi tiến độ và AI Coach.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase'],
    github: 'https://github.com/nhan12062004/Fitly',
    live: 'https://trend-fit.vercel.app/',
  },
  {
    name: 'TaskList Website',
    period: '01/2026 – 03/2026',
    desc: 'Sổ tay cá nhân: quản lý task/dự án/nhãn, REST API, JWT, tích hợp AI Groq và Telegram Bot thông báo tự động.',
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    github: 'https://github.com/nhan12062004/TaskList',
  },
  {
    name: 'E-commerce',
    period: '05/2025 – 07/2025',
    desc: 'Website thương mại điện tử: đăng ký/đăng nhập, sản phẩm, giỏ hàng, đặt hàng, trang quản trị; dùng prepared statement và mã hóa mật khẩu.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/nhan12062004/E-commerce',
  },
  {
    name: 'Lab kiểm thử xâm nhập',
    period: '03/2026 – 04/2026',
    desc: 'Dựng lab Kali Linux và Windows 10 trên VMware trong môi trường cách ly để thực hành thu thập thông tin và kiểm thử hệ thống.',
    tech: ['VMware', 'Kali Linux', 'Windows 10', 'Metasploit'],
  },
]
