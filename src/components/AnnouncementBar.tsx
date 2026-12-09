import { announcement } from "@/config/site";

export function AnnouncementBar() {
  if (!announcement.enabled) return null;
  return (
    <div className="bg-ink text-paper">
      <p className="eyebrow py-2 text-center text-[0.625rem]">{announcement.message}</p>
    </div>
  );
}
