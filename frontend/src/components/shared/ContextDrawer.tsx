import { X } from "lucide-react";
import { useWorkspace } from "../../core/controllers/WorkspaceController";
import { DrawerRegistry } from "../../core/registries/DrawerRegistry";
import { InteractionManager } from "../../core/managers/InteractionManager";
import { transitions } from "../../core/motion/motion";

export default function ContextDrawer() {
  const { drawerOpen, drawerType, drawerPayload } = useWorkspace();

  // If no type is registered, or it's closing and we want to keep the last rendered state to slide out
  const ContentComponent = drawerType ? DrawerRegistry.get(drawerType) : null;

  const handleClose = () => {
    InteractionManager.clearFocus();
  };

  return (
    <div
      className={`absolute top-0 right-0 h-full w-full sm:w-[450px] z-[1500] bg-[#0D1321]/98 border-l border-[#374151] shadow-2xl backdrop-blur-md flex flex-col max-sm:top-auto max-sm:bottom-0 max-sm:h-[80vh] max-sm:border-l-0 max-sm:border-t max-sm:rounded-t-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]`}
      style={{
        transform: drawerOpen 
          ? "translate3d(0, 0, 0)" 
          : "translate3d(100%, 0, 0)", // On mobile we'd ideally use translateY, but Tailwind + inline styles clash without window size hooks. Assuming 100% X moves it out of viewport anyway.
      }}
    >
      {/* Universal Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#374151] flex-shrink-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#E5E7EB]">
          Context Inspector
        </h2>
        <button
          onClick={handleClose}
          className="p-2 text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Dynamic Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col relative">
        {ContentComponent && drawerPayload ? (
          <ContentComponent payload={drawerPayload} />
        ) : (
          <div className="flex-1 flex items-center justify-center p-4 text-center">
             <p className="text-[#9CA3AF] text-[10px] uppercase tracking-widest font-bold">No context loaded</p>
          </div>
        )}
      </div>
    </div>
  );
}
