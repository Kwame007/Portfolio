import { DATA } from "@/data/resume";

function toRoman(n: number) {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [value, numeral] of map) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-[712px] items-center justify-between px-4 py-3 text-sm text-muted-foreground">
        <div className="flex gap-4">
          <a href={DATA.social.github} className="hover:text-foreground">github</a>
          <a href={DATA.social.linkedin} className="hover:text-foreground">linkedin</a>
        </div>
        <span className="serif not-italic">{toRoman(new Date().getFullYear())}</span>
      </div>
    </footer>
  );
}
