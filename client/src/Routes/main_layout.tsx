import { useTranslation } from "react-i18next";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { Outlet, useLocation } from "react-router";
import { useLayoutEffect } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { DirectionProvider } from "@/components/ui/direction";
import { queryClient } from "@/query_client";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TouchProvider } from "@/components/ui/hyprid-tooltip";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  return children;
};

const MainLayout = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  return (
    <DirectionProvider
      dir={isRTL ? "rtl" : "ltr"}
      direction={isRTL ? "rtl" : "ltr"}
    >
      <QueryClientProvider client={queryClient}>
        <Toaster position="bottom-right" />
        <TooltipProvider>
          <TouchProvider>
            <ReactQueryDevtools initialIsOpen={false} />
            <Wrapper>
              <div className="flex flex-col min-h-screen overflow-x-hidden">
                <Navbar />
                <main className="w-full mx-auto bg-background lg:w-full flex-1 flex flex-col">
                  <Outlet />
                </main>
                <Footer />
              </div>
            </Wrapper>
          </TouchProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </DirectionProvider>
  );
};

export default MainLayout;
