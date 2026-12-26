import { SupportedLanguage } from './languages';

export interface Translations {
  seo: {
    siteName: string;
    siteTitle: string;
    siteDescription: string;
    siteKeywords: string;
    homeTitle: string;
    homeDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    howItWorksTitle: string;
    howItWorksDesc: string;
    sellerGuideTitle: string;
    sellerGuideDesc: string;
    sellersTitle: string;
    sellersDesc: string;
    guidesTitle: string;
    guidesDesc: string;
    affiliateTitle: string;
    affiliateDesc: string;
    privacyTitle: string;
    privacyDesc: string;
    termsTitle: string;
    termsDesc: string;
    searchTitle: string;
    searchDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  nav: {
    home: string;
    search: string;
    searchPlaceholder: string;
    cart: string;
    wishlist: string;
    account: string;
    login: string;
    register: string;
    sellerAuth: string;
    sellerDashboard: string;
    admin: string;
    logout: string;
    myOrders: string;
    accountManage: string;
    guides: string;
    sellers: string;
    affiliate: string;
    explore: string;
    sellDocs: string;
    telegramGroup: string;
    telegramCommunity: string;
    popularSearches: string;
    menu: string;
  };
  hero: {
    badge: string;
    titleMain: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    searchButton: string;
    exploreCta: string;
    sellCta: string;
    affiliateCta: string;
    popularTags: string;
    statProducts: string;
    statSellers: string;
    statDownloads: string;
    guaranteePreview: string;
    guaranteePayment: string;
  };
  home: {
    newlyUpdated: string;
    latestProducts: string;
    noLatestProducts: string;
    mostDownloaded: string;
    hotThisWeek: string;
    viewLeaderboard: string;
    trustedCreators: string;
    featuredSellers: string;
    allSellers: string;
    featuredTopics: string;
    productCategories: string;
    exploreAll: string;
    exploreAllCategories: string;
    productsCount: string;
    popularTagsTitle: string;
    popularTagsHint: string;
    whyChoosePrefix: string;
    whyChooseSubtitle: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  features: {
    diverseTitle: string;
    diverseDesc: string;
    secureTitle: string;
    secureDesc: string;
    fastTitle: string;
    fastDesc: string;
    lowFeeTitle: string;
    lowFeeDesc: string;
    dashboardTitle: string;
    dashboardDesc: string;
    communityTitle: string;
    communityDesc: string;
    globalTitle: string;
    globalDesc: string;
    supportTitle: string;
    supportDesc: string;
  };
  faq: {
    q1: string;
    a1: string;
    q2: string;
    a2: string;
    q3: string;
    a3: string;
    q4: string;
    a4: string;
  };
  trust: {
    instantDelivery: string;
    instantDeliveryDesc: string;
    safePayment: string;
    safePaymentDesc: string;
    qualityVerified: string;
    qualityVerifiedDesc: string;
    support: string;
    supportDesc: string;
    lowFee: string;
    lowFeeDesc: string;
  };
  product: {
    buyNow: string;
    addToCart: string;
    addShort: string;
    freeDownload: string;
    free: string;
    readOnline: string;
    readOnlineFull: string;
    quickView: string;
    viewAndDownload: string;
    preview: string;
    previewTitle: string;
    fullscreen: string;
    readingMode: string;
    format: string;
    rating: string;
    reviews: string;
    downloads: string;
    downloadsShort: string;
    views: string;
    seller: string;
    category: string;
    inStock: string;
    description: string;
    relatedProducts: string;
    sameCategoryProducts: string;
    customerReviews: string;
    noReviewsYet: string;
    verifiedPurchase: string;
    price: string;
    newListing: string;
    viewMore: string;
    viewFullDetails: string;
    driveFolder: string;
    documentType: string;
    viewInside: string;
    waitSeconds: string;
    downloadNow: string;
    freeDownloadAfter: string;
    readyToDownload: string;
    waitHint: string;
    missingDownloadLink: string;
    missingDownloadLinkDesc: string;
  };
  store: {
    sellerNotFound: string;
    sellerNotFoundDesc: string;
    viewAllSellers: string;
    trustedShop: string;
    joinedSince: string;
    verified: string;
    statProducts: string;
    statAvgRating: string;
    statDownloads: string;
    statViews: string;
    storeTagsTitle: string;
    tagsCount: string;
    clearTagFilter: string;
    all: string;
    moreTags: string;
    collapse: string;
    filteringByTag: string;
    viewTagSitewide: string;
    productsOf: string;
    searchInStore: string;
    clearSearch: string;
    sortLabel: string;
    sortPopular: string;
    sortNewest: string;
    sortRating: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    emptyStoreTitle: string;
    emptyStoreDesc: string;
    exploreOtherDocs: string;
    noMatchingDocsTitle: string;
    noMatchingDocsTagDesc: string;
    noMatchingDocsSearchDesc: string;
    viewAllStoreProducts: string;
    sellersPageBadge: string;
    sellersPageTitle: string;
    sellersPageSubtitle: string;
    sellersCount: string;
    noSellersTitle: string;
    noSellersDesc: string;
    whyBuyFromSellers: string;
    safeSecurityTitle: string;
    safeSecurityDesc: string;
    instantDeliveryTitle: string;
    instantDeliveryDesc: string;
    verifiedQualityTitle: string;
    verifiedQualityDesc: string;
    productsShort: string;
  };
  tag: {
    titlePrefix: string;
    relatedTags: string;
    noProductsTitle: string;
    noProductsDesc: string;
    productsFound: string;
  };
  footer: {
    companyDesc: string;
    quickLinks: string;
    topCategories: string;
    contact: string;
    aboutUs: string;
    howItWorks: string;
    guidesAndTips: string;
    sellerGuide: string;
    affiliateProgram: string;
    topSellers: string;
    privacyPolicy: string;
    termsOfService: string;
    allRightsReserved: string;
    language: string;
    location: string;
    copyrightTitle: string;
    copyrightBodyPrefix: string;
    copyrightBodySuffix: string;
    copyrightTermsPrefix: string;
  };
  categories: Record<string, string>;
  status: Record<string, string>;
  docLang: Record<string, string>;
  states: {
    notFoundHeading: string;
    notFoundBody: string;
    searchProducts: string;
    goBack: string;
    youMayBeInterested: string;
    errorDefaultTitle: string;
    errorDefaultDesc: string;
    retry: string;
    emptyDefaultTitle: string;
    emptyDefaultDesc: string;
  };
  common: {
    viewAll: string;
    viewDetails: string;
    backToHome: string;
    filter: string;
    sort: string;
    loading: string;
    error: string;
    noData: string;
    prev: string;
    next: string;
    pageOf: string;
    close: string;
    clearFilters: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  vi: {
    seo: {
      siteName: "Salemylink.com",
      siteTitle: "Salemylink – Marketplace sản phẩm Digital Việt Nam",
      siteDescription:
        "Marketplace sản phẩm digital Việt Nam. Mua bán ebook, tài liệu, khóa học qua Google Drive an toàn, nhanh chóng.",
      siteKeywords:
        "bán sản phẩm digital, ebook việt nam, tài liệu digital, khóa học online, google drive, thương mại điện tử, marketplace digital, bán tài liệu online",
      homeTitle: "Salemylink – Mua bán tài liệu số, ebook, khóa học",
      homeDesc:
        "Marketplace mua bán tài liệu số, ebook, khóa học online qua Google Drive. Giao dịch an toàn, tải xuống ngay sau khi thanh toán.",
      aboutTitle: "Về Salemylink – Marketplace tài liệu số Việt Nam",
      aboutDesc:
        "Tìm hiểu về Salemylink: nền tảng mua bán ebook, tài liệu, khóa học qua Google Drive an toàn cho người Việt.",
      howItWorksTitle: "Cách thức hoạt động – Salemylink",
      howItWorksDesc:
        "Hướng dẫn chi tiết quy trình mua và bán sản phẩm số trên Salemylink nhanh chóng, tiện lợi qua Google Drive.",
      sellerGuideTitle: "Hướng dẫn bán hàng – Salemylink",
      sellerGuideDesc:
        "Hướng dẫn tạo tài khoản, đăng bán sản phẩm và kiếm tiền hoa hồng chỉ 5% trên Salemylink.",
      sellersTitle: "Top Người bán uy tín – Salemylink",
      sellersDesc:
        "Khám phá danh sách các nhà sáng tạo nội dung, giảng viên và người bán sản phẩm số uy tín hàng đầu trên Salemylink.",
      guidesTitle: "Cẩm nang học tập & Kỹ năng số – Salemylink",
      guidesDesc:
        "Tổng hợp hướng dẫn học tập, luyện thi IELTS, cẩm nang y khoa, viết luận văn và chia sẻ kiến thức số hữu ích.",
      affiliateTitle: "Chương trình Tiếp thị liên kết (Affiliate) – Salemylink",
      affiliateDesc:
        "Kiếm hoa hồng 5% trên mỗi đơn hàng thành công khi giới thiệu sản phẩm số tại Salemylink.",
      privacyTitle: "Chính sách bảo mật – Salemylink",
      privacyDesc:
        "Cam kết bảo vệ dữ liệu cá nhân, thông tin thanh toán và quyền riêng tư của khách hàng tại Salemylink.",
      termsTitle: "Điều khoản dịch vụ – Salemylink",
      termsDesc:
        "Điều khoản và quy định sử dụng nền tảng thương mại điện tử sản phẩm số Salemylink.",
      searchTitle: "Tìm kiếm sản phẩm số – Salemylink",
      searchDesc:
        "Tìm kiếm hàng ngàn ebook, tài liệu, giáo trình, khóa học, source code và template số tại Salemylink.",
      notFoundTitle: "Trang không tìm thấy - Lỗi 404",
      notFoundDesc:
        "Trang bạn tìm kiếm không tồn tại hoặc đã bị di chuyển. Khám phá các trang phổ biến hoặc tìm kiếm sản phẩm digital trên Salemylink.com.",
    },
    nav: {
      home: "Trang chủ",
      search: "Tìm kiếm",
      searchPlaceholder: "Tìm tài liệu, ebook...",
      cart: "Giỏ hàng",
      wishlist: "Yêu thích",
      account: "Tài khoản",
      login: "Đăng nhập",
      register: "Đăng ký",
      sellerAuth: "Trở thành người bán",
      sellerDashboard: "Dashboard bán hàng",
      admin: "Quản trị hệ thống",
      logout: "Đăng xuất",
      myOrders: "Đơn hàng của tôi",
      accountManage: "Quản lý tài khoản",
      guides: "Cẩm nang",
      sellers: "Người bán",
      affiliate: "Affiliate",
      explore: "Khám phá",
      sellDocs: "Đăng bán",
      telegramGroup: "Group Telegram",
      telegramCommunity: "Cộng đồng Telegram",
      popularSearches: "Tìm kiếm phổ biến",
      menu: "Menu",
    },
    hero: {
      badge: "Marketplace tài liệu số qua Google Drive",
      titleMain: "Tìm kiếm & đọc tài liệu số, ebook,",
      titleHighlight: "khóa học online",
      titleSuffix: "giao tức thì",
      subtitle:
        "Khám phá tài liệu học tập, đề thi, source code và template chất lượng từ cộng đồng tác giả Việt Nam. Xem trước nội dung, thanh toán PayOS và nhận link Google Drive ngay.",
      searchButton: "Tìm kiếm",
      exploreCta: "Khám phá tài liệu",
      sellCta: "Đăng bán",
      affiliateCta: "Affiliate 5%",
      popularTags: "Xu hướng tìm kiếm:",
      statProducts: "Tài liệu số",
      statSellers: "Người bán",
      statDownloads: "Lượt tải",
      guaranteePreview: "Xem trước & mô tả chi tiết",
      guaranteePayment: "Thanh toán PayOS tự động",
    },
    home: {
      newlyUpdated: "Mới cập nhật",
      latestProducts: "Sản phẩm mới",
      noLatestProducts: "Chưa có sản phẩm mới nào",
      mostDownloaded: "Tải nhiều nhất",
      hotThisWeek: "Hot tuần này",
      viewLeaderboard: "Xem bảng xếp hạng",
      trustedCreators: "Tác giả & Shop uy tín",
      featuredSellers: "Người bán nổi bật",
      allSellers: "Tất cả người bán",
      featuredTopics: "Chủ đề nổi bật",
      productCategories: "Danh mục sản phẩm",
      exploreAll: "Khám phá tất cả",
      exploreAllCategories: "Khám phá tất cả danh mục",
      productsCount: "{count} sản phẩm",
      popularTagsTitle: "Từ khóa & Tags phổ biến",
      popularTagsHint: "Chạm vào từ khóa để lọc nhanh",
      whyChoosePrefix: "Tại sao chọn",
      whyChooseSubtitle: "Nền tảng toàn diện giúp bạn tìm kiếm, đọc và kinh doanh tài liệu số hiệu quả",
      faqTitle: "Câu hỏi thường gặp",
      faqSubtitle: "Giải đáp nhanh về mua bán tài liệu số trên Salemylink",
    },
    features: {
      diverseTitle: "Sản phẩm đa dạng",
      diverseDesc: "Từ tài liệu, ebook, khóa học đến template và nhiều hơn nữa",
      secureTitle: "Bảo mật tuyệt đối",
      secureDesc: "Link Google Drive an toàn, bảo vệ quyền lợi tác giả",
      fastTitle: "Giao dịch nhanh chóng",
      fastDesc: "Thanh toán và nhận sản phẩm trong tích tắc",
      lowFeeTitle: "Hoa hồng thấp",
      lowFeeDesc: "Chỉ 5% phí dịch vụ, giữ lại 95% doanh thu của bạn",
      dashboardTitle: "Dashboard thông minh",
      dashboardDesc: "Theo dõi doanh số, đơn hàng và khách hàng chi tiết",
      communityTitle: "Cộng đồng lớn",
      communityDesc: "Kết nối với hàng nghìn người bán khác",
      globalTitle: "Tiếp cận toàn cầu",
      globalDesc: "Bán cho khách hàng đa ngôn ngữ trên toàn thế giới",
      supportTitle: "Hỗ trợ 24/7",
      supportDesc: "Đội ngũ chăm sóc khách hàng chuyên nghiệp",
    },
    faq: {
      q1: "Salemylink.com là gì?",
      a1: "Salemylink.com là nền tảng mua bán sản phẩm digital hàng đầu Việt Nam, kết nối người mua và người bán ebook, tài liệu, khóa học online thông qua Google Drive một cách an toàn và hiệu quả.",
      q2: "Làm thế nào để bán sản phẩm trên Salemylink?",
      a2: "Bạn chỉ cần đăng ký tài khoản người bán, upload sản phẩm lên Google Drive, đặt giá và mô tả. Salemylink sẽ xử lý thanh toán và giao hàng tự động cho bạn.",
      q3: "Hoa hồng của Salemylink là bao nhiêu?",
      a3: "Salemylink chỉ thu hoa hồng từ 5% trên mỗi giao dịch thành công - một trong những mức thấp nhất trên thị trường.",
      q4: "Thanh toán trên Salemylink có an toàn không?",
      a4: "Có, Salemylink sử dụng cổng thanh toán PayOS uy tín, hỗ trợ nhiều phương thức thanh toán như thẻ ngân hàng, chuyển khoản, ví điện tử. Mọi giao dịch đều được mã hóa và bảo mật.",
    },
    trust: {
      instantDelivery: "Giao hàng tức thì",
      instantDeliveryDesc: "Nhận link Google Drive tự động ngay sau khi thanh toán",
      safePayment: "Thanh toán an toàn",
      safePaymentDesc: "Tích hợp cổng thanh toán bảo mật PayOS, QR Ngân hàng",
      qualityVerified: "Kiểm duyệt chất lượng",
      qualityVerifiedDesc: "100% tài liệu và sản phẩm được kiểm duyệt nội dung",
      support: "Hỗ trợ tận tâm 24/7",
      supportDesc: "Đội ngũ CSKH sẵn sàng giải đáp và xử lý mọi thắc mắc",
      lowFee: "Phí bán hàng chỉ 5%",
      lowFeeDesc: "Mức chiết khấu hấp dẫn nhất thị trường cho nhà sáng tạo",
    },
    product: {
      buyNow: "Mua ngay",
      addToCart: "Thêm giỏ",
      addShort: "Thêm",
      freeDownload: "Tải miễn phí",
      free: "Miễn phí",
      readOnline: "Đọc online",
      readOnlineFull: "Đọc trực tuyến (Toàn màn hình)",
      quickView: "Xem nhanh",
      viewAndDownload: "Xem & tải",
      preview: "Xem trước",
      previewTitle: "Xem trước tài liệu",
      fullscreen: "Toàn màn hình",
      readingMode: "Chế độ đọc",
      format: "Định dạng",
      rating: "Đánh giá",
      reviews: "đánh giá",
      downloads: "lượt tải",
      downloadsShort: "tải",
      views: "lượt xem",
      seller: "Người bán",
      category: "Danh mục",
      inStock: "Còn hàng",
      description: "Mô tả sản phẩm",
      relatedProducts: "Sản phẩm liên quan",
      sameCategoryProducts: "Sản phẩm cùng danh mục",
      customerReviews: "Đánh giá từ người mua",
      noReviewsYet: "Chưa có đánh giá nào cho sản phẩm này.",
      verifiedPurchase: "Đã mua hàng",
      price: "Giá",
      newListing: "Mới đăng",
      viewMore: "Xem thêm",
      viewFullDetails: "Xem chi tiết đầy đủ",
      driveFolder: "Thư mục Google Drive",
      documentType: "Tài liệu {format}",
      viewInside: "Xem chi tiết bên trong",
      waitSeconds: "Vui lòng chờ {seconds}s",
      downloadNow: "Tải tài liệu ngay",
      freeDownloadAfter: "Tải miễn phí sau {seconds}s",
      readyToDownload: "Đã sẵn sàng tải xuống.",
      waitHint: "Hết {seconds} giây, bấm lại để mở link tải.",
      missingDownloadLink: "Thiếu link tải",
      missingDownloadLinkDesc: "Tài liệu miễn phí này hiện chưa có link tải hợp lệ",
    },
    store: {
      sellerNotFound: "Không tìm thấy người bán",
      sellerNotFoundDesc: "Gian hàng này không tồn tại hoặc không còn hoạt động trên Salemylink.",
      viewAllSellers: "Xem tất cả người bán",
      trustedShop: "Shop uy tín",
      joinedSince: "Tham gia từ {date}",
      verified: "Đã xác minh",
      statProducts: "Sản phẩm",
      statAvgRating: "Đánh giá TB",
      statDownloads: "Lượt tải",
      statViews: "Lượt xem",
      storeTagsTitle: "Chủ đề & Tags của cửa hàng",
      tagsCount: "{count} tag",
      clearTagFilter: "Bỏ lọc tag",
      all: "Tất cả",
      moreTags: "+{count} tag khác",
      collapse: "Thu gọn",
      filteringByTag: "Đang xem {count} tài liệu có tag #{tag} trong cửa hàng này.",
      viewTagSitewide: "Xem thêm #{tag} trên toàn sàn",
      productsOf: "Sản phẩm của {name}",
      searchInStore: "Tìm tài liệu trong cửa hàng...",
      clearSearch: "Xóa từ khóa tìm kiếm",
      sortLabel: "Sắp xếp sản phẩm",
      sortPopular: "Tải nhiều nhất",
      sortNewest: "Mới nhất",
      sortRating: "Đánh giá cao",
      sortPriceAsc: "Giá thấp đến cao",
      sortPriceDesc: "Giá cao đến thấp",
      emptyStoreTitle: "Gian hàng chưa có sản phẩm nào",
      emptyStoreDesc: "Người bán hiện chưa đăng bán tài liệu công khai nào.",
      exploreOtherDocs: "Khám phá tài liệu khác",
      noMatchingDocsTitle: "Không tìm thấy tài liệu phù hợp",
      noMatchingDocsTagDesc: "Không có tài liệu nào khớp với tag #{tag} trong cửa hàng này.",
      noMatchingDocsSearchDesc: "Không có tài liệu nào khớp với từ khóa \"{query}\" trong cửa hàng này.",
      viewAllStoreProducts: "Xem tất cả sản phẩm của cửa hàng",
      sellersPageBadge: "Cộng đồng tác giả & Shop uy tín",
      sellersPageTitle: "Người bán trên Salemylink",
      sellersPageSubtitle: "Khám phá các người bán chất lượng với kho tài liệu, ebook, template được cộng đồng đánh giá cao.",
      sellersCount: "{count} người bán",
      noSellersTitle: "Chưa có người bán nào trên nền tảng",
      noSellersDesc: "Hãy quay lại sau để khám phá các người bán nổi bật.",
      whyBuyFromSellers: "Tại sao nên mua từ người bán trên Salemylink?",
      safeSecurityTitle: "An toàn & Bảo mật",
      safeSecurityDesc: "Thanh toán qua cổng PayOS uy tín, bảo vệ thông tin khách hàng.",
      instantDeliveryTitle: "Giao hàng tức thì",
      instantDeliveryDesc: "Nhận link Google Drive ngay lập tức sau khi thanh toán thành công.",
      verifiedQualityTitle: "Chất lượng kiểm chứng",
      verifiedQualityDesc: "Đánh giá minh bạch từ người mua thực tế giúp bạn chọn tài liệu chuẩn.",
      productsShort: "{count} SP",
    },
    tag: {
      titlePrefix: "Tài liệu tag",
      relatedTags: "Tags liên quan",
      noProductsTitle: "Chưa có sản phẩm cho tag này",
      noProductsDesc: "Hiện chưa có tài liệu nào gắn tag #{tag}. Bạn có thể khám phá các chủ đề khác.",
      productsFound: "{count} tài liệu",
    },
    footer: {
      companyDesc:
        "Nền tảng thương mại điện tử hàng đầu cho sản phẩm digital tại Việt Nam. Kết nối người mua và người bán một cách an toàn, nhanh chóng.",
      quickLinks: "Liên kết nhanh",
      topCategories: "Danh mục nổi bật",
      contact: "Liên hệ & Hỗ trợ",
      aboutUs: "Về chúng tôi",
      howItWorks: "Cách thức hoạt động",
      guidesAndTips: "Cẩm nang & Hướng dẫn",
      sellerGuide: "Hướng dẫn bán hàng",
      affiliateProgram: "Affiliate - Kiếm 5% hoa hồng",
      topSellers: "Top Người bán uy tín",
      privacyPolicy: "Chính sách bảo mật",
      termsOfService: "Điều khoản sử dụng",
      allRightsReserved: "Salemylink.com. Nền tảng chia sẻ và mua bán sản phẩm digital hàng đầu Việt Nam.",
      language: "Ngôn ngữ",
      location: "Hà Nội, Việt Nam",
      copyrightTitle: "Cảnh báo bản quyền & Miễn trừ trách nhiệm (DMCA)",
      copyrightBodyPrefix:
        "Salemylink.com là nền tảng trung gian kết nối người mua và người bán tài liệu số. Mọi tài liệu, ebook, khóa học được đăng tải bởi người bán và người bán chịu hoàn toàn trách nhiệm pháp lý về bản quyền nội dung. Nghiêm cấm đăng tải, sao chép hoặc phân phối lại trái phép các tác phẩm có bản quyền. Nếu bạn là chủ sở hữu bản quyền và phát hiện nội dung vi phạm, vui lòng gửi thông báo về",
      copyrightBodySuffix: "để chúng tôi xác minh và gỡ bỏ trong vòng 24–48 giờ.",
      copyrightTermsPrefix: "Xem thêm tại",
    },
    categories: {
      "tai-lieu-hoc-tap": "Tài liệu học tập",
      "template-thiet-ke": "Template & Thiết kế",
      "phan-mem-ung-dung": "Phần mềm & Ứng dụng",
      "khoa-hoc-online": "Khóa học Online",
      "ebook-sach": "Ebook - Sách",
      "ebook-tai-lieu": "Ebook & Tài liệu",
      "am-nhac-audio": "Âm nhạc & Audio",
      "audio-music": "Âm thanh & Nhạc",
      "video-animation": "Video & Animation",
      "video-phim": "Video & Phim",
      "game-entertainment": "Game & Giải trí",
      "template-design": "Template & Design",
      "source-code": "Source Code",
      "bao-cao-luan-van": "Báo cáo & Luận văn",
      "slide-presentation": "Slide & Thuyết trình",
    },
    status: {
      active: "Đang mở bán",
      draft: "Bản nháp",
      deleted: "Đã xóa",
      pending: "Chờ xử lý",
      paid: "Đã thanh toán",
      completed: "Hoàn thành",
      cancelled: "Đã hủy",
      failed: "Thất bại",
      approved: "Đã duyệt",
      rejected: "Từ chối",
    },
    docLang: {
      vi: "Tiếng Việt",
      en: "Tiếng Anh",
      zh: "Tiếng Trung",
      es: "Tiếng Tây Ban Nha",
      bilingual: "Song ngữ",
      other: "Khác",
    },
    states: {
      notFoundHeading: "Không tìm thấy trang",
      notFoundBody: "Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển. Vui lòng kiểm tra lại đường dẫn hoặc quay về trang chủ.",
      searchProducts: "Tìm kiếm sản phẩm",
      goBack: "Quay lại",
      youMayBeInterested: "Bạn có thể quan tâm",
      errorDefaultTitle: "Đã có lỗi xảy ra",
      errorDefaultDesc: "Không thể tải dữ liệu lúc này. Vui lòng thử lại sau.",
      retry: "Thử lại",
      emptyDefaultTitle: "Không tìm thấy kết quả",
      emptyDefaultDesc: "Hãy thử thay đổi bộ lọc hoặc quay lại sau.",
    },
    common: {
      viewAll: "Xem tất cả",
      viewDetails: "Xem chi tiết",
      backToHome: "Về trang chủ",
      filter: "Bộ lọc",
      sort: "Sắp xếp",
      loading: "Đang tải...",
      error: "Đã có lỗi xảy ra",
      noData: "Không tìm thấy dữ liệu",
      prev: "Trước",
      next: "Sau",
      pageOf: "Trang {page} / {total}",
      close: "Đóng",
      clearFilters: "Xóa bộ lọc",
    },
  },

  en: {
    seo: {
      siteName: "Salemylink.com",
      siteTitle: "Salemylink – Leading Digital Products Marketplace",
      siteDescription:
        "Vietnam's premier digital products marketplace. Buy and sell ebooks, study materials, courses via Google Drive safely and fast.",
      siteKeywords:
        "sell digital products, digital ebooks, study materials, online courses, google drive, digital marketplace, buy digital files",
      homeTitle: "Salemylink – Buy & Sell Digital Goods, Ebooks, Courses",
      homeDesc:
        "Premier marketplace for digital documents, ebooks, online courses delivered via Google Drive. Secure checkout and instant delivery.",
      aboutTitle: "About Salemylink – Leading Digital Goods Marketplace",
      aboutDesc:
        "Learn about Salemylink: the trusted platform for buying and selling digital files, ebooks, and courses via Google Drive.",
      howItWorksTitle: "How It Works – Salemylink",
      howItWorksDesc:
        "Step-by-step guide on how to buy and sell digital products on Salemylink quickly and securely via Google Drive.",
      sellerGuideTitle: "Seller Guide – Salemylink",
      sellerGuideDesc:
        "Discover how to create a seller account, list digital products, and earn with only 5% platform fee on Salemylink.",
      sellersTitle: "Top Verified Sellers – Salemylink",
      sellersDesc:
        "Explore top creators, educators, and verified digital product sellers on Salemylink.",
      guidesTitle: "Learning Guides & Digital Skills – Salemylink",
      guidesDesc:
        "Curated guides on IELTS preparation, medical notes, thesis writing, and valuable digital knowledge.",
      affiliateTitle: "Affiliate Program – Salemylink",
      affiliateDesc:
        "Earn 5% commission on every successful referral for digital products on Salemylink.",
      privacyTitle: "Privacy Policy – Salemylink",
      privacyDesc:
        "Commitment to protecting personal data, payment information, and customer privacy on Salemylink.",
      termsTitle: "Terms of Service – Salemylink",
      termsDesc:
        "Terms and conditions for using Salemylink digital products marketplace platform.",
      searchTitle: "Search Digital Products – Salemylink",
      searchDesc:
        "Search thousands of ebooks, documents, study materials, courses, source code, and design templates on Salemylink.",
      notFoundTitle: "Page Not Found - 404 Error",
      notFoundDesc:
        "The page you are looking for does not exist or has been moved. Explore popular pages or search digital products on Salemylink.com.",
    },
    nav: {
      home: "Home",
      search: "Search",
      searchPlaceholder: "Search docs, ebooks...",
      cart: "Cart",
      wishlist: "Wishlist",
      account: "Account",
      login: "Sign In",
      register: "Sign Up",
      sellerAuth: "Become a Seller",
      sellerDashboard: "Seller Dashboard",
      admin: "Admin Center",
      logout: "Sign Out",
      myOrders: "My Orders",
      accountManage: "Manage Account",
      guides: "Guides",
      sellers: "Sellers",
      affiliate: "Affiliate",
      explore: "Explore",
      sellDocs: "Sell Docs",
      telegramGroup: "Telegram Group",
      telegramCommunity: "Telegram Community",
      popularSearches: "Popular searches",
      menu: "Menu",
    },
    hero: {
      badge: "Digital Documents Marketplace via Google Drive",
      titleMain: "Search & read digital docs, ebooks,",
      titleHighlight: "online courses",
      titleSuffix: "delivered instantly",
      subtitle:
        "Discover curated study guides, exam papers, source code, and templates from verified creators. Preview content, pay securely via PayOS, and get your Google Drive link instantly.",
      searchButton: "Search",
      exploreCta: "Explore Docs",
      sellCta: "Start Selling",
      affiliateCta: "Affiliate 5%",
      popularTags: "Trending Searches:",
      statProducts: "Digital Docs",
      statSellers: "Sellers",
      statDownloads: "Downloads",
      guaranteePreview: "Preview & detailed descriptions",
      guaranteePayment: "Automated PayOS checkout",
    },
    home: {
      newlyUpdated: "Just Added",
      latestProducts: "Latest Products",
      noLatestProducts: "No new products yet",
      mostDownloaded: "Most Downloaded",
      hotThisWeek: "Trending This Week",
      viewLeaderboard: "View Leaderboard",
      trustedCreators: "Verified Creators & Shops",
      featuredSellers: "Featured Sellers",
      allSellers: "All Sellers",
      featuredTopics: "Featured Topics",
      productCategories: "Product Categories",
      exploreAll: "Explore All",
      exploreAllCategories: "Explore All Categories",
      productsCount: "{count} products",
      popularTagsTitle: "Popular Keywords & Tags",
      popularTagsHint: "Tap a tag to filter quickly",
      whyChoosePrefix: "Why choose",
      whyChooseSubtitle: "An all-in-one platform to discover, read, and monetize digital documents effectively",
      faqTitle: "Frequently Asked Questions",
      faqSubtitle: "Quick answers about buying and selling digital goods on Salemylink",
    },
    features: {
      diverseTitle: "Diverse Catalog",
      diverseDesc: "From study docs, ebooks, and courses to templates, code, and more",
      secureTitle: "Top Security",
      secureDesc: "Protected Google Drive links safeguarding creator copyrights",
      fastTitle: "Instant Transactions",
      fastDesc: "Complete checkout and receive your files in seconds",
      lowFeeTitle: "Low Commission",
      lowFeeDesc: "Only 5% service fee — you keep 95% of every sale",
      dashboardTitle: "Smart Dashboard",
      dashboardDesc: "Track sales, orders, and customer insights in detail",
      communityTitle: "Large Community",
      communityDesc: "Connect with thousands of creators and learners",
      globalTitle: "Global Reach",
      globalDesc: "Sell to multilingual customers across the world",
      supportTitle: "24/7 Support",
      supportDesc: "Dedicated support team ready whenever you need help",
    },
    faq: {
      q1: "What is Salemylink.com?",
      a1: "Salemylink.com is a leading digital products marketplace connecting buyers and sellers of ebooks, study documents, and online courses delivered safely via Google Drive.",
      q2: "How do I sell products on Salemylink?",
      a2: "Simply create a seller account, upload your file to Google Drive, set your price and description. Salemylink handles payment and automated delivery for you.",
      q3: "What is Salemylink's commission fee?",
      a3: "Salemylink charges only a 5% commission per completed sale — one of the lowest rates on the market.",
      q4: "Are payments on Salemylink safe?",
      a4: "Yes. Salemylink uses the trusted PayOS payment gateway supporting bank cards, VietQR transfers, and e-wallets with full encryption.",
    },
    trust: {
      instantDelivery: "Instant Delivery",
      instantDeliveryDesc: "Automatic Google Drive link sent immediately after payment",
      safePayment: "Secure Payment",
      safePaymentDesc: "Protected payment gateway with bank transfer & PayOS support",
      qualityVerified: "Verified Quality",
      qualityVerifiedDesc: "100% curated and verified digital content & materials",
      support: "24/7 Dedicated Support",
      supportDesc: "Customer service team ready to assist you anytime",
      lowFee: "Only 5% Seller Fee",
      lowFeeDesc: "Most competitive platform commission for content creators",
    },
    product: {
      buyNow: "Buy Now",
      addToCart: "Add to Cart",
      addShort: "Add",
      freeDownload: "Free Download",
      free: "Free",
      readOnline: "Read Online",
      readOnlineFull: "Read Online (Fullscreen)",
      quickView: "Quick View",
      viewAndDownload: "View & Download",
      preview: "Preview",
      previewTitle: "Document Preview",
      fullscreen: "Fullscreen",
      readingMode: "Reading Mode",
      format: "Format",
      rating: "Rating",
      reviews: "reviews",
      downloads: "downloads",
      downloadsShort: "dl",
      views: "views",
      seller: "Seller",
      category: "Category",
      inStock: "In Stock",
      description: "Product Description",
      relatedProducts: "Related Products",
      sameCategoryProducts: "More in This Category",
      customerReviews: "Customer Reviews",
      noReviewsYet: "No reviews for this product yet.",
      verifiedPurchase: "Verified Buyer",
      price: "Price",
      newListing: "New",
      viewMore: "View More",
      viewFullDetails: "View Full Details",
      driveFolder: "Google Drive Folder",
      documentType: "{format} Document",
      viewInside: "View details inside",
      waitSeconds: "Please wait {seconds}s",
      downloadNow: "Download Now",
      freeDownloadAfter: "Free download in {seconds}s",
      readyToDownload: "Ready to download.",
      waitHint: "After {seconds}s, click again to open the download link.",
      missingDownloadLink: "Missing Download Link",
      missingDownloadLinkDesc: "This free document does not have a valid download link yet.",
    },
    store: {
      sellerNotFound: "Seller Not Found",
      sellerNotFoundDesc: "This store does not exist or is no longer active on Salemylink.",
      viewAllSellers: "View All Sellers",
      trustedShop: "Trusted Shop",
      joinedSince: "Joined {date}",
      verified: "Verified",
      statProducts: "Products",
      statAvgRating: "Avg Rating",
      statDownloads: "Downloads",
      statViews: "Views",
      storeTagsTitle: "Store Topics & Tags",
      tagsCount: "{count} tags",
      clearTagFilter: "Clear tag filter",
      all: "All",
      moreTags: "+{count} more tags",
      collapse: "Collapse",
      filteringByTag: "Showing {count} documents tagged #{tag} in this store.",
      viewTagSitewide: "See more #{tag} across Salemylink",
      productsOf: "Products by {name}",
      searchInStore: "Search inside this store...",
      clearSearch: "Clear search query",
      sortLabel: "Sort products",
      sortPopular: "Most Downloaded",
      sortNewest: "Newest",
      sortRating: "Top Rated",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      emptyStoreTitle: "No products in this store yet",
      emptyStoreDesc: "This seller hasn't published any public documents yet.",
      exploreOtherDocs: "Explore Other Documents",
      noMatchingDocsTitle: "No matching documents found",
      noMatchingDocsTagDesc: "No documents match tag #{tag} in this store.",
      noMatchingDocsSearchDesc: "No documents match \"{query}\" in this store.",
      viewAllStoreProducts: "View All Store Products",
      sellersPageBadge: "Trusted Creators & Shops",
      sellersPageTitle: "Sellers on Salemylink",
      sellersPageSubtitle: "Discover verified creators offering top-rated study materials, ebooks, and templates.",
      sellersCount: "{count} sellers",
      noSellersTitle: "No sellers available yet",
      noSellersDesc: "Please check back soon to discover featured creators.",
      whyBuyFromSellers: "Why buy from sellers on Salemylink?",
      safeSecurityTitle: "Safe & Secure",
      safeSecurityDesc: "Trusted PayOS payment gateway keeping your transactions protected.",
      instantDeliveryTitle: "Instant Delivery",
      instantDeliveryDesc: "Receive your Google Drive link immediately upon payment.",
      verifiedQualityTitle: "Verified Quality",
      verifiedQualityDesc: "Transparent reviews from real buyers help you choose with confidence.",
      productsShort: "{count} items",
    },
    tag: {
      titlePrefix: "Documents tagged",
      relatedTags: "Related Tags",
      noProductsTitle: "No products for this tag yet",
      noProductsDesc: "There are no documents tagged #{tag} yet. Try exploring other topics.",
      productsFound: "{count} documents",
    },
    footer: {
      companyDesc:
        "Leading digital commerce platform in Vietnam. Connecting buyers and creators with safe, fast, and automated transactions.",
      quickLinks: "Quick Links",
      topCategories: "Top Categories",
      contact: "Contact & Support",
      aboutUs: "About Us",
      howItWorks: "How It Works",
      guidesAndTips: "Guides & Articles",
      sellerGuide: "Seller Guide",
      affiliateProgram: "Affiliate - Earn 5% Commission",
      topSellers: "Top Verified Sellers",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      allRightsReserved: "Salemylink.com. Leading digital products marketplace platform in Vietnam.",
      language: "Language",
      location: "Hanoi, Vietnam",
      copyrightTitle: "Copyright Warning & DMCA Disclaimer",
      copyrightBodyPrefix:
        "Salemylink.com is an intermediary marketplace connecting buyers and sellers of digital documents. All ebooks, courses, and materials are uploaded by sellers, who bear full legal responsibility for content copyright. Unauthorized uploading, copying, or redistribution of copyrighted works is strictly prohibited. If you are a copyright owner and find infringing content, please email",
      copyrightBodySuffix: "for verification and removal within 24–48 hours.",
      copyrightTermsPrefix: "Read more in our",
    },
    categories: {
      "tai-lieu-hoc-tap": "Study Materials",
      "template-thiet-ke": "Templates & Design",
      "phan-mem-ung-dung": "Software & Apps",
      "khoa-hoc-online": "Online Courses",
      "ebook-sach": "Ebooks & Books",
      "ebook-tai-lieu": "Ebooks & Documents",
      "am-nhac-audio": "Music & Audio",
      "audio-music": "Audio & Music",
      "video-animation": "Video & Animation",
      "video-phim": "Video & Film",
      "game-entertainment": "Games & Entertainment",
      "template-design": "Templates & Design",
      "source-code": "Source Code",
      "bao-cao-luan-van": "Reports & Theses",
      "slide-presentation": "Slides & Presentations",
    },
    status: {
      active: "Active",
      draft: "Draft",
      deleted: "Deleted",
      pending: "Pending",
      paid: "Paid",
      completed: "Completed",
      cancelled: "Cancelled",
      failed: "Failed",
      approved: "Approved",
      rejected: "Rejected",
    },
    docLang: {
      vi: "Vietnamese",
      en: "English",
      zh: "Chinese",
      es: "Spanish",
      bilingual: "Bilingual",
      other: "Other",
    },
    states: {
      notFoundHeading: "Page Not Found",
      notFoundBody: "The page you are looking for doesn't exist or has been moved. Please check the URL or return to the homepage.",
      searchProducts: "Search Products",
      goBack: "Go Back",
      youMayBeInterested: "You may be interested in",
      errorDefaultTitle: "Something went wrong",
      errorDefaultDesc: "Unable to load data right now. Please try again later.",
      retry: "Try Again",
      emptyDefaultTitle: "No results found",
      emptyDefaultDesc: "Try adjusting your filters or check back later.",
    },
    common: {
      viewAll: "View All",
      viewDetails: "View Details",
      backToHome: "Back to Home",
      filter: "Filter",
      sort: "Sort",
      loading: "Loading...",
      error: "An error occurred",
      noData: "No data found",
      prev: "Previous",
      next: "Next",
      pageOf: "Page {page} / {total}",
      close: "Close",
      clearFilters: "Clear Filters",
    },
  },

  zh: {
    seo: {
      siteName: "Salemylink.com",
      siteTitle: "Salemylink – 越南领先数字产品交易平台",
      siteDescription:
        "越南首屈一指的数字产品市场。通过Google Drive安全快捷地买卖电子书、学习资料、在线课程和源码。",
      siteKeywords:
        "出售数字产品, 电子书, 学习资料, 在线课程, 谷歌云端硬盘, 数字市场, 源码模板",
      homeTitle: "Salemylink – 买卖数字资料、电子书、在线课程",
      homeDesc:
        "数字资料、电子书与在线课程交易平台，通过Google Drive全自动交付。安全支付，付款后立即可下载。",
      aboutTitle: "关于 Salemylink – 领先的数字商品交易平台",
      aboutDesc:
        "了解Salemylink：值得信赖的越南数字产品平台，通过Google Drive安全买卖电子书与课程。",
      howItWorksTitle: "运作方式 – Salemylink",
      howItWorksDesc:
        "详细指南：如何在Salemylink上通过Google Drive快速安全地购买与销售数字产品。",
      sellerGuideTitle: "卖家指南 – Salemylink",
      sellerGuideDesc:
        "了解如何注册卖家账户、发布数字产品，仅需5%超低平台手续费即可轻松变现。",
      sellersTitle: "认证优质卖家 – Salemylink",
      sellersDesc:
        "探索Salemylink上顶级创作者、讲师及认证数字内容创作者。",
      guidesTitle: "学习指南与数字技能 – Salemylink",
      guidesDesc:
        "精选雅思备考、医学资料、论文写作与实用数字技能教程。",
      affiliateTitle: "联盟营销推广计划 – Salemylink",
      affiliateDesc:
        "推广Salemylink优质数字产品，每笔成功交易即可获得5%佣金奖励。",
      privacyTitle: "隐私政策 – Salemylink",
      privacyDesc:
        "致力于保护Salemylink用户的个人隐私、交易数据与账户安全。",
      termsTitle: "服务条款 – Salemylink",
      termsDesc:
        "使用Salemylink数字产品电商平台的条款与规范。",
      searchTitle: "搜索数字产品 – Salemylink",
      searchDesc:
        "在Salemylink上搜索数千种优质电子书、学习资料、课程、源码与设计模板。",
      notFoundTitle: "页面未找到 - 404 错误",
      notFoundDesc:
        "您访问的页面不存在或已被移动。请浏览热门页面或在 Salemylink.com 搜索数字资料。",
    },
    nav: {
      home: "首页",
      search: "搜索",
      searchPlaceholder: "搜索资料、电子书...",
      cart: "购物车",
      wishlist: "收藏夹",
      account: "账户",
      login: "登录",
      register: "注册",
      sellerAuth: "成为卖家",
      sellerDashboard: "卖家中心",
      admin: "系统管理",
      logout: "退出登录",
      myOrders: "我的订单",
      accountManage: "账户设置",
      guides: "学习指南",
      sellers: "优质卖家",
      affiliate: "联盟分销",
      explore: "发现",
      sellDocs: "发布资料",
      telegramGroup: "Telegram 群组",
      telegramCommunity: "Telegram 社区",
      popularSearches: "热门搜索",
      menu: "菜单",
    },
    hero: {
      badge: "基于 Google Drive 的数字资料交易平台",
      titleMain: "搜索并阅读数字资料、电子书、",
      titleHighlight: "在线课程",
      titleSuffix: "即时交付",
      subtitle:
        "探索优质学习资料、考试真题、源码与设计模板。支持在线预览、PayOS 安全支付，付款后立即获取 Google Drive 链接。",
      searchButton: "搜索",
      exploreCta: "探索资料",
      sellCta: "我要售卖",
      affiliateCta: "联盟 5%",
      popularTags: "热门搜索：",
      statProducts: "数字资料",
      statSellers: "卖家数量",
      statDownloads: "下载次数",
      guaranteePreview: "支持在线预览与详情说明",
      guaranteePayment: "PayOS 自动安全收款",
    },
    home: {
      newlyUpdated: "最新上架",
      latestProducts: "最新产品",
      noLatestProducts: "暂无最新产品",
      mostDownloaded: "最多下载",
      hotThisWeek: "本周热门",
      viewLeaderboard: "查看排行榜",
      trustedCreators: "认证创作者与店铺",
      featuredSellers: "精选卖家",
      allSellers: "全部卖家",
      featuredTopics: "热门主题",
      productCategories: "产品分类",
      exploreAll: "查看全部",
      exploreAllCategories: "探索全部分类",
      productsCount: "{count} 件产品",
      popularTagsTitle: "热门关键词与标签",
      popularTagsHint: "点击标签快速筛选",
      whyChoosePrefix: "为什么选择",
      whyChooseSubtitle: "一站式平台，助您高效查找、阅读和变现数字资料",
      faqTitle: "常见问题",
      faqSubtitle: "快速解答关于在 Salemylink 买卖数字资料的疑问",
    },
    features: {
      diverseTitle: "品类丰富",
      diverseDesc: "涵盖学习资料、电子书、课程、模板与源码等",
      secureTitle: "安全保障",
      secureDesc: "安全可靠的 Google Drive 链接，保护创作者权益",
      fastTitle: "极速交易",
      fastDesc: "支付完成后瞬间获取下载链接",
      lowFeeTitle: "超低佣金",
      lowFeeDesc: "仅收 5% 服务费，保留 95% 销售收入",
      dashboardTitle: "智能后台",
      dashboardDesc: "清晰追踪销售额、订单与客户数据",
      communityTitle: "活跃社区",
      communityDesc: "与数千名优质创作者共同成长",
      globalTitle: "触达全球",
      globalDesc: "面向全球多语言买家销售您的数字作品",
      supportTitle: "24/7 客服支持",
      supportDesc: "专业客服团队随时为您解答",
    },
    faq: {
      q1: "Salemylink.com 是什么？",
      a1: "Salemylink.com 是越南领先的数字产品交易平台，通过 Google Drive 安全高效地连接电子书、学习资料和在线课程的买家与卖家。",
      q2: "如何在 Salemylink 上出售产品？",
      a2: "只需注册卖家账号，将文件上传至 Google Drive，设置价格和简介，Salemylink 将自动处理收款与发货。",
      q3: "Salemylink 的佣金比例是多少？",
      a3: "每笔成功交易仅收取 5% 平台手续费，处于行业极具竞争力的低费率水平。",
      q4: "在 Salemylink 付款安全吗？",
      a4: "非常安全。Salemylink 接入 PayOS 支付网关，支持银行卡、扫码转账与电子钱包，全程加密保护。",
    },
    trust: {
      instantDelivery: "即时极速发货",
      instantDeliveryDesc: "付款后系统自动发送Google Drive下载链接",
      safePayment: "安全可靠支付",
      safePaymentDesc: "多重加密保护，支持PayOS与银行转账",
      qualityVerified: "正品质量审核",
      qualityVerifiedDesc: "100%人工审核数字内容与课件质量",
      support: "24/7全天候支持",
      supportDesc: "专业客服团队随时为您提供解答与协助",
      lowFee: "卖家手续费仅5%",
      lowFeeDesc: "行业极具竞争力的佣金比例，赋能内容创作者",
    },
    product: {
      buyNow: "立即购买",
      addToCart: "加入购物车",
      addShort: "加购",
      freeDownload: "免费下载",
      free: "免费",
      readOnline: "在线阅读",
      readOnlineFull: "在线阅读（全屏）",
      quickView: "快速预览",
      viewAndDownload: "预览并下载",
      preview: "在线预览",
      previewTitle: "文档预览",
      fullscreen: "全屏",
      readingMode: "阅读模式",
      format: "文件格式",
      rating: "评分",
      reviews: "条评价",
      downloads: "次下载",
      downloadsShort: "下载",
      views: "次浏览",
      seller: "创作者",
      category: "分类",
      inStock: "有现货",
      description: "商品详情",
      relatedProducts: "相关推荐",
      sameCategoryProducts: "同类资料推荐",
      customerReviews: "买家真实评价",
      noReviewsYet: "暂无评价。",
      verifiedPurchase: "已购买用户",
      price: "价格",
      newListing: "新上架",
      viewMore: "查看更多",
      viewFullDetails: "查看完整详情",
      driveFolder: "Google Drive 文件夹",
      documentType: "{format} 文档",
      viewInside: "点击查看详情",
      waitSeconds: "请等待 {seconds} 秒",
      downloadNow: "立即下载资料",
      freeDownloadAfter: "{seconds} 秒后免费下载",
      readyToDownload: "已准备好下载。",
      waitHint: "等待 {seconds} 秒后，再次点击打开下载链接。",
      missingDownloadLink: "缺少下载链接",
      missingDownloadLinkDesc: "该免费资料暂未配置有效的下载链接。",
    },
    store: {
      sellerNotFound: "未找到该卖家",
      sellerNotFoundDesc: "该店铺不存在或已停止在 Salemylink 运营。",
      viewAllSellers: "查看全部卖家",
      trustedShop: "认证店铺",
      joinedSince: "加入于 {date}",
      verified: "已认证",
      statProducts: "产品数",
      statAvgRating: "平均评分",
      statDownloads: "下载量",
      statViews: "浏览量",
      storeTagsTitle: "店铺主题与标签",
      tagsCount: "{count} 个标签",
      clearTagFilter: "清除标签筛选",
      all: "全部",
      moreTags: "+{count} 个更多标签",
      collapse: "收起",
      filteringByTag: "当前正在查看本店铺带有 #{tag} 标签的 {count} 份资料。",
      viewTagSitewide: "全站查看更多 #{tag}",
      productsOf: "{name} 的产品",
      searchInStore: "在店铺内搜索资料...",
      clearSearch: "清除搜索关键词",
      sortLabel: "排序方式",
      sortPopular: "下载最多",
      sortNewest: "最新上架",
      sortRating: "评分最高",
      sortPriceAsc: "价格从低到高",
      sortPriceDesc: "价格从高到低",
      emptyStoreTitle: "店铺暂无公开产品",
      emptyStoreDesc: "该卖家尚未发布任何公开数字资料。",
      exploreOtherDocs: "探索其他资料",
      noMatchingDocsTitle: "未找到匹配的资料",
      noMatchingDocsTagDesc: "本店铺暂无匹配标签 #{tag} 的资料。",
      noMatchingDocsSearchDesc: "本店铺暂无匹配关键词“{query}”的资料。",
      viewAllStoreProducts: "查看店铺全部产品",
      sellersPageBadge: "认证创作者与优质店铺",
      sellersPageTitle: "Salemylink 优质卖家",
      sellersPageSubtitle: "发现深受社区好评的优质卖家，获取精选资料、电子书与模板。",
      sellersCount: "{count} 位卖家",
      noSellersTitle: "平台暂无卖家",
      noSellersDesc: "请稍后回来探索更多精选创作者。",
      whyBuyFromSellers: "为什么选择在 Salemylink 购买？",
      safeSecurityTitle: "安全可靠",
      safeSecurityDesc: "接入 PayOS 安全支付网关，保障您的交易信息。",
      instantDeliveryTitle: "即时交付",
      instantDeliveryDesc: "付款成功后立即获取 Google Drive 下载链接。",
      verifiedQualityTitle: "品质保障",
      verifiedQualityDesc: "真实买家透明评价，助您轻松挑选优质资料。",
      productsShort: "{count} 件",
    },
    tag: {
      titlePrefix: "标签资料",
      relatedTags: "相关标签",
      noProductsTitle: "该标签暂无产品",
      noProductsDesc: "目前暂无带有 #{tag} 标签的资料，欢迎探索其他主题。",
      productsFound: "{count} 份资料",
    },
    footer: {
      companyDesc:
        "越南领先的数字产品电子商务平台。安全、快速地连接内容买家与创作者。",
      quickLinks: "快捷导航",
      topCategories: "热门分类",
      contact: "联系与支持",
      aboutUs: "关于我们",
      howItWorks: "交易流程",
      guidesAndTips: "攻略与指南",
      sellerGuide: "开店指南",
      affiliateProgram: "联盟营销 (赚5%佣金)",
      topSellers: "认证卖家",
      privacyPolicy: "隐私政策",
      termsOfService: "使用条款",
      allRightsReserved: "Salemylink.com. 越南领先的数字产品交易平台 版权所有。",
      language: "语言选择",
      location: "越南河内",
      copyrightTitle: "版权声明与免责条款 (DMCA)",
      copyrightBodyPrefix:
        "Salemylink.com 是连接数字资料买家与卖家的中介平台。所有电子书、课程和文档均由卖家自行上传，卖家对其内容版权承担全部法律责任。严禁未经授权上传、复制或传播受版权保护的作品。如您是版权所有者并发现侵权内容，请发送邮件至",
      copyrightBodySuffix: "我们将在 24–48 小时内核实并下架处理。",
      copyrightTermsPrefix: "更多详情请查阅",
    },
    categories: {
      "tai-lieu-hoc-tap": "学习资料",
      "template-thiet-ke": "设计与模板",
      "phan-mem-ung-dung": "软件与应用",
      "khoa-hoc-online": "在线课程",
      "ebook-sach": "电子书与书籍",
      "ebook-tai-lieu": "电子书与文档",
      "am-nhac-audio": "音乐与音频",
      "audio-music": "音频与音乐",
      "video-animation": "视频与动画",
      "video-phim": "视频与影视",
      "game-entertainment": "游戏与娱乐",
      "template-design": "模板与设计",
      "source-code": "源代码",
      "bao-cao-luan-van": "报告与论文",
      "slide-presentation": "演示文稿与 PPT",
    },
    status: {
      active: "销售中",
      draft: "草稿",
      deleted: "已删除",
      pending: "待处理",
      paid: "已支付",
      completed: "已完成",
      cancelled: "已取消",
      failed: "失败",
      approved: "已审核",
      rejected: "已拒绝",
    },
    docLang: {
      vi: "越南语",
      en: "英语",
      zh: "中文",
      es: "西班牙语",
      bilingual: "双语",
      other: "其他",
    },
    states: {
      notFoundHeading: "页面未找到",
      notFoundBody: "您访问的页面不存在或已被移动，请检查链接或返回首页。",
      searchProducts: "搜索产品",
      goBack: "返回上一页",
      youMayBeInterested: "您可能感兴趣",
      errorDefaultTitle: "发生错误",
      errorDefaultDesc: "暂时无法加载数据，请稍后重试。",
      retry: "重试",
      emptyDefaultTitle: "未找到结果",
      emptyDefaultDesc: "请尝试调整筛选条件或稍后再试。",
    },
    common: {
      viewAll: "查看全部",
      viewDetails: "查看详情",
      backToHome: "返回首页",
      filter: "筛选",
      sort: "排序",
      loading: "加载中...",
      error: "发生错误",
      noData: "未找到相关内容",
      prev: "上一页",
      next: "下一页",
      pageOf: "第 {page} / {total} 页",
      close: "关闭",
      clearFilters: "清除筛选",
    },
  },

  es: {
    seo: {
      siteName: "Salemylink.com",
      siteTitle: "Salemylink – Plataforma Líder de Productos Digitales",
      siteDescription:
        "El marketplace de productos digitales líder en Vietnam. Compra y vende ebooks, materiales de estudio y cursos vía Google Drive de forma rápida y segura.",
      siteKeywords:
        "vender productos digitales, ebooks digitales, material de estudio, cursos online, google drive, marketplace digital, comprar archivos",
      homeTitle: "Salemylink – Compra y Vende Bienes Digitales, Ebooks, Cursos",
      homeDesc:
        "Marketplace principal de documentos digitales, ebooks y cursos online entregados vía Google Drive. Pago seguro y entrega inmediata.",
      aboutTitle: "Sobre Salemylink – Plataforma de Productos Digitales",
      aboutDesc:
        "Conoce Salemylink: la plataforma de confianza para comprar y vender archivos digitales, ebooks y cursos vía Google Drive.",
      howItWorksTitle: "Cómo Funciona – Salemylink",
      howItWorksDesc:
        "Guía paso a paso sobre cómo comprar y vender productos digitales en Salemylink de manera rápida y segura.",
      sellerGuideTitle: "Guía para Vendedores – Salemylink",
      sellerGuideDesc:
        "Descubre cómo crear tu cuenta de vendedor, publicar productos digitales y ganar dinero con solo 5% de comisión.",
      sellersTitle: "Mejores Vendedores Verificados – Salemylink",
      sellersDesc:
        "Explora los mejores creadores, educadores y vendedores verificados de contenido digital en Salemylink.",
      guidesTitle: "Guías de Aprendizaje y Habilidades Digitales – Salemylink",
      guidesDesc:
        "Guías seleccionadas sobre preparación de IELTS, notas médicas, redacción de tesis y conocimientos digitales útiles.",
      affiliateTitle: "Programa de Afiliados – Salemylink",
      affiliateDesc:
        "Gana un 5% de comisión en cada venta exitosa referida en Salemylink.",
      privacyTitle: "Política de Privacidad – Salemylink",
      privacyDesc:
        "Compromiso con la protección de datos personales, información de pago y privacidad en Salemylink.",
      termsTitle: "Términos de Servicio – Salemylink",
      termsDesc:
        "Términos y condiciones para el uso de la plataforma de productos digitales Salemylink.",
      searchTitle: "Buscar Productos Digitales – Salemylink",
      searchDesc:
        "Busca entre miles de ebooks, documentos, cursos, código fuente y plantillas en Salemylink.",
      notFoundTitle: "Página no encontrada - Error 404",
      notFoundDesc:
        "La página que buscas no existe o ha sido movida. Explora secciones populares o busca productos digitales en Salemylink.com.",
    },
    nav: {
      home: "Inicio",
      search: "Buscar",
      searchPlaceholder: "Buscar ebooks, guías...",
      cart: "Carrito",
      wishlist: "Favoritos",
      account: "Cuenta",
      login: "Iniciar Sesión",
      register: "Registrarse",
      sellerAuth: "Ser Vendedor",
      sellerDashboard: "Panel de Vendedor",
      admin: "Administración",
      logout: "Cerrar Sesión",
      myOrders: "Mis Pedidos",
      accountManage: "Gestionar Cuenta",
      guides: "Guías",
      sellers: "Vendedores",
      affiliate: "Afiliados",
      explore: "Explorar",
      sellDocs: "Vender",
      telegramGroup: "Grupo de Telegram",
      telegramCommunity: "Comunidad Telegram",
      popularSearches: "Búsquedas populares",
      menu: "Menú",
    },
    hero: {
      badge: "Marketplace de documentos digitales vía Google Drive",
      titleMain: "Busca y lee documentos digitales, ebooks,",
      titleHighlight: "cursos online",
      titleSuffix: "con entrega inmediata",
      subtitle:
        "Descubre materiales de estudio, exámenes, código fuente y plantillas de calidad. Previsualiza el contenido, paga con PayOS y recibe tu enlace de Google Drive al instante.",
      searchButton: "Buscar",
      exploreCta: "Explorar documentos",
      sellCta: "Vender ahora",
      affiliateCta: "Afiliados 5%",
      popularTags: "Búsquedas Populares:",
      statProducts: "Documentos",
      statSellers: "Vendedores",
      statDownloads: "Descargas",
      guaranteePreview: "Vista previa y detalles completos",
      guaranteePayment: "Pago automático con PayOS",
    },
    home: {
      newlyUpdated: "Recién añadidos",
      latestProducts: "Productos nuevos",
      noLatestProducts: "Aún no hay productos nuevos",
      mostDownloaded: "Más descargados",
      hotThisWeek: "Tendencias de la semana",
      viewLeaderboard: "Ver ranking",
      trustedCreators: "Autores y tiendas verificadas",
      featuredSellers: "Vendedores destacados",
      allSellers: "Todos los vendedores",
      featuredTopics: "Temas destacados",
      productCategories: "Categorías de productos",
      exploreAll: "Explorar todo",
      exploreAllCategories: "Explorar todas las categorías",
      productsCount: "{count} productos",
      popularTagsTitle: "Etiquetas y palabras clave populares",
      popularTagsHint: "Toca una etiqueta para filtrar rápido",
      whyChoosePrefix: "¿Por qué elegir",
      whyChooseSubtitle: "Una plataforma integral para encontrar, leer y vender documentos digitales con eficacia",
      faqTitle: "Preguntas frecuentes",
      faqSubtitle: "Respuestas rápidas sobre la compra y venta de bienes digitales en Salemylink",
    },
    features: {
      diverseTitle: "Catálogo diverso",
      diverseDesc: "Desde apuntes, ebooks y cursos hasta plantillas y código",
      secureTitle: "Seguridad total",
      secureDesc: "Enlaces de Google Drive seguros que protegen los derechos de autor",
      fastTitle: "Transacciones rápidas",
      fastDesc: "Paga y recibe tus archivos en segundos",
      lowFeeTitle: "Comisión baja",
      lowFeeDesc: "Solo 5% de tarifa de servicio — conservas el 95% de tus ingresos",
      dashboardTitle: "Panel inteligente",
      dashboardDesc: "Controla ventas, pedidos y clientes en detalle",
      communityTitle: "Gran comunidad",
      communityDesc: "Conecta con miles de creadores y estudiantes",
      globalTitle: "Alcance global",
      globalDesc: "Vende a clientes multilingües en todo el mundo",
      supportTitle: "Soporte 24/7",
      supportDesc: "Equipo de atención profesional siempre disponible",
    },
    faq: {
      q1: "¿Qué es Salemylink.com?",
      a1: "Salemylink.com es una plataforma líder de productos digitales que conecta compradores y vendedores de ebooks, documentos y cursos online entregados de forma segura vía Google Drive.",
      q2: "¿Cómo puedo vender productos en Salemylink?",
      a2: "Solo crea una cuenta de vendedor, sube tu archivo a Google Drive, fija el precio y la descripción. Salemylink gestiona el pago y la entrega automática por ti.",
      q3: "¿Cuál es la comisión de Salemylink?",
      a3: "Salemylink cobra solo un 5% de comisión por cada venta completada, una de las tarifas más bajas del mercado.",
      q4: "¿Son seguros los pagos en Salemylink?",
      a4: "Sí. Salemylink utiliza la pasarela de pago segura PayOS, compatible con tarjetas, transferencias bancarias y billeteras digitales con cifrado completo.",
    },
    trust: {
      instantDelivery: "Entrega Inmediata",
      instantDeliveryDesc: "Enlace de Google Drive generado automáticamente tras el pago",
      safePayment: "Pago 100% Seguro",
      safePaymentDesc: "Pasarela protegida con transferencias bancarias y PayOS",
      qualityVerified: "Calidad Verificada",
      qualityVerifiedDesc: "Contenidos y materiales 100% revisados y verificados",
      support: "Soporte 24/7",
      supportDesc: "Equipo de atención al cliente listo para ayudarte en todo momento",
      lowFee: "Comisión de solo 5%",
      lowFeeDesc: "La tarifa más competitiva del mercado para creadores",
    },
    product: {
      buyNow: "Comprar Ahora",
      addToCart: "Añadir",
      addShort: "Añadir",
      freeDownload: "Descarga Gratis",
      free: "Gratis",
      readOnline: "Leer online",
      readOnlineFull: "Leer online (Pantalla completa)",
      quickView: "Vista rápida",
      viewAndDownload: "Ver y descargar",
      preview: "Vista Previa",
      previewTitle: "Vista previa del documento",
      fullscreen: "Pantalla completa",
      readingMode: "Modo lectura",
      format: "Formato",
      rating: "Calificación",
      reviews: "opiniones",
      downloads: "descargas",
      downloadsShort: "desc.",
      views: "vistas",
      seller: "Vendedor",
      category: "Categoría",
      inStock: "Disponible",
      description: "Descripción del Producto",
      relatedProducts: "Productos Relacionados",
      sameCategoryProducts: "Más en esta categoría",
      customerReviews: "Opiniones de Clientes",
      noReviewsYet: "Aún no hay opiniones para este producto.",
      verifiedPurchase: "Comprador Verificado",
      price: "Precio",
      newListing: "Nuevo",
      viewMore: "Ver más",
      viewFullDetails: "Ver detalles completos",
      driveFolder: "Carpeta de Google Drive",
      documentType: "Documento {format}",
      viewInside: "Ver detalles dentro",
      waitSeconds: "Espera {seconds}s",
      downloadNow: "Descargar ahora",
      freeDownloadAfter: "Descarga gratis en {seconds}s",
      readyToDownload: "Listo para descargar.",
      waitHint: "Tras {seconds}s, haz clic de nuevo para abrir el enlace.",
      missingDownloadLink: "Falta enlace de descarga",
      missingDownloadLinkDesc: "Este documento gratuito aún no tiene un enlace de descarga válido.",
    },
    store: {
      sellerNotFound: "Vendedor no encontrado",
      sellerNotFoundDesc: "Esta tienda no existe o ya no está activa en Salemylink.",
      viewAllSellers: "Ver todos los vendedores",
      trustedShop: "Tienda verificada",
      joinedSince: "Miembro desde {date}",
      verified: "Verificado",
      statProducts: "Productos",
      statAvgRating: "Valoración",
      statDownloads: "Descargas",
      statViews: "Vistas",
      storeTagsTitle: "Temas y etiquetas de la tienda",
      tagsCount: "{count} etiquetas",
      clearTagFilter: "Quitar filtro",
      all: "Todos",
      moreTags: "+{count} etiquetas más",
      collapse: "Contraer",
      filteringByTag: "Mostrando {count} documentos con la etiqueta #{tag} en esta tienda.",
      viewTagSitewide: "Ver más #{tag} en todo el sitio",
      productsOf: "Productos de {name}",
      searchInStore: "Buscar en esta tienda...",
      clearSearch: "Borrar búsqueda",
      sortLabel: "Ordenar productos",
      sortPopular: "Más descargados",
      sortNewest: "Más recientes",
      sortRating: "Mejor valorados",
      sortPriceAsc: "Precio: menor a mayor",
      sortPriceDesc: "Precio: mayor a menor",
      emptyStoreTitle: "Esta tienda aún no tiene productos",
      emptyStoreDesc: "El vendedor aún no ha publicado documentos públicos.",
      exploreOtherDocs: "Explorar otros documentos",
      noMatchingDocsTitle: "No se encontraron documentos",
      noMatchingDocsTagDesc: "No hay documentos que coincidan con la etiqueta #{tag} en esta tienda.",
      noMatchingDocsSearchDesc: "No hay documentos que coincidan con \"{query}\" en esta tienda.",
      viewAllStoreProducts: "Ver todos los productos de la tienda",
      sellersPageBadge: "Autores y tiendas verificadas",
      sellersPageTitle: "Vendedores en Salemylink",
      sellersPageSubtitle: "Descubre vendedores de calidad con colecciones de documentos, ebooks y plantillas bien valoradas.",
      sellersCount: "{count} vendedores",
      noSellersTitle: "Aún no hay vendedores en la plataforma",
      noSellersDesc: "Vuelve pronto para descubrir creadores destacados.",
      whyBuyFromSellers: "¿Por qué comprar a vendedores en Salemylink?",
      safeSecurityTitle: "Seguro y confiable",
      safeSecurityDesc: "Pagos protegidos mediante la pasarela PayOS.",
      instantDeliveryTitle: "Entrega inmediata",
      instantDeliveryDesc: "Recibe tu enlace de Google Drive al instante tras completar el pago.",
      verifiedQualityTitle: "Calidad verificada",
      verifiedQualityDesc: "Reseñas transparentes de compradores reales para elegir con confianza.",
      productsShort: "{count} prod.",
    },
    tag: {
      titlePrefix: "Documentos con etiqueta",
      relatedTags: "Etiquetas relacionadas",
      noProductsTitle: "Aún no hay productos para esta etiqueta",
      noProductsDesc: "Todavía no hay documentos con la etiqueta #{tag}. Explora otros temas.",
      productsFound: "{count} documentos",
    },
    footer: {
      companyDesc:
        "Plataforma líder de comercio digital en Vietnam. Conectando compradores y creadores con transacciones rápidas, seguras y automáticas.",
      quickLinks: "Enlaces Rápidos",
      topCategories: "Categorías Destacadas",
      contact: "Contacto y Soporte",
      aboutUs: "Sobre Nosotros",
      howItWorks: "Cómo Funciona",
      guidesAndTips: "Guías y Consejos",
      sellerGuide: "Guía de Vendedor",
      affiliateProgram: "Afiliados (Gana 5% de Comisión)",
      topSellers: "Vendedores Verificados",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos de Servicio",
      allRightsReserved: "Salemylink.com. Plataforma líder de productos digitales en Vietnam.",
      language: "Idioma",
      location: "Hanói, Vietnam",
      copyrightTitle: "Aviso de Derechos de Autor y Descargo DMCA",
      copyrightBodyPrefix:
        "Salemylink.com es una plataforma intermediaria que conecta compradores y vendedores de documentos digitales. Todos los ebooks, cursos y materiales son subidos por los vendedores, quienes asumen toda responsabilidad legal sobre los derechos de autor. Queda estrictamente prohibido subir, copiar o redistribuir obras protegidas sin autorización. Si eres titular de derechos y detectas contenido infractor, escribe a",
      copyrightBodySuffix: "para verificarlo y retirarlo en 24–48 horas.",
      copyrightTermsPrefix: "Más información en nuestros",
    },
    categories: {
      "tai-lieu-hoc-tap": "Material de estudio",
      "template-thiet-ke": "Plantillas y Diseño",
      "phan-mem-ung-dung": "Software y Apps",
      "khoa-hoc-online": "Cursos Online",
      "ebook-sach": "Ebooks y Libros",
      "ebook-tai-lieu": "Ebooks y Documentos",
      "am-nhac-audio": "Música y Audio",
      "audio-music": "Audio y Música",
      "video-animation": "Video y Animación",
      "video-phim": "Video y Cine",
      "game-entertainment": "Juegos y Entretenimiento",
      "template-design": "Plantillas y Diseño",
      "source-code": "Código Fuente",
      "bao-cao-luan-van": "Informes y Tesis",
      "slide-presentation": "Diapositivas y Presentaciones",
    },
    status: {
      active: "Activo",
      draft: "Borrador",
      deleted: "Eliminado",
      pending: "Pendiente",
      paid: "Pagado",
      completed: "Completado",
      cancelled: "Cancelado",
      failed: "Fallido",
      approved: "Aprobado",
      rejected: "Rechazado",
    },
    docLang: {
      vi: "Vietnamita",
      en: "Inglés",
      zh: "Chino",
      es: "Español",
      bilingual: "Bilingüe",
      other: "Otro",
    },
    states: {
      notFoundHeading: "Página no encontrada",
      notFoundBody: "La página que buscas no existe o ha sido movida. Comprueba la dirección o vuelve al inicio.",
      searchProducts: "Buscar productos",
      goBack: "Volver",
      youMayBeInterested: "Te puede interesar",
      errorDefaultTitle: "Ocurrió un error",
      errorDefaultDesc: "No se pudieron cargar los datos ahora. Inténtalo más tarde.",
      retry: "Reintentar",
      emptyDefaultTitle: "No se encontraron resultados",
      emptyDefaultDesc: "Prueba a cambiar los filtros o vuelve más tarde.",
    },
    common: {
      viewAll: "Ver Todo",
      viewDetails: "Ver Detalles",
      backToHome: "Volver al Inicio",
      filter: "Filtrar",
      sort: "Ordenar",
      loading: "Cargando...",
      error: "Ocurrió un error",
      noData: "No se encontraron datos",
      prev: "Anterior",
      next: "Siguiente",
      pageOf: "Página {page} / {total}",
      close: "Cerrar",
      clearFilters: "Limpiar filtros",
    },
  },
};
