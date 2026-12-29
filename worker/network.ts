/**
 * The part of an IP address that stands for one visitor. A home or phone gets a whole
 * IPv6 /64, so its many addresses count as one. An IPv4 address is used as it is.
 */
export function toNetwork(ip: string): string {
  if (!ip.includes(":")) return ip;
  const [start, end = ""] = ip.toLowerCase().split("::");
  const head = start.split(":").filter(Boolean);
  const tail = end.split(":").filter(Boolean);
  const gap = ip.includes("::") ? Math.max(0, 8 - head.length - tail.length) : 0;
  return [...head, ...Array<string>(gap).fill("0"), ...tail]
    .slice(0, 4)
    .map((part) => part.replace(/^0+(?=.)/, ""))
    .join(":");
}
