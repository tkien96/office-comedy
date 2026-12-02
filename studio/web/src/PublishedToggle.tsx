import React, { useEffect, useState } from "react";
import { ApiError, send } from "./api";
import { fmtVN, useToast } from "./ui";

// "Đã đăng" checkbox: the user's own record that an episode was posted by hand.
// Saves to episode.json (published.at) through the shared service; nothing is
// posted or checked online.
export const PublishedToggle: React.FC<{ episode: string; publishedAt: string | null | undefined; onChanged?: (at: string | null) => void; compact?: boolean }> = ({
  episode,
  publishedAt,
  onChanged,
  compact,
}) => {
  const toast = useToast();
  const [at, setAt] = useState<string | null>(publishedAt ?? null);
  const [saving, setSaving] = useState(false);
  useEffect(() => setAt(publishedAt ?? null), [publishedAt]);

  const toggle = async (next: boolean) => {
    setSaving(true);
    try {
      const r = await send<{ publishedAt: string | null }>("PUT", `/api/episodes/${episode}/published`, { published: next });
      setAt(r.publishedAt);
      onChanged?.(r.publishedAt);
      toast("ok", next ? `${episode}: đã đánh dấu đã đăng.` : `${episode}: đã bỏ dấu đã đăng.`);
    } catch (e) {
      toast("bad", (e as ApiError).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <label className={`pub-toggle${at ? " is-on" : ""}${compact ? " compact" : ""}`} title={at ? `Đánh dấu lúc ${fmtVN(at)}` : "Tích khi bạn đã đăng tập này"}>
      <input type="checkbox" checked={Boolean(at)} disabled={saving} onChange={(e) => toggle(e.target.checked)} />
      <span>{at ? "Đã đăng" : "Chưa đăng"}</span>
      {at && !compact ? <span className="muted small">{fmtVN(at)}</span> : null}
    </label>
  );
};
