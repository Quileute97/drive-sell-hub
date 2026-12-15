import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { getGoogleDrivePreviewUrl } from "@/lib/productAccess";
import { Button } from "@/components/ui/button";
import { SEO, SITE_URL } from "@/components/SEO";
import { ArrowLeft, ShieldAlert, Maximize2, Minimize2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ReadOnline = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!slug) return;
      const { data, error } = await supabase
        .from("products")
        .select("title, google_drive_link, read_only, status")
        .eq("slug", slug)
        .maybeSingle();

      if (error || !data || data.status !== "active") {
        toast({ title: "Không tìm thấy sản phẩm", variant: "destructive" });
        navigate("/");
        return;
      }
      if (!data.read_only) {
        toast({ title: "Sản phẩm không hỗ trợ đọc trực tuyến", variant: "destructive" });
        navigate(`/san-pham/${slug}`);
        return;
      }
      const url = getGoogleDrivePreviewUrl(data.google_drive_link);
      if (!url) {
        toast({ title: "Không có link để xem trước", variant: "destructive" });
        navigate(`/san-pham/${slug}`);
        return;
      }
      setTitle(data.title);
      setPreviewUrl(url);
      setLoading(false);
    };
    load();
  }, [slug, navigate, toast]);

  // Block common download / print / save shortcuts + right click
  useEffect(() => {
    const blockKeys = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u", "j"].includes(k)) {
        e.preventDefault();
        toast({ title: "Chế độ chỉ đọc", description: "Không cho phép tải hoặc in tài liệu." });
      }
    };
    const blockCtx = (e: MouseEvent) => e.preventDefault();
    window.addEventListener("keydown", blockKeys);
    window.addEventListener("contextmenu", blockCtx);
    return () => {
      window.removeEventListener("keydown", blockKeys);
      window.removeEventListener("contextmenu", blockCtx);
    };
  }, [toast]);

  // Track native fullscreen state
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      toast({ title: "Trình duyệt không hỗ trợ toàn màn hình", variant: "destructive" });
    }
  };

  // Auto-enter fullscreen is blocked without a gesture, so hide chrome instead
  useEffect(() => {
    if (loading) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Đang tải trình đọc...
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <SEO
        title={title ? `${title} - Đọc trực tuyến` : "Đọc trực tuyến"}
        description="Đọc tài liệu trực tuyến trên Salemylink."
        url={`${SITE_URL}/read/${slug || ""}`}
        noindex
      />
      <header className="shrink-0 border-b bg-card px-3 py-1.5 sm:px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Button variant="ghost" size="sm" asChild>
            <Link to={`/san-pham/${slug}`}>
              <ArrowLeft className="h-4 w-4 mr-1" />
              Quay lại
            </Link>
          </Button>
          <h1 className="font-semibold truncate">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center text-xs text-muted-foreground gap-1">
            <ShieldAlert className="h-4 w-4" />
            Chế độ chỉ đọc – không hỗ trợ tải xuống
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Thoát toàn màn hình" : "Đọc toàn màn hình"}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 md:mr-1" />
            ) : (
              <Maximize2 className="h-4 w-4 md:mr-1" />
            )}
            <span className="hidden md:inline">
              {isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
            </span>
          </Button>
        </div>
      </header>


      <div className="relative flex-1 select-none" style={{ userSelect: "none" }}>
        {previewUrl && (
          <iframe
            src={previewUrl}
            title={`Đọc trực tuyến ${title}`}
            className="absolute inset-0 block w-full h-full border-0"
            allow=""
            referrerPolicy="no-referrer"
          />
        )}
        {/* Overlay covering Google Drive top-right action bar (download / popout / print) */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 h-14 w-40 bg-background pointer-events-auto"
          style={{ boxShadow: "0 0 0 1px hsl(var(--border))" }}
        />
      </div>
    </div>
  );
};

export default ReadOnline;
