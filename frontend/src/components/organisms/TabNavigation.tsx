import { Fragment } from "react";
import { TabButton } from "../molecules/TabButton";
import { cn } from "../../lib/utils";

export interface Tab {
  id: string;
  label: string;
  content?: React.ReactNode;
}

export interface TabNavigationProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: readonly Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  showContent?: boolean;
}

export function TabNavigation({
  tabs,
  activeTab,
  onTabChange,
  showContent = true,
  className,
  ...props
}: TabNavigationProps) {
  return (
    <div className={cn("flex flex-col w-full h-full min-h-0", className)} {...props}>
      <div className="order-2 sm:order-1 sticky bottom-0 z-20 flex flex-row shrink-0 border-t-2 border-ka-line bg-ka-panel/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(0,0,0,0.28)] sm:static sm:border-t-0 sm:shadow-none sm:pb-0" role="tablist">
        {tabs.map((tab, index) => (
          <Fragment key={`tab_${tab.id}`}>
            <TabButton active={activeTab === tab.id} onClick={() => onTabChange(tab.id)} size="lg" className="min-h-14 px-1 text-sm sm:min-h-0 sm:px-2 sm:text-base">
              {tab.label}
            </TabButton>
            {index < tabs.length - 1 && <div className="w-0.5 shrink-0 bg-ka-line-dim self-stretch" />}
          </Fragment>
        ))}
      </div>

      {showContent && (
        <div className="order-1 sm:order-2 flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {tabs.map((tab) => (
            <div key={`tab_content_${tab.id}`} className={activeTab === tab.id ? "block" : "hidden"}>
              {tab.content}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
