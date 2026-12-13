import { announcement } from "@/config/site";

export function AnnouncementBar() {
  if (!announcement.enabled) return null;
  return (
    <div className="flex h-9 items-center justify-center bg-ink px-4 text-paper">
      <p className="text-center text-[0.8125rem] font-normal">
        <span className="sm:hidden">{announcement.shortMessage}</span>
        <span className="hidden sm:inline">{announcement.message}</span>
      </p>
    </div>
  );
}
