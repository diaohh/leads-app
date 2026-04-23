import dayjs from "dayjs";

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatMoney(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  return moneyFormatter.format(value);
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return dayjs(iso).format("DD/MM/YYYY HH:mm");
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return dayjs(iso).format("DD/MM/YYYY");
}

export function emptyFallback(value: string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  return value;
}
