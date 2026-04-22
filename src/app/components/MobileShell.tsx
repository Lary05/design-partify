import { Outlet, useLocation } from "react-router";
import { BottomNav } from "./BottomNav";

// Routes where the bottom nav should be hidden
const NAV_HIDDEN_ROUTES = ["/profile-view"];

export function MobileShell() {
  const { pathname } = useLocation();
  const showNav = !NAV_HIDDEN_ROUTES.includes(pathname);

  return (
    <div
      className="size-full flex items-center justify-center"
      style={{ background: "#040509" }}
    >
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: "390px",
          height: "844px",
          background: "linear-gradient(160deg, #0d1020 0%, #0B0D17 50%, #0a0c18 100%)",
        }}
      >
        {/* Ambient glow — top-left electric blue */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "340px",
            height: "340px",
            top: "-100px",
            left: "-110px",
            background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        {/* Ambient glow — center-right purple */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "280px",
            height: "280px",
            top: "240px",
            right: "-80px",
            background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        {/* Ambient glow — bottom-left green */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "200px",
            height: "200px",
            bottom: "80px",
            left: "-50px",
            background: "radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Page content */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <Outlet />
        </div>

        {/* Shared bottom nav */}
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}