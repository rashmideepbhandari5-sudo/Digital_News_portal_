import { useSearchParams } from "react-router-dom";

// Keeps search, section, date range, sort and page in the URL, so filtered
// lists can be shared and survive a refresh.
export function useListParams() {
  const [params, setParams] = useSearchParams();

  const values = {
    q: params.get("q") ?? "",
    cat: params.get("cat") ?? "all",
    range: params.get("range") ?? "all",
    sort: params.get("sort") ?? "newest",
    page: Math.max(1, Number(params.get("page")) || 1),
  };

  // Changing any filter returns to page 1 unless a page is given.
  function set(changes) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      const isDefault = value === "" || value === "all" || value === "newest" || value === 1 || value == null;
      if (isDefault) next.delete(key);
      else next.set(key, String(value));
    }
    if (!("page" in changes)) next.delete("page");
    setParams(next, { replace: true });
  }

  return { ...values, set };
}
