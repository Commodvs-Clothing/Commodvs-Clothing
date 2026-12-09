import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { social } from "@/config/site";

const care: [string, string][] = [["Contact", "contact"], ["Shipping & Delivery", "shipping"], ["Returns", "returns"], ["FAQs", "faqs"]];
const cols: [string, string][] = [["New Arrivals", "new-arrivals"], ["Imperial", "imperial"], ["Women", "women"], ["Men", "men"], ["Accessories", "accessories"]];
const house: [string, string][] = [["Our Story", "our-story"], ["Philosophy", "philosophy"], ["Journal", "journal"]];
const legal: [string, string][] = [["Privacy Policy", "privacy"], ["Terms of Service", "terms"], ["Accessibility", "accessibility"]];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h3 className="eyebrow mb-5 text-stone">{title}</h3><ul className="space-y-3 text-[0.8rem]">{children}</ul></div>;
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-20">
        <div className="mb-14"><Logo inverted /></div>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <Col title="Customer Care">{care.map(([l, s]) => <li key={s}><Link to="/house/$slug" params={{ slug: s }} className="opacity-80 hover:opacity-100">{l}</Link></li>)}</Col>
          <Col title="The Collections">{cols.map(([l, s]) => <li key={s}><Link to="/shop/$slug" params={{ slug: s }} className="opacity-80 hover:opacity-100">{l}</Link></li>)}</Col>
          <Col title="The House">{house.map(([l, s]) => <li key={s}><Link to="/house/$slug" params={{ slug: s }} className="opacity-80 hover:opacity-100">{l}</Link></li>)}</Col>
          <Col title="Follow">
            <li><a href={social.instagram} className="opacity-80 hover:opacity-100">Instagram</a></li>
            <li><a href={social.pinterest} className="opacity-80 hover:opacity-100">Pinterest</a></li>
          </Col>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-paper/15 pt-8 text-[0.7rem] md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-3 opacity-80">
            <span className="eyebrow">Ship to</span>
            <select aria-label="Country and currency" className="bg-transparent outline-none" defaultValue="CA">
              <option value="CA" className="text-ink">Canada (CAD $)</option>
            </select>
          </label>
          <ul className="flex flex-wrap gap-6 opacity-70">
            {legal.map(([l, s]) => <li key={s}><Link to="/house/$slug" params={{ slug: s }} className="hover:opacity-100">{l}</Link></li>)}
            <li>© {new Date().getFullYear()} COMMODVS</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
