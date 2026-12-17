/**
 * Toàn bộ nội dung song ngữ của website. Sửa nội dung tại đây.
 * All bilingual copy lives here. Components only render it.
 */

export type Lang = "vi" | "en";
export type L<T = string> = Record<Lang, T>;

const t = (vi: string, en: string): L => ({ vi, en });
const same = (s: string): L => ({ vi: s, en: s });

export const profile = {
  name: t("Nguyễn Thị Trang", "Nguyen Thi Trang"),
  email: "nguyenthitrang.ttd@gmail.com",
  phone: "0372830489",
  location: t("Hà Nội, Việt Nam", "Hanoi, Vietnam"),
  /** Đặt ảnh vào thư mục public rồi ghi đường dẫn, ví dụ "/portrait.jpg". */
  portrait: "",
};

export const nav = [
  { id: "home", label: t("Trang chủ", "Home") },
  { id: "about", label: t("Giới thiệu", "About") },
  { id: "experience", label: t("Kinh nghiệm", "Experience") },
  { id: "projects", label: t("Dự án", "Projects") },
  { id: "skills", label: t("Kỹ năng", "Skills") },
  { id: "contact", label: t("Liên hệ", "Contact") },
];

export const ui = {
  skip: t("Bỏ qua đến nội dung chính", "Skip to content"),
  openMenu: t("Mở menu", "Open menu"),
  closeMenu: t("Đóng menu", "Close menu"),
  mainNav: t("Điều hướng chính", "Main navigation"),
  language: t("Chọn ngôn ngữ", "Choose language"),
  backToTop: t("Về đầu trang", "Back to top"),
  responsibilities: t("Trách nhiệm", "Responsibilities"),
  viewCaseStudy: t("Xem chi tiết dự án", "View Case Study"),
  backToProjects: t("Tất cả dự án", "All projects"),
  nextProject: t("Dự án tiếp theo", "Next project"),
  role: t("Vai trò", "Role"),
  company: t("Công ty", "Company"),
  client: t("Khách hàng", "Client"),
  duration: t("Thời gian", "Duration"),
  platform: t("Nền tảng", "Platform"),
  industry: t("Lĩnh vực", "Industry"),
  domain: t("Lĩnh vực", "Domain"),
  product: t("Sản phẩm", "Product"),
  technology: t("Công nghệ", "Technology"),
  workingModel: t("Hình thức làm việc", "Working model"),
};

export const hero = {
  eyebrow: same("BUSINESS ANALYST PORTFOLIO"),
  greeting: t("Xin chào, tôi là Nguyễn Thị Trang.", "Hello, I'm Nguyen Thi Trang."),
  intro: t(
    "Tôi là Business Analyst với nền tảng kỹ thuật và kinh nghiệm phân tích nghiệp vụ trong nhiều lĩnh vực.",
    "I am a Business Analyst with a technical background and experience in business analysis across multiple industries.",
  ),
  sub: t(
    "Tôi tập trung vào việc tìm hiểu bản chất vấn đề, phân tích quy trình nghiệp vụ và chuyển hóa nhu cầu kinh doanh thành những giải pháp hệ thống rõ ràng, khả thi.",
    "I focus on understanding business problems, analyzing operational processes, and translating business needs into clear and feasible system solutions.",
  ),
  core: t(
    "Hiểu đúng vấn đề. Phân tích đúng nhu cầu. Đề xuất giải pháp phù hợp.",
    "Understand the problem. Define the needs. Deliver the right solution.",
  ),
  explore: t("Khám phá dự án", "Explore Projects"),
  contact: t("Liên hệ với tôi", "Contact Me"),
  visual: {
    alt: t("Ảnh chân dung Nguyễn Thị Trang", "Portrait of Nguyen Thi Trang"),
    note: t("Hình minh họa", "Illustrative visual"),
    nodes: [
      { title: "Business", text: t("Nhu cầu & mục tiêu", "Needs & goals") },
      { title: "Process", text: t("Quy trình vận hành", "Operational workflows") },
      { title: "Technology", text: t("Giải pháp hệ thống", "System solutions") },
    ],
  },
};

export const about = {
  label: "01 / ABOUT ME",
  title: t("Từ tư duy kỹ thuật đến tư duy nghiệp vụ.", "From Technical Thinking to Business Analysis."),
  paragraphs: [
    t(
      "Tôi tốt nghiệp chuyên ngành Kỹ thuật phần mềm và bắt đầu sự nghiệp với vai trò Web Developer. Quá trình làm việc với các ứng dụng Web giúp tôi hiểu hơn về cấu trúc hệ thống, cách các thành phần kỹ thuật tương tác và những yếu tố ảnh hưởng đến tính khả thi của một giải pháp.",
      "I graduated with a degree in Software Engineering and began my career as a Web Developer. Working with web applications helped me understand system architecture, technical interactions, and the factors that influence solution feasibility.",
    ),
    t(
      "Khi chuyển sang Business Analysis, tôi nhận ra rằng việc xây dựng một sản phẩm tốt không chỉ nằm ở khả năng triển khai chức năng, mà còn bắt đầu từ việc hiểu đúng vấn đề và nhu cầu thực tế của người dùng.",
      "As I transitioned into Business Analysis, I realized that building a good product is not just about implementing features. It starts with understanding the actual problems and needs of users.",
    ),
    t(
      "Với kinh nghiệm làm việc trong các lĩnh vực Retail, F&B, Banking và Telecom, tôi có cơ hội tiếp cận nhiều mô hình vận hành và bài toán nghiệp vụ khác nhau.",
      "Through experience across Retail, F&B, Banking, and Telecom, I have gained exposure to different operational models and business challenges.",
    ),
    t(
      "Tôi định hướng phát triển bản thân thành một Business Analyst có khả năng kết nối giữa nghiệp vụ và kỹ thuật, không chỉ làm rõ yêu cầu mà còn đóng góp vào quá trình định hình giải pháp.",
      "My goal is to become a Business Analyst who effectively bridges business and technology, contributing not only to requirement clarification but also to solution design.",
    ),
  ],
  quote: t(
    "Đừng tìm lời giải khi chưa hiểu câu hỏi; đừng vội thay đổi khi chưa hiểu bản chất.",
    "Don't look for answers before understanding the questions. Don't rush to change what you haven't fully understood.",
  ),
  highlights: [
    {
      title: "Business Understanding",
      text: t(
        "Phân tích yêu cầu, quy trình nghiệp vụ và mô hình vận hành.",
        "Analyzing requirements, business processes, and operating models.",
      ),
    },
    {
      title: "Technical Foundation",
      text: t(
        "Hiểu RESTful API, Web/Mobile Systems và nền tảng phát triển phần mềm.",
        "Understanding RESTful APIs, Web/Mobile systems, and software development fundamentals.",
      ),
    },
    {
      title: "Cross-functional Collaboration",
      text: t(
        "Kết nối Business, Product, Development và Testing Teams.",
        "Connecting Business, Product, Development, and Testing teams.",
      ),
    },
  ],
};

export const experience = {
  label: "02 / EXPERIENCE",
  title: t("Hành trình nghề nghiệp.", "Professional Journey."),
  items: [
    {
      id: "digitranz",
      short: "Digitranz",
      position: "Business Analyst",
      duration: t("01/2026 – Hiện tại", "01/2026 – Present"),
      company: "CÔNG TY CỔ PHẦN GIẢI PHÁP CÔNG NGHỆ CHUYỂN ĐỔI SỐ DIGITRANZ",
      meta: [
        { label: ui.domain, value: same("Banking / Telecom") },
        { label: ui.workingModel, value: t("Onsite tại TPBank và Viettel", "Onsite at TPBank and Viettel") },
      ],
      summary: t(
        "Tham gia các dự án phát triển hệ thống quản trị và số hóa quy trình nghiệp vụ nội bộ cho khách hàng thuộc lĩnh vực Ngân hàng và Viễn thông.",
        "Participate in internal business management and process digitization projects for clients in the Banking and Telecom industries.",
      ),
      duties: [
        t(
          "Thu thập, phân tích và làm rõ yêu cầu nghiệp vụ với các bên liên quan.",
          "Gather, analyze, and clarify business requirements with stakeholders.",
        ),
        t(
          "Phân tích quy trình vận hành, xây dựng yêu cầu chức năng và đề xuất giải pháp hệ thống.",
          "Analyze operational processes, define functional requirements, and propose system solutions.",
        ),
        t(
          "Phối hợp với các bên liên quan và đội ngũ phát triển trong quá trình triển khai, đảm bảo giải pháp đáp ứng yêu cầu nghiệp vụ.",
          "Collaborate with stakeholders and development teams throughout implementation to ensure business requirements are met.",
        ),
      ],
    },
    {
      id: "softdreams",
      short: "Softdreams",
      position: "Business Analyst",
      duration: same("06/2024 – 12/2025"),
      company: "CÔNG TY CỔ PHẦN ĐẦU TƯ CÔNG NGHỆ VÀ THƯƠNG MẠI SOFTDREAMS",
      meta: [
        { label: ui.product, value: same("EasyPOS – Web & Mobile Sales Management Platform") },
        { label: ui.domain, value: same("Retail / F&B / Pharmacy / Spa") },
      ],
      summary: t(
        "Tham gia phân tích và phát triển EasyPOS – nền tảng quản lý bán hàng dành cho hộ kinh doanh và doanh nghiệp vừa và nhỏ, hỗ trợ 33 loại hình kinh doanh.",
        "Participated in the analysis and development of EasyPOS, a sales management platform designed for household businesses and SMEs, supporting 33 business types.",
      ),
      duties: [
        t(
          "Thu thập, phân tích và làm rõ yêu cầu nghiệp vụ cho các module quản lý sản phẩm, bảng giá, kho hàng, bán hàng, F&B và đăng ký Một Trạm.",
          "Gathered and analyzed business requirements for product management, pricing, inventory, sales, F&B, and One-stop registration modules.",
        ),
        t(
          "Phối hợp với PM/PO trong quá trình phân tích yêu cầu, refine requirement và tư vấn giải pháp.",
          "Collaborated with PM/PO to refine requirements and propose suitable solutions.",
        ),
        t("Xây dựng tài liệu BRD, SRS, FRS, BPMN và Wireframe.", "Prepared BRD, SRS, FRS, BPMN, and Wireframes."),
        t(
          "Phân tích và triển khai tích hợp với các hệ thống bên thứ ba như GoShip và DXT.",
          "Analyzed and implemented integrations with third-party systems, including GoShip and DXT.",
        ),
        t(
          "Phân tích kết nối giữa POS với CRM, Booking, Invoice và Chữ ký số.",
          "Analyzed POS integrations with CRM, Booking, Invoice, and Digital Signature systems.",
        ),
        t(
          "Đánh giá tác động của các tính năng mới đến quy trình hiện hữu.",
          "Evaluated the impact of new features on existing business workflows.",
        ),
        t(
          "Tham gia thiết kế mô hình cơ sở dữ liệu, đáp ứng yêu cầu nghiệp vụ và khả năng mở rộng.",
          "Participated in database modeling to support business requirements and system scalability.",
        ),
      ],
    },
    {
      id: "tecinus",
      short: "Tecinus",
      position: "Web Developer",
      duration: same("11/2023 – 06/2024"),
      company: "CÔNG TY CỔ PHẦN CÔNG NGHỆ VÀ TRUYỀN THÔNG TECINUS",
      meta: [
        { label: ui.product, value: same("TOB – 2,000 English Vocabulary & 1,500 Chinese Vocabulary") },
        { label: ui.technology, value: same("Next.js, ReactJS, ExpressJS, TypeScript") },
      ],
      summary: t(
        "Tham gia phát triển các ứng dụng học từ vựng tiếng Anh và tiếng Trung trên nền tảng Web/Mobile.",
        "Participated in developing English and Chinese vocabulary learning applications for Web and Mobile platforms.",
      ),
      duties: [
        t(
          "Phát triển các tính năng English Challenge, Chinese Writing, Flashcard, Grammar và AI Chinese Conversation.",
          "Developed English Challenge, Chinese Writing, Flashcard, Grammar, and AI Chinese Conversation features.",
        ),
        t(
          "Tích hợp và kiểm thử RESTful API, xử lý request/response và debug bằng Postman.",
          "Integrated and tested RESTful APIs, handled requests and responses, and debugged using Postman.",
        ),
        t(
          "Phối hợp với BA để làm rõ yêu cầu nghiệp vụ, business logic và đề xuất giải pháp kỹ thuật.",
          "Collaborated with Business Analysts to clarify business requirements and logic and propose technical solutions.",
        ),
        t(
          "Xây dựng giao diện responsive, thực hiện unit test cơ bản và phối hợp với Tester xử lý lỗi.",
          "Built responsive interfaces, performed basic unit testing, and worked with QA to resolve defects.",
        ),
        t("Quản lý mã nguồn bằng Git, theo dõi công việc trên Jira.", "Managed source code using Git and tracked tasks through Jira."),
        t(
          "Tích hợp Firebase Analytics để thu thập dữ liệu phục vụ phân tích hành vi người dùng.",
          "Integrated Firebase Analytics to collect user behavior data.",
        ),
      ],
    },
  ],
};

export const projectsSection = {
  label: "03 / SELECTED PROJECTS",
  title: t("Những bài toán tôi đã tham gia giải quyết.", "Business Challenges I've Worked On."),
  subtitle: t(
    "Mỗi dự án là một cơ hội để tìm hiểu một mô hình nghiệp vụ, xác định vấn đề và chuyển hóa yêu cầu thành giải pháp hệ thống.",
    "Every project is an opportunity to understand a business model, identify challenges, and translate requirements into system solutions.",
  ),
};

export type Item = { title: L; text?: L };

export type Block =
  | { type: "text"; title: L; paragraphs: L[] }
  | { type: "cards"; title: L; items: Item[] }
  | { type: "list"; title: L; items: L[] }
  | { type: "flow"; title: L; steps: string[]; note: L }
  | { type: "deliverables"; title: L; items: { code: string; name: string }[] };

export type Project = {
  slug: string;
  name: string;
  industry: string;
  role: string;
  company: string;
  client?: string;
  duration: L;
  platform: L;
  summary: L;
  blocks: Block[];
};

const overview = t("Tổng quan dự án", "Project Overview");
const scope = t("Phạm vi nghiệp vụ", "Business Scope");
const myDuties = t("Trách nhiệm của tôi", "My Responsibilities");

export const projects: Project[] = [
  {
    slug: "easypos",
    name: "EasyPOS – Sales Management Platform",
    industry: "Retail / F&B / Pharmacy / Spa",
    role: "Business Analyst",
    company: "Softdreams",
    duration: same("06/2024 – 12/2025"),
    platform: same("Web / Mobile App"),
    summary: t(
      "Nền tảng quản lý bán hàng cho hộ kinh doanh và doanh nghiệp vừa và nhỏ, hỗ trợ 33 loại hình kinh doanh.",
      "A sales management platform for household businesses and SMEs, supporting 33 business types.",
    ),
    blocks: [
      {
        type: "text",
        title: overview,
        paragraphs: [
          t(
            "EasyPOS là nền tảng quản lý bán hàng dành cho hộ kinh doanh và doanh nghiệp vừa và nhỏ, hỗ trợ 33 loại hình kinh doanh.",
            "EasyPOS is a sales management platform designed for household businesses and SMEs, supporting 33 business types.",
          ),
          t(
            "Hệ thống bao quát quy trình từ đăng ký dịch vụ, quản lý sản phẩm, bán hàng, quản lý kho, thanh toán đến phát hành hóa đơn điện tử, ký số và kê khai thuế.",
            "The system covers key business operations, from service registration and product management to sales, inventory, payments, e-invoicing, digital signatures, and tax declaration.",
          ),
        ],
      },
      {
        type: "cards",
        title: scope,
        items: [
          "One-stop Registration",
          "Product & Pricing Management",
          "Inventory Management",
          "Sales Management",
          "F&B Management",
          "E-invoicing & Digital Signature",
          "Delivery Integration",
          "Chatbot Integration",
        ].map((name) => ({ title: same(name) })),
      },
      {
        type: "list",
        title: myDuties,
        items: [
          t(
            "Phân tích yêu cầu nghiệp vụ cho các module đăng ký Một Trạm, quản lý sản phẩm, bảng giá, kho hàng và F&B.",
            "Analyzed business requirements for One-stop registration, product management, pricing, inventory, and F&B modules.",
          ),
          t("Xây dựng tài liệu BRD, SRS, FRS, BPMN và Wireframe.", "Prepared BRD, SRS, FRS, BPMN, and Wireframes."),
          t(
            "Phân tích và triển khai tích hợp GoShip phục vụ nghiệp vụ giao vận và DXT phục vụ chatbot.",
            "Analyzed and implemented GoShip delivery integration and DXT chatbot integration.",
          ),
          t(
            "Phân tích kết nối giữa POS với CRM, Booking, Invoice và Chữ ký số.",
            "Analyzed POS integrations with CRM, Booking, Invoice, and Digital Signature systems.",
          ),
          t(
            "Đánh giá tác động của các chức năng mới đến quy trình bán hàng hiện hữu.",
            "Evaluated the impact of new features on existing sales workflows.",
          ),
          t("Tham gia thiết kế mô hình cơ sở dữ liệu.", "Participated in database modeling."),
        ],
      },
      {
        type: "cards",
        title: t("Tính năng chính", "Key Features"),
        items: [
          {
            title: same("One-stop Registration"),
            text: t("Đăng ký một lần, kích hoạt đồng thời nhiều dịch vụ.", "Register once and activate multiple services simultaneously."),
          },
          {
            title: same("Product & Pricing Management"),
            text: t("Quản lý hàng hóa, dịch vụ và cấu hình giá bán.", "Manage products, services, and pricing configurations."),
          },
          {
            title: same("Inventory Management"),
            text: t("Theo dõi nhập, xuất, tồn kho và lô hàng.", "Track inventory receipts, issues, stock levels, and batches."),
          },
          {
            title: same("F&B Management"),
            text: t("Quản lý phòng, bàn và hoạt động kinh doanh nhà hàng.", "Manage rooms, tables, and restaurant operations."),
          },
          {
            title: same("Delivery Integration"),
            text: t("Kết nối GoShip để hỗ trợ xử lý đơn giao hàng.", "Integrate with GoShip to support delivery order processing."),
          },
          { title: same("Chatbot Integration"), text: t("Kết nối hệ thống DXT.", "Integrate with the DXT system.") },
        ],
      },
      {
        type: "flow",
        title: t("Luồng nghiệp vụ tổng quát", "Project Workflow"),
        steps: [
          "One-stop Registration",
          "Product Setup",
          "Sales Operations",
          "Order Management",
          "Payment",
          "E-invoice",
          "Digital Signature",
          "Tax Declaration",
        ],
        note: t(
          "Sơ đồ minh họa tổng quan theo phạm vi nghiệp vụ của sản phẩm; không phải mọi nghiệp vụ đều bắt buộc đi qua theo thứ tự tuyến tính.",
          "An illustrative overview of the product's business scope; not every operation has to follow this linear order.",
        ),
      },
      {
        type: "deliverables",
        title: t("Sản phẩm bàn giao của BA", "BA Deliverables"),
        items: [
          { code: "BRD", name: "Business Requirements Document" },
          { code: "SRS", name: "Software Requirements Specification" },
          { code: "FRS", name: "Functional Requirements Specification" },
          { code: "BPMN", name: "Business Process Model and Notation" },
          { code: "Wireframe", name: "UI Structure & Interaction" },
        ],
      },
    ],
  },
  {
    slug: "tpbank",
    name: "TPBank – Banking Operations Digitization",
    industry: "Banking",
    role: "Business Analyst",
    company: "Digitranz",
    client: "TPBank",
    duration: same("01/2026 – 06/2026"),
    platform: t("Hệ thống Web nội bộ", "Internal Web System"),
    summary: t(
      "Hệ thống nội bộ hỗ trợ số hóa quy trình ngân hàng: Số hóa tờ trình và Kiểm tra sau vay.",
      "Internal systems supporting banking process digitization: proposal digitization and post-loan inspection.",
    ),
    blocks: [
      {
        type: "text",
        title: overview,
        paragraphs: [
          t(
            "Tham gia phân tích và phát triển các hệ thống nội bộ hỗ trợ số hóa quy trình nghiệp vụ ngân hàng, bao gồm hai phạm vi nghiệp vụ: Số hóa tờ trình và Kiểm tra sau vay.",
            "Contributed to the analysis and development of internal systems supporting banking process digitization, covering two business areas: Proposal Digitization and Post-loan Inspection.",
          ),
        ],
      },
      {
        type: "cards",
        title: scope,
        items: [
          {
            title: t("Số hóa tờ trình", "Proposal Digitization"),
            text: t(
              "Tham gia phân tích nghiệp vụ và các chức năng phục vụ số hóa, quản lý các loại tờ trình, bao gồm tờ trình sửa đổi.",
              "Participated in analyzing business requirements and functionalities for digitizing and managing proposal documents, including amendment proposals.",
            ),
          },
          {
            title: t("Kiểm tra sau vay", "Post-loan Inspection"),
            text: t(
              "Tham gia phân tích chức năng quản lý tài sản bảo đảm, theo dõi lịch kiểm tra và gửi thông báo đến CBO khi đến lịch kiểm tra tài sản của khách hàng.",
              "Participated in analyzing collateral asset management, inspection scheduling, and notification functionalities for Customer Relationship Officers (CBOs).",
            ),
          },
        ],
      },
      {
        type: "list",
        title: myDuties,
        items: [
          t(
            "Phân tích yêu cầu và làm rõ quy trình nghiệp vụ với các bên liên quan.",
            "Analyzed business requirements and clarified operational workflows with stakeholders.",
          ),
          t("Xác định chức năng hệ thống theo từng phạm vi nghiệp vụ.", "Defined system functionalities for each business scope."),
          t(
            "Phân tích yêu cầu quản lý tài sản bảo đảm và theo dõi lịch kiểm tra sau vay.",
            "Analyzed collateral asset management and post-loan inspection scheduling requirements.",
          ),
          t(
            "Phối hợp với đội ngũ phát triển và kiểm thử để đảm bảo chức năng đáp ứng yêu cầu nghiệp vụ.",
            "Collaborated with development and testing teams to ensure system functionalities met business requirements.",
          ),
        ],
      },
      {
        type: "cards",
        title: t("Nhóm nghiệp vụ trọng tâm", "Key Business Areas"),
        items: [
          { title: t("Quản lý tờ trình", "Proposal Management") },
          { title: t("Quản lý tài sản bảo đảm & lịch kiểm tra", "Collateral Asset Management & Inspection Scheduling") },
        ],
      },
    ],
  },
  {
    slug: "vcoc",
    name: "vCOC – Operations Management System",
    industry: "Telecom / Operations Management",
    role: "Business Analyst",
    company: "Digitranz",
    client: "Viettel",
    duration: t("07/2026 – Hiện tại", "07/2026 – Present"),
    platform: t("Hệ thống Web nội bộ", "Internal Web System"),
    summary: t(
      "Hệ thống quản trị nội bộ giúp theo dõi, đánh giá hoạt động telesales, chăm sóc khách hàng và hỗ trợ điều phối nhân sự.",
      "An internal system for monitoring telesales and customer service activities and supporting workforce allocation.",
    ),
    blocks: [
      {
        type: "text",
        title: overview,
        paragraphs: [
          t(
            "vCOC là hệ thống quản trị nội bộ hỗ trợ quản trị viên theo dõi và đánh giá hoạt động của đội ngũ telesales và chăm sóc khách hàng.",
            "vCOC is an internal operations management system that helps administrators monitor and evaluate telesales and customer service activities.",
          ),
          t(
            "Hệ thống cung cấp thông tin về hiệu quả công việc, chất lượng phục vụ và tình trạng tải công việc, hỗ trợ dự trù và điều phối nhân sự phù hợp với nhu cầu vận hành.",
            "The system provides insights into work performance, service quality, and workload, supporting workforce planning and resource allocation.",
          ),
        ],
      },
      {
        type: "cards",
        title: scope,
        items: [
          {
            title: same("Performance Monitoring"),
            text: t("Theo dõi hiệu quả hoạt động của đội ngũ telesales.", "Monitor telesales team performance."),
          },
          {
            title: same("Customer Service Quality"),
            text: t("Theo dõi và đánh giá chất lượng chăm sóc khách hàng.", "Monitor and evaluate customer service quality."),
          },
          {
            title: same("Workload Monitoring"),
            text: t(
              "Theo dõi khối lượng công việc và nhận diện tình trạng quá tải nhân sự.",
              "Monitor workloads and identify potential staff overload.",
            ),
          },
          {
            title: same("Workforce Planning"),
            text: t(
              "Hỗ trợ dự trù và điều phối nhân sự phù hợp với nhu cầu vận hành.",
              "Support workforce planning and resource allocation based on operational needs.",
            ),
          },
        ],
      },
      {
        type: "list",
        title: myDuties,
        items: [
          t(
            "Phân tích yêu cầu nghiệp vụ đối với hệ thống theo dõi và quản trị hoạt động telesales, chăm sóc khách hàng.",
            "Analyzed business requirements for monitoring telesales and customer service operations.",
          ),
          t(
            "Làm rõ các chỉ số phục vụ đánh giá hiệu quả hoạt động và chất lượng chăm sóc khách hàng.",
            "Clarified indicators used to evaluate operational performance and customer service quality.",
          ),
          t(
            "Phân tích nghiệp vụ theo dõi khối lượng công việc và nhận diện tình trạng quá tải nhân sự.",
            "Analyzed workload monitoring requirements and staff overload identification.",
          ),
          t(
            "Phân tích quy tắc dự trù và điều phối nhân sự nhằm cân đối nguồn lực và nâng cao hiệu quả vận hành.",
            "Analyzed workforce planning and allocation rules to balance operational resources.",
          ),
        ],
      },
    ],
  },
];

export const skills = {
  label: "04 / SKILLS",
  title: t("Năng lực chuyên môn.", "Professional Skills."),
  groups: [
    {
      title: t("Phân tích nghiệp vụ", "Business Analysis"),
      items: [
        "Requirement Elicitation & Analysis",
        "Business Process Analysis",
        "Use Case / User Story",
        "BRD / SRS / FRS",
        "BPMN",
        "Wireframing",
      ].map(same),
    },
    {
      title: t("Lĩnh vực nghiệp vụ", "Business Domains"),
      items: ["Retail / POS", "F&B", "E-commerce", "E-invoicing & Tax", "Banking", "Hospitality", "Telecom Operations"].map(same),
    },
    {
      title: t("Kiến thức kỹ thuật", "Technical Knowledge"),
      items: [
        "RESTful API / API Analysis",
        "Postman",
        "Web / Mobile System",
        "Next.js",
        "ReactJS",
        "ExpressJS",
        "TypeScript",
        "Git",
      ].map(same),
    },
    {
      title: t("Công cụ", "Tools"),
      items: ["Draw.io", "Microsoft Visio", "Figma", "Balsamiq", "Jira", "Confluence"].map(same),
    },
    { title: t("Công cụ AI", "AI Tools"), items: ["ChatGPT", "Gemini", "Claude"].map(same) },
    {
      title: t("Kỹ năng mềm", "Soft Skills"),
      items: [
        t("Giao tiếp & Thuyết trình", "Communication & Presentation"),
        t("Làm việc nhóm", "Teamwork"),
        t("Làm rõ yêu cầu", "Requirement Clarification"),
        t("Phối hợp liên phòng ban", "Cross-functional Collaboration"),
      ],
    },
  ],
};

export const education = {
  label: "05 / EDUCATION & ACHIEVEMENTS",
  title: t("Học vấn và thành tích.", "Education & Achievements."),
  headings: {
    education: t("Học vấn", "Education"),
    certifications: t("Chứng chỉ", "Certifications"),
    awards: t("Giải thưởng", "Awards"),
    activities: t("Hoạt động", "Activities"),
  },
  school: {
    name: t("Đại học Công nghiệp Hà Nội", "Hanoi University of Industry"),
    major: t("Chuyên ngành: Kỹ thuật phần mềm", "Major: Software Engineering"),
    duration: "2021 – 2025",
    gpa: "GPA: 3.55 / 4.0",
  },
  certification: { name: "Business Analysis Foundation", issuer: "Ninja BA Academy", date: "11/2026" },
  awards: [
    { date: "05/2025", name: t("Giải Ba – Nghiên cứu khoa học cấp trường.", "Third Prize – University-level Scientific Research.") },
    {
      date: "12/2024",
      name: t(
        "Giải Khuyến khích – Olympic Tin học Sinh viên Việt Nam.",
        "Encouragement Prize – Vietnam Student Informatics Olympiad.",
      ),
    },
    { date: "09/2024", name: t("Giải Nhất – Phần thi mã nguồn mở cấp trường.", "First Prize – University-level Open Source Competition.") },
  ],
  activity: {
    name: t("HIT – CLB Tin học, Đại học Công nghiệp Hà Nội", "HIT – Informatics Club, Hanoi University of Industry"),
    position: "Front-end Team Leader",
    duration: "2022 – 2024",
    items: [
      t("Leader lớp ReactJS.", "Led ReactJS learning sessions."),
      t("Supporter lớp Photoshop, Figma và Business Analysis.", "Supported Photoshop, Figma, and Business Analysis classes."),
    ],
  },
};

export const contact = {
  label: "06 / CONTACT",
  title: t("Kết nối cùng những cơ hội nghề nghiệp mới", "Connecting with New Career Opportunities"),
  text: t(
    "Tôi mong muốn được kết nối với các nhà tuyển dụng và đội ngũ đang tìm kiếm một Business Analyst có tư duy phân tích, nền tảng kỹ thuật và tinh thần học hỏi. Tôi luôn sẵn sàng trao đổi về kinh nghiệm, định hướng nghề nghiệp và những cơ hội phát triển trong lĩnh vực Business Analysis.",
    "I would love to connect with recruiters and teams looking for a Business Analyst with an analytical mindset, a technical foundation, and an eagerness to learn. I am always open to discussing my experience, career direction, and growth opportunities in Business Analysis.",
  ),
  phone: t("Điện thoại", "Phone"),
  location: t("Địa điểm", "Location"),
  email: t("Gửi email cho tôi", "Send me an email"),
};

export const footer = {
  credit: t("Được thiết kế & phát triển tận tâm bởi Nguyễn Thị Trang.", "Designed & Developed with care by Nguyen Thi Trang."),
  rights: t("© 2026 Nguyễn Thị Trang. Bảo lưu mọi quyền.", "© 2026 Nguyen Thi Trang. All rights reserved."),
};

export const effects = {
  words: [
    t("Phân tích nghiệp vụ", "Business Analysis"),
    t("Tối ưu quy trình", "Process Analysis"),
    t("Làm rõ yêu cầu", "Requirement Clarification"),
    t("Kết nối Business & Tech", "Bridging Business & Tech"),
  ],
  stats: [
    { value: 33, decimals: 0, label: t("loại hình kinh doanh trên EasyPOS", "business types on EasyPOS") },
    { value: 3, decimals: 0, label: t("dự án tiêu biểu", "selected projects") },
    { value: 4, decimals: 0, label: t("lĩnh vực: Retail, F&B, Banking, Telecom", "industries: Retail, F&B, Banking, Telecom") },
    { value: 3.55, decimals: 2, label: t("GPA Kỹ thuật phần mềm", "Software Engineering GPA") },
  ],
  marquee: ["BPMN", "BRD", "SRS", "FRS", "User Story", "Wireframe", "RESTful API", "Postman", "Figma", "Jira", "Confluence", "Draw.io"],
};
