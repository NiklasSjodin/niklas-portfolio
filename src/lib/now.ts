import { nowItems, nowUpdated, type NowItem } from "@/content/now";

function invalid(label: string, problem: string): never {
  throw new Error(`Invalid Now item "${label}": ${problem}`);
}

function validate(item: NowItem): NowItem {
  const { progress } = item;
  if (progress) {
    const { done, total, milestones } = progress;
    if (!Number.isInteger(total) || total < 1) invalid(item.label, "progress.total must be a whole number above 0");
    if (!Number.isInteger(done) || done < 0 || done > total) {
      invalid(item.label, `progress.done must be a whole number from 0 to ${total}`);
    }
    if (milestones.length !== total) {
      invalid(item.label, `progress.milestones has ${milestones.length} names but progress.total is ${total}`);
    }
    if (milestones.some((name) => name.trim() === "")) invalid(item.label, "a milestone name is empty");
  }
  if (item.href && !item.href.startsWith("/")) invalid(item.label, "href must be an internal path starting with /");
  return item;
}

const validated = nowItems.map(validate);

if (!/^\d{4}-\d{2}-\d{2}$/.test(nowUpdated)) {
  throw new Error(`Invalid nowUpdated "${nowUpdated}": use YYYY-MM-DD`);
}

/** Everything on the Now list, in order. The homepage features the first item. */
export function getNowItems(): readonly NowItem[] {
  return validated;
}

export { nowUpdated };
