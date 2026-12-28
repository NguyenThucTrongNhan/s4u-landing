export type Language = 'vi' | 'en';
export type ServiceKey = 'crm' | 'document' | 'unsure';

export interface ServiceCopy {
  key: Exclude<ServiceKey, 'unsure'>;
  title: string;
  option: string;
  outcome: string;
  fit: string;
  pilot: string;
  design: string;
  steps: string[];
  safeguards: string[];
  evidence: string;
  cta: string;
}
export interface Copy {
  home: string; servicesNav: string; approachNav: string; contactNav: string;
  title: string; headline: string; intro: string; description: string;
  primary: string; secondary: string; proof: string; workflowTitle: string;
  workflowNote: string; workflow: {title:string; detail:string}[];
  servicesTitle: string; servicesIntro: string; services: ServiceCopy[];
  fitLabel: string; pilotLabel: string; designLabel:string; safeguardsLabel: string; evidenceLabel: string;
  approachTitle: string; approachIntro: string; phases: {title:string; detail:string}[];
  faqTitle:string; faq: {question:string; answer:string}[];
  contactTitle: string; contactIntro: string; name: string; email: string; company: string;
  service: string; choose: string; problem: string; problemHint: string; volume: string; volumeHint: string;
  consent: string; privacy: string; submit: string; incomplete: string; mailNote: string;
  fallback: string; footer: string; subject: string; requestHeading: string; source: string;
}

export const automationCopy: Record<Language, Copy> = {
  en: {
    home:'Main website (VI)', servicesNav:'Services', approachNav:'How we work', contactNav:'Discuss your workflow',
    title:'Reliable AI Automation for Business Operations | Solution4U',
    headline:'Make repetitive business work flow reliably.',
    intro:'Connect your sales systems and turn documents into reviewable data — with automation designed around your business rules, access boundaries and real operating needs.',
    description:'AI sales and CRM automation, and secure document-to-data automation. Start with a scoped assessment and measurable pilot.',
    primary:'Request a 20-minute discovery call', secondary:'Explore the two services',
    proof:'Built on nearly 20 years of software engineering, technical leadership and architecture experience.',
    workflowTitle:'A workflow you can understand and control',
    workflowNote:'Proposed reference architecture · not a live integration or customer result.',
    workflow:[{title:'Capture',detail:'Form, CRM or document'},{title:'Validate',detail:'Rules and duplicate checks'},{title:'AI assist',detail:'Classify or extract'},{title:'Review & deliver',detail:'Human approval where needed'}],
    servicesTitle:'Two focused automation services',
    servicesIntro:'Start with one recurring workflow. Agree on its inputs, outputs, exceptions and success criteria before implementing it.',
    services:[
      {key:'crm',title:'AI Sales & CRM Automation',option:'CRM automation',outcome:'Keep inbound inquiries organized instead of manually copying and routing them between systems.',fit:'B2B service businesses, sales teams and agencies with an existing CRM or lead pipeline.',pilot:'One inbound source, one CRM test account and one agreed routing rule. No automated external outreach or bulk migration.',design:'Lead-to-CRM automation — proposed design',steps:['Lead form or webhook','Validate and deduplicate','Classify with AI assistance','Review or update a test CRM'],safeguards:['Deterministic rules and approved permissions','Retry and duplicate prevention','Review path for exceptions'],evidence:'Future demo: synthetic leads, duplicate delivery and connector failure tests. Real integration and quality are pending validation.',cta:'Discuss CRM automation'},
      {key:'document',title:'Secure AI Document Automation',option:'Document automation',outcome:'Turn repetitive PDF and document work into reviewed, structured information instead of re-keying fields by hand.',fit:'Teams handling recurring invoices or other structured documents and needing a clear review process.',pilot:'One invoice type, up to three agreed layouts and one reviewed CSV or test-system output. No automatic financial posting or model training.',design:'Document-to-data automation — proposed design',steps:['Sample PDF or scanned invoice','OCR and assisted field extraction','Validate and flag uncertainty','Human approval and export'],safeguards:['Explicit data-processing boundary','Review before export','Evaluate local-only processing if required'],evidence:'Future demo: synthetic invoices, field-level evaluation and review evidence. Extraction quality and local-only processing are pending validation.',cta:'Discuss document automation'}
    ],
    fitLabel:'Best fit',pilotLabel:'A narrow pilot',designLabel:'Portfolio / reference design',safeguardsLabel:'Controls to validate',evidenceLabel:'Evidence status',
    approachTitle:'From a business problem to a paid pilot',
    approachIntro:'You retain control of scope, data access and acceptance. A discovery conversation is not a commitment to buy.',
    phases:[{title:'Free fit conversation',detail:'A 20-minute call to understand the workflow and decide whether it is worth assessing.'},{title:'Paid assessment',detail:'Agree a process map, input/output contract, risks, test cases and implementation estimate.'},{title:'Fixed-scope pilot',detail:'Implement one workflow in a test environment; measure quality and failure handling against agreed criteria.'},{title:'Handover & support',detail:'Review evidence, document operation, and agree separately on rollout or ongoing support.'}],
    faqTitle:'Common questions',
    faq:[{question:'Do I need to replace my existing systems?',answer:'No. We start by evaluating the CRM, document tools and APIs you already use. A custom .NET component is considered only where it adds value.'},{question:'Can sensitive documents remain on our infrastructure?',answer:'We can assess a local-only or approved hosting option. Hardware, model behavior, access controls and data boundaries must be verified before agreeing to that deployment.'},{question:'Are the reference workflows completed customer projects?',answer:'No. The portfolio shows proposed designs. Working demo, connector and model evaluation evidence will be added only after verification.'},{question:'What does it cost?',answer:'After the free fit conversation, we propose a scoped paid assessment or fixed-price pilot. Tools, hosting, usage and any expansion are agreed separately.'}],
    contactTitle:'Tell us what is slowing your team down',
    contactIntro:'Share a brief description of one workflow. We can use it to decide whether a discovery call is useful.',
    name:'Full name', email:'Work email', company:'Company / organization', service:'Service of interest',
    choose:'Not sure yet', problem:'What happens today, and what should change?',
    problemHint:'Example: inquiries arrive via a website and must be copied to our CRM. No customer records or confidential details.',
    volume:'Approximate volume / desired timeline (optional)',volumeHint:'Example: 100 leads/month',
    consent:'I understand the information is used to discuss this request; I will not include confidential or personal records about other people.',
    privacy:'Contact data information (VI)',submit:'Open email draft',incomplete:'Complete the required fields and acknowledge the data note to prepare your email.',
    mailNote:'This page prepares an email on your device. Review and send it in your email app. It does not submit to a server, confirm receipt or reserve a meeting.',
    fallback:'No email app? Copy the address and send a brief description manually:',
    footer:'Business automation with clear scope, review and documented handover.',
    subject:'Solution4U discovery request',requestHeading:'Discovery request',source:'Source'
  },
  vi: {
    home:'Website chính', servicesNav:'Dịch vụ', approachNav:'Cách triển khai', contactNav:'Trao đổi nhu cầu',
    title:'AI Automation tin cậy cho doanh nghiệp | Solution4U',
    headline:'Tự động hóa công việc lặp lại, vận hành có kiểm soát.',
    intro:'Kết nối hệ thống bán hàng và chuyển tài liệu thành dữ liệu có thể kiểm duyệt — với quy trình dựa trên nghiệp vụ, phạm vi truy cập và nhu cầu vận hành thực tế.',
    description:'Tự động hóa bán hàng, CRM và xử lý tài liệu bằng AI có kiểm soát. Bắt đầu từ khảo sát phạm vi nhỏ và pilot có tiêu chí đo lường.',
    primary:'Đề nghị trao đổi 20 phút',secondary:'Khám phá hai dịch vụ',
    proof:'Nền tảng gần 20 năm kinh nghiệm phát triển phần mềm, technical lead và kiến trúc hệ thống.',
    workflowTitle:'Quy trình rõ ràng, có thể kiểm soát',
    workflowNote:'Kiến trúc tham chiếu đề xuất · chưa phải tích hợp thực tế hay kết quả khách hàng.',
    workflow:[{title:'Tiếp nhận',detail:'Form, CRM hoặc tài liệu'},{title:'Kiểm tra',detail:'Quy tắc và chống trùng'},{title:'AI hỗ trợ',detail:'Phân loại hoặc trích xuất'},{title:'Duyệt & chuyển giao',detail:'Con người duyệt khi cần'}],
    servicesTitle:'Hai dịch vụ tự động hóa trọng tâm',
    servicesIntro:'Bắt đầu bằng một quy trình lặp lại. Thống nhất đầu vào, đầu ra, ngoại lệ và tiêu chí thành công trước khi triển khai.',
    services:[
      {key:'crm',title:'AI Sales & CRM Automation',option:'Tự động hóa CRM',outcome:'Tiếp nhận và sắp xếp lead thay vì nhập lại và chuyển thông tin thủ công giữa các hệ thống.',fit:'Doanh nghiệp dịch vụ B2B, đội sales và agency đang sử dụng CRM hoặc pipeline bán hàng.',pilot:'Một nguồn lead, một tài khoản CRM thử nghiệm và một quy tắc phân tuyến thống nhất. Không gửi tin tự động ra ngoài hoặc chuyển dữ liệu hàng loạt.',design:'Lead-to-CRM — thiết kế đề xuất',steps:['Lead từ form hoặc webhook','Kiểm tra và chống trùng','AI hỗ trợ phân loại','Duyệt hoặc cập nhật CRM thử nghiệm'],safeguards:['Quy tắc rõ ràng và quyền truy cập được duyệt','Thử lại và chống ghi trùng','Đưa ngoại lệ vào luồng duyệt'],evidence:'Demo dự kiến: lead tổng hợp, kiểm thử gửi trùng và lỗi connector. Chưa xác minh tích hợp thực tế hoặc chất lượng.',cta:'Trao đổi về CRM'},
      {key:'document',title:'Secure AI Document Automation',option:'Xử lý tài liệu bằng AI',outcome:'Chuyển xử lý PDF và tài liệu lặp lại thành thông tin có cấu trúc, được kiểm duyệt thay vì nhập lại từng trường.',fit:'Đội ngũ xử lý hóa đơn hoặc tài liệu có cấu trúc thường xuyên, cần quy trình kiểm duyệt rõ ràng.',pilot:'Một loại hóa đơn, tối đa ba bố cục thống nhất và một đầu ra CSV hoặc hệ thống thử nghiệm đã duyệt. Không tự động hạch toán hay huấn luyện model.',design:'Document-to-data — thiết kế đề xuất',steps:['PDF mẫu hoặc hóa đơn scan','OCR và AI hỗ trợ trích xuất','Kiểm tra và đánh dấu không chắc chắn','Con người xác nhận và xuất dữ liệu'],safeguards:['Phạm vi xử lý dữ liệu được xác định','Duyệt trước khi xuất','Đánh giá khả năng chạy nội bộ nếu cần'],evidence:'Demo dự kiến: hóa đơn tổng hợp, đánh giá từng trường và bằng chứng kiểm duyệt. Chưa xác minh chất lượng trích xuất hoặc chế độ hoàn toàn nội bộ.',cta:'Trao đổi về tài liệu'}
    ],
    fitLabel:'Phù hợp với',pilotLabel:'Phạm vi pilot nhỏ',designLabel:'Portfolio / Thiết kế tham chiếu',safeguardsLabel:'Kiểm soát cần xác minh',evidenceLabel:'Trạng thái bằng chứng',
    approachTitle:'Từ vấn đề nghiệp vụ đến paid pilot',
    approachIntro:'Anh/chị kiểm soát phạm vi, quyền truy cập dữ liệu và nghiệm thu. Cuộc trao đổi ban đầu không ràng buộc mua dịch vụ.',
    phases:[{title:'Trao đổi miễn phí',detail:'Khoảng 20 phút để hiểu quy trình và xác định có đáng khảo sát sâu hơn không.'},{title:'Khảo sát có phí',detail:'Thống nhất bản đồ quy trình, hợp đồng đầu vào/ra, rủi ro, ca kiểm thử và dự toán.'},{title:'Pilot phạm vi cố định',detail:'Triển khai một luồng trong môi trường thử nghiệm; đo chất lượng và xử lý lỗi theo tiêu chí đã thống nhất.'},{title:'Bàn giao & hỗ trợ',detail:'Đánh giá bằng chứng, tài liệu vận hành và thỏa thuận riêng về triển khai rộng hoặc bảo trì.'}],
    faqTitle:'Câu hỏi thường gặp',
    faq:[{question:'Có phải thay hệ thống đang sử dụng không?',answer:'Không. Trước hết đánh giá CRM, công cụ tài liệu và API hiện có. Chỉ bổ sung thành phần .NET tùy chỉnh khi mang lại giá trị.'},{question:'Tài liệu nhạy cảm có thể giữ trong hạ tầng công ty không?',answer:'Có thể khảo sát phương án chạy nội bộ hoặc hosting được phê duyệt. Cần xác minh phần cứng, model, quyền truy cập và ranh giới dữ liệu trước khi cam kết.'},{question:'Portfolio đã là dự án khách hàng hoàn thành chưa?',answer:'Chưa. Đây là thiết kế đề xuất. Demo chạy được, bằng chứng kiểm thử connector và chất lượng model chỉ được bổ sung sau khi xác minh.'},{question:'Chi phí triển khai thế nào?',answer:'Sau trao đổi miễn phí, Solution4U đề xuất khảo sát có phí hoặc pilot giá cố định theo phạm vi. Công cụ, hosting, usage và phần mở rộng được thống nhất riêng.'}],
    contactTitle:'Chia sẻ công việc đang làm đội ngũ mất thời gian',
    contactIntro:'Mô tả ngắn một quy trình để hai bên xác định có nên trao đổi khảo sát hay không.',
    name:'Họ tên',email:'Email công việc',company:'Công ty / tổ chức', service:'Dịch vụ quan tâm',choose:'Chưa xác định',
    problem:'Hiện đang xử lý thế nào, cần thay đổi điều gì?',
    problemHint:'Ví dụ: lead từ website phải nhập lại vào CRM. Không nhập hồ sơ khách hàng hoặc nội dung mật.',
    volume:'Số lượng ước tính / thời gian mong muốn (không bắt buộc)',volumeHint:'Ví dụ: 100 lead/tháng',
    consent:'Tôi hiểu thông tin dùng để trao đổi yêu cầu này và không gửi hồ sơ mật hoặc dữ liệu cá nhân của người khác.',
    privacy:'Thông tin dữ liệu liên hệ',submit:'Mở email soạn sẵn',incomplete:'Điền các trường bắt buộc và xác nhận lưu ý dữ liệu để chuẩn bị email.',
    mailNote:'Trang chỉ chuẩn bị email trên thiết bị. Anh/chị xem lại và tự gửi trong ứng dụng email. Website chưa nhận form, chưa xác nhận đã nhận email hoặc đặt được lịch.',
    fallback:'Không có ứng dụng email? Sao chép địa chỉ và tự gửi mô tả ngắn:',
    footer:'Tự động hóa nghiệp vụ với phạm vi rõ ràng, kiểm duyệt và tài liệu bàn giao.',
    subject:'Solution4U - đề nghị trao đổi nhu cầu',requestHeading:'Yêu cầu trao đổi nhu cầu',source:'Nguồn'
  }
};
