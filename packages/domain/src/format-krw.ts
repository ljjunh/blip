const MAN = 10_000;
const EOK = 100_000_000;

export function formatKrw(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs < MAN) {
    return `${sign}${abs.toLocaleString("ko-KR")}원`;
  }

  const man = Math.round(abs / MAN);
  if (man < MAN) {
    return `${sign}${man.toLocaleString("ko-KR")}만 원`;
  }

  const eok = Math.round(abs / EOK);
  const jo = Math.floor(eok / MAN);
  const rest = eok % MAN;
  if (jo === 0) {
    return `${sign}${rest.toLocaleString("ko-KR")}억 원`;
  }
  if (rest === 0) {
    return `${sign}${jo.toLocaleString("ko-KR")}조 원`;
  }
  return `${sign}${jo.toLocaleString("ko-KR")}조 ${rest.toLocaleString(
    "ko-KR"
  )}억 원`;
}

export function formatKrwCompact(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const abs = Math.abs(amount);

  if (abs < MAN) {
    return `${sign}${abs.toLocaleString("ko-KR")}원`;
  }

  const man = Math.round(abs / MAN);
  if (man < MAN) {
    return `${sign}${man.toLocaleString("ko-KR")}만`;
  }

  const eok = Math.round(abs / EOK);
  if (eok < MAN) {
    return `${sign}${eok.toLocaleString("ko-KR")}억`;
  }

  const jo = Math.round(eok / 1000) / 10;
  return `${sign}${jo.toLocaleString("ko-KR")}조`;
}
