import React, { useMemo, useState } from "react";
import { get, type EpisodeSummary } from "./api";
import { PublishedToggle } from "./PublishedToggle";
import { Badge, Empty, ErrorBox, fmtSec, Loading, useAsync } from "./ui";

type Filter = "all" | "inProgress" | "complete" | "unpublished" | "published" | "error";
const FILTERS: Record<Filter, string> = {
  all: "Tất cả",
  inProgress: "Đang làm (còn thiếu phần)",
  complete: "Đủ mọi phần",
  unpublished: "Chưa đăng",
  published: "Đã đăng",
  error: "Có lỗi dữ liệu",
};

const matches = (e: EpisodeSummary, f: Filter) => {
  if (f === "all") return true;
  if (f === "error") return !e.ok || (e.problems?.length ?? 0) > 0;
  if (f === "published") return e.ok && Boolean(e.publishedAt);
  if (f === "unpublished") return e.ok && !e.publishedAt;
  const parts = e.parts ?? [];
  const complete = e.ok && parts.length > 0 && parts.every((p) => p.exists);
  return f === "complete" ? complete : e.ok && !complete;
};

export const EpisodeList: React.FC = () => {
  const { data, error, loading, reload } = useAsync(() => get<{ episodes: EpisodeSummary[] }>("/api/episodes"), []);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [playing, setPlaying] = useState<string | null>(null);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (data?.episodes ?? []).filter((e) => (!term || e.id.toLowerCase().includes(term) || (e.title ?? "").toLowerCase().includes(term)) && matches(e, filter));
  }, [data, q, filter]);

  return (
    <section>
      <header className="page-head">
        <h1>Danh sách tập</h1>
        <button type="button" className="btn" onClick={reload}>
          Tải lại
        </button>
      </header>
      <div className="toolbar">
        <input type="search" placeholder="Tìm theo mã hoặc tên tập…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm tập" />
        <select value={filter} onChange={(e) => setFilter(e.target.value as Filter)} aria-label="Lọc theo trạng thái">
          {Object.entries(FILTERS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </div>
      {loading && !data ? <Loading /> : null}
      {error ? <ErrorBox message={error} onRetry={reload} /> : null}
      {data && !data.episodes.length ? <Empty>Chưa có tập nào. Tạo tập ở "Tạo tập mới" hoặc bằng lệnh npm run episode:new -- "Tiêu đề".</Empty> : null}
      {data && data.episodes.length > 0 && !list.length ? <Empty>Không có tập khớp bộ lọc.</Empty> : null}
      <div className="ep-grid">
        {list.map((e) => (
          <EpisodeCard key={e.id} e={e} playing={playing === e.id} onPlay={() => setPlaying(e.id)} onPublished={reload} />
        ))}
      </div>
    </section>
  );
};

// 9:16 card: the cover fills the card; the video plays in place (one at a time)
// so an episode can be reviewed without opening it.
const EpisodeCard: React.FC<{ e: EpisodeSummary; playing: boolean; onPlay: () => void; onPublished: () => void }> = ({ e, playing, onPlay, onPublished }) => {
  const href = `#/tap/${e.id}/tong-quan`;
  if (!e.ok)
    return (
      <article className="ep-card ep-card-error">
        <div className="ep-body">
          <div className="ep-id">{e.id}</div>
          <ErrorBox message={e.error ?? "Không đọc được tập."} />
          <p className="muted small">Studio không tự sửa dữ liệu. Sửa file rồi tải lại.</p>
        </div>
      </article>
    );
  const parts = e.parts ?? [];
  const missing = parts.filter((p) => !p.exists);
  const poster = e.hasThumbnail ? `/api/episodes/${e.id}/media/thumb9x16` : undefined;
  return (
    <article className={`ep-card${e.publishedAt ? " is-published" : ""}`}>
      <div className="ep-media">
        {e.publishedAt && !playing ? <span className="ep-pub-pill">✓ Đã đăng</span> : null}
        {playing && e.hasVideo ? (
          <video src={`/api/episodes/${e.id}/media/video`} poster={poster} controls autoPlay playsInline preload="metadata" aria-label={`Video ${e.id}`} />
        ) : e.hasVideo ? (
          <button type="button" className="ep-play" onClick={onPlay} aria-label={`Xem video ${e.id}: ${e.title ?? ""}`}>
            {poster ? <img src={poster} alt="" loading="lazy" /> : <span className="muted">Chưa có ảnh bìa</span>}
            <span className="ep-play-icon" aria-hidden="true">
              ▶
            </span>
            {e.durationSec ? <span className="ep-dur">{fmtSec(e.durationSec)}</span> : null}
          </button>
        ) : (
          <a className="ep-noplay" href={href}>
            {poster ? <img src={poster} alt={`Ảnh bìa ${e.id}`} loading="lazy" /> : null}
            <span className="ep-novideo">Chưa có video</span>
          </a>
        )}
      </div>
      <div className="ep-body">
        <div className="ep-id">{e.id}</div>
        <h2>
          <a href={href}>{e.title}</a>
        </h2>
        <div className="ep-line badges">
          {missing.length ? (
            <span title={`Còn thiếu: ${missing.map((p) => p.label).join(", ")}`}>
              <Badge tone="wait">
                {parts.length - missing.length}/{parts.length} phần
              </Badge>
            </span>
          ) : (
            <Badge tone="ok">Đủ mọi phần</Badge>
          )}
        </div>
        {missing.length ? <div className="muted small">Còn thiếu: {missing.map((p) => p.label).join(", ")}</div> : null}
        {e.problems?.length ? (
          <ul className="problems">
            {e.problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        <div className="ep-foot">
          <PublishedToggle episode={e.id} publishedAt={e.publishedAt} onChanged={onPublished} compact />
          <a className="btn btn-small" href={href}>
            Mở tập
          </a>
        </div>
      </div>
    </article>
  );
};
