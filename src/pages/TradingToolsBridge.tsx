import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SEO } from '@/components/SEO';
import { 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  FileText, 
  BarChart3, 
  Cpu, 
  Award, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

const FXPRO_PARTNER_URL = 'https://direct-vn.pro/vi/partner/256f5243B';
const SAMPLE_DOWNLOAD_PATH = '/downloads/Checklist-Quan-Ly-Von-Trading-Pro.pdf';

export default function TradingToolsBridge() {
  const [downloadCount, setDownloadCount] = useState(1284);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setDownloadCount(prev => prev + 1);
    const link = document.createElement('a');
    link.href = SAMPLE_DOWNLOAD_PATH;
    link.download = 'Checklist-Quan-Ly-Von-cTrader-FxPro.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePartnerRedirect = () => {
    window.open(FXPRO_PARTNER_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-emerald-500 selection:text-slate-950 font-sans">
      <SEO 
        title="Bộ Công Cụ Giao Dịch cTrader & Checklist Quản Lý Vốn Pro | Salemylink"
        description="Nhận trọn bộ công cụ cTrader tối ưu, checklist quản lý vốn chuẩn Pro và tài liệu thực chiến độc quyền từ Salemylink. Đối tác chính thức FxPro."
        image="https://salemylink.com/images/trading-tools-mockup.jpg"
        url="https://salemylink.com/go/trading-tools"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <span className="text-slate-950 font-black text-base">SL</span>
            </div>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Salemylink
              </span>
              <span className="text-xs text-slate-400 block -mt-1 font-medium">Trading Hub</span>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="hidden sm:inline-flex border-emerald-500/30 text-emerald-400 bg-emerald-500/10 px-3 py-1 font-medium">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 animate-pulse text-emerald-400" />
              FxPro Partner Program
            </Badge>
            <Button 
              onClick={handlePartnerRedirect}
              size="sm" 
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Mở cTrader FxPro
              <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        {/* Glow Backdrops */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/15 via-cyan-500/10 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/4 right-5 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 text-xs sm:text-sm font-medium backdrop-blur-sm shadow-inner">
              <Zap className="w-4 h-4 text-emerald-400 animate-bounce" />
              Dành riêng cho cộng đồng Trader từ Facebook Reels & Group
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Bứt Phá Lợi Nhuận Với{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Bộ Công Cụ cTrader
              </span>{' '}
              & Checklist Quản Lý Vốn Pro
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Chấm dứt tình trạng gồng lỗ và tâm lý bất ổn. Nhận ngay giải pháp khớp lệnh ECN siêu tốc, tính Lot Size chuẩn xác và kỷ luật bảo toàn vốn 1-2% từ FxPro x Salemylink.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button 
                onClick={handlePartnerRedirect}
                size="lg" 
                className="w-full sm:w-auto h-13 px-8 text-base font-bold bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] transition-all cursor-pointer"
              >
                Nhận Bộ Tool & Mở Tài Khoản FxPro
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                onClick={handleDownload}
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto h-13 px-6 text-base font-semibold border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 hover:text-white transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2 text-cyan-400" />
                Tải Checklist Mẫu (PDF Miễn Phí)
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 pt-2 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Miễn phí 100%
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Hơn {downloadCount.toLocaleString()} lượt tải
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Hỗ trợ 24/7
              </span>
            </div>
          </div>

          {/* 3D Mockup Visual Card */}
          <div className="mt-12 relative max-w-4xl mx-auto">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-emerald-500/40 via-cyan-500/20 to-transparent shadow-2xl shadow-emerald-950/60">
              <div className="rounded-xl overflow-hidden bg-slate-900/90 border border-slate-800 backdrop-blur-md">
                <img 
                  src="/images/trading-tools-mockup.jpg" 
                  alt="Mockup 3D Bộ Công Cụ Giao Dịch cTrader & Trading Risk Checklist" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-500"
                  loading="eager"
                />
              </div>
            </div>

            {/* Floating Highlights over Mockup */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">cTrader ECN Engine</h4>
                  <p className="text-xs text-slate-400">Khớp lệnh dưới 14ms, không requote</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">Risk Checklist 5 Bước</h4>
                  <p className="text-xs text-slate-400">Kiểm soát tỷ lệ R:R và bảo toàn vốn</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">Đối Tác FxPro Toàn Cầu</h4>
                  <p className="text-xs text-slate-400">Giấy phép FCA, CySEC, nạp rút tức thì</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Breakdown: cTrader Suite */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-800/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <Badge className="border-cyan-500/30 text-cyan-400 bg-cyan-500/10">Sức Mạnh Nền Tảng</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Tại Sao cTrader Là Lựa Chọn Tối Thượng Cho Trader?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Công nghệ hiện đại vượt bậc so với các nền tảng truyền thống, thiết kế riêng cho scalper và swing trader chuyên nghiệp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-slate-900/80 border-slate-800 hover:border-emerald-500/40 transition-colors shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
                  <Zap className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-100">Khớp Lệnh ECN Cực Đại</CardTitle>
                <CardDescription className="text-slate-400">
                  Độ trễ siêu thấp, khớp lệnh trực tiếp vào sổ lệnh ngân hàng thanh khoản cấp 1, không qua bàn can thiệp (NDD).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Spread từ 0.0 pip tài khoản cTrader</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Tính năng QuickTrade 1-click tức thì</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Độ sâu thị trường Level II chi tiết</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/80 border-slate-800 hover:border-cyan-500/40 transition-colors shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-2">
                  <Cpu className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-100">Tự Động Hóa cBot & Chỉ Báo</CardTitle>
                <CardDescription className="text-slate-400">
                  Hỗ trợ lập trình C# trực tiếp trên nền tảng, backtest đa luồng siêu tốc và copy trading mượt mà.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Thư viện cTrader Automate phong phú</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Quản lý danh mục bot chạy trên đám mây</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Tích hợp cảnh báo Telegram & Email</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/80 border-slate-800 hover:border-blue-500/40 transition-colors shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-2">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg text-slate-100">Quản Trị Rủi Ro Trực Quan</CardTitle>
                <CardDescription className="text-slate-400">
                  Công cụ tính toán số tiền rủi ro ($) và tỷ lệ % ngay trên thanh đặt lệnh trước khi kích hoạt giao dịch.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Kéo thả Stop Loss / Take Profit trực quan</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Bảo vệ lệnh nâng cao (Advanced Protection)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Trailing Stop chạy phía server an toàn</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Checklist Section + Sample Download */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-950/30 via-slate-900/60 to-slate-900/90 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Badge className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10">Tài Liệu Độc Quyền</Badge>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                  Checklist Quản Lý Vốn 5 Bước Chuẩn Pro
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Bộ tài liệu ngắn gọn, thực chiến được chắt lọc để áp dụng trực tiếp trước khi nhấn nút vào bất kỳ vị thế nào:
                </p>

                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">1</div>
                    <p className="text-xs sm:text-sm text-slate-200"><strong className="text-emerald-400">Quy tắc 1-2%:</strong> Không bao giờ rủi ro quá 1-2% tổng vốn tài khoản trên một setup.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">2</div>
                    <p className="text-xs sm:text-sm text-slate-200"><strong className="text-emerald-400">Lot Size tự động:</strong> Xác định khoảng cách Stop Loss trước rồi mới quy ra số Lot.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">3</div>
                    <p className="text-xs sm:text-sm text-slate-200"><strong className="text-emerald-400">Tỷ lệ R:R tối thiểu 1:2:</strong> Chỉ vào lệnh khi tiềm năng lợi nhuận gấp đôi rủi ro.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">4</div>
                    <p className="text-xs sm:text-sm text-slate-200"><strong className="text-emerald-400">Circuit Breaker ngày:</strong> Ngừng giao dịch nếu chạm ngưỡng Drawdown ngày (-3%).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">5</div>
                    <p className="text-xs sm:text-sm text-slate-200"><strong className="text-emerald-400">Ghi chép cTrader History:</strong> Đánh giá hiệu suất và rà soát hành vi sau mỗi phiên.</p>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Button 
                    onClick={handleDownload}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 shadow-lg shadow-emerald-500/20 cursor-pointer"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {downloaded ? 'Đã Tải Thành Công (Tải Lại)' : 'Tải File PDF Ngay'}
                  </Button>
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-cyan-400" /> Bản in chuẩn A4, kèm bảng tra cứu Lot
                  </span>
                </div>
              </div>

              {/* Document Preview Card */}
              <div className="lg:col-span-5">
                <div className="bg-slate-950/80 rounded-xl border border-slate-800 p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-slate-200">Checklist-Quan-Ly-Von-Pro.pdf</span>
                    </div>
                    <Badge variant="secondary" className="text-[10px] bg-slate-800 text-slate-300">PDF Ready</Badge>
                  </div>

                  <div className="space-y-2 text-xs text-slate-400 font-mono bg-slate-900/60 p-3 rounded border border-slate-800/60">
                    <div className="text-emerald-400 font-semibold">[PREVIEW CHECKLIST]</div>
                    <div>» Quy tắc #1: Max Risk = 1.0% Capital</div>
                    <div>» Quy tắc #2: Lot Size = (Capital * Risk%) / (SL * PipVal)</div>
                    <div>» Quy tắc #3: R:R Filter &gt;= 1:2.0</div>
                    <div>» Quy tắc #4: Max Daily DD = 3% (Hard Stop)</div>
                    <div>» Quy tắc #5: No Revenge Trading</div>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center justify-between">
                    <span>Đã sẵn sàng tải về máy</span>
                    <Button 
                      onClick={handleDownload} 
                      size="sm" 
                      variant="ghost" 
                      className="h-7 text-xs text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/20 px-2 cursor-pointer"
                    >
                      Tải ngay
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Offer & Final CTA */}
      <section className="py-16 bg-slate-900/30 border-t border-slate-800/80">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <Badge className="border-cyan-500/30 text-cyan-400 bg-cyan-500/10 px-3 py-1">
            Ưu Đãi Đặc Quyền FxPro Partner
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Nhận Đầy Đủ Bộ Tool & Tham Gia Nhóm Tín Hiệu Vip
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Khi đăng ký tài khoản cTrader qua link đối tác FxPro của Salemylink, bạn sẽ được tự động kích hoạt bộ tiện ích cTrader độc quyền, hoàn phí hoa hồng ưu đãi và vào kênh hỗ trợ giao dịch 1-1.
          </p>

          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border border-emerald-500/30 max-w-2xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Link Đối Tác Chính Thức</div>
                <div className="text-sm text-slate-300 font-medium truncate max-w-xs">
                  direct-vn.pro/vi/partner/256f5243B
                </div>
              </div>
              <Button 
                onClick={handlePartnerRedirect}
                size="lg"
                className="w-full sm:w-auto font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-slate-950 px-8 shadow-lg shadow-emerald-500/25 cursor-pointer"
              >
                Kích Hoạt Tài Khoản Ngay
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          <div className="text-xs text-slate-500 max-w-2xl mx-auto pt-4 leading-relaxed">
            <strong>Cảnh báo rủi ro:</strong> Giao dịch Forex và CFD chứa đựng rủi ro cao đối với nguồn vốn của bạn và có thể dẫn đến tổn thất lớn hơn số vốn ban đầu. Hãy đảm bảo bạn hiểu rõ các rủi ro liên quan và chỉ giao dịch với số tiền bạn có thể chấp nhận mất.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-slate-500 text-xs">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">SL</div>
            <span>© 2026 Salemylink.com. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy-policy" className="hover:text-slate-400 transition-colors">Chính sách bảo mật</a>
            <a href="/terms-of-service" className="hover:text-slate-400 transition-colors">Điều khoản sử dụng</a>
            <a href="/" className="hover:text-slate-400 transition-colors">Về trang chủ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
