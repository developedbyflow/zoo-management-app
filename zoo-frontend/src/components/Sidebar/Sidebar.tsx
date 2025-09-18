import { useSidebar } from "./useSidebar";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import type { SidebarProps, NavigationItem } from "./sidebarTypes";

function Sidebar({ isMobileMenuOpen, closeMobileMenu }: SidebarProps) {
  const { user, filteredItems, t } = useSidebar();

  const handleNavClick = () => {
    if (closeMobileMenu) {
      closeMobileMenu();
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen bg-white border-r border-gray-200 fixed left-0 top-16 z-40">
        <nav className="flex-1 px-2 py-4 space-y-1">
          {filteredItems.map((item: NavigationItem) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.url}
                to={item.url}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? "bg-gray-100 text-blue-600"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>
        {user && (
          <div className="mt-auto px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
            <div className="uppercase text-xs tracking-wide">
              {t("users.role")}
            </div>
            <div className="text-sm font-medium">
              {t(`users.${user.role.name.toLowerCase()}`)}
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50"
            onClick={closeMobileMenu}
          />

          {/* Sidebar */}
          <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                🦁 {t("auth.loginTitle")}
              </h2>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 px-2 py-4 space-y-1">
              {filteredItems.map((item: NavigationItem) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.url}
                    to={item.url}
                    onClick={handleNavClick}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-3 rounded-md transition-colors ${
                        isActive
                          ? "bg-gray-100 text-blue-600"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                      }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-base">{item.title}</span>
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;
