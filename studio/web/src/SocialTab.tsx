import React, { useState } from "react";
import { ApiError, send, type EpisodeDetail, type Post, type SharedPost, type SocialPost } from "./api";
import { Badge, CopyButton, Modal, PLATFORM, POST_NAME, TechDetails, useToast } from "./ui";

// Social copy. One shared text per post kind (video / teaser) can serve every
// platform; a platform post may still keep its own text (override). Every save
// writes social.json atomically (conflict check) and regenerates social.md.
// Posting is done by hand (copy the paste text, or use the delivery bundle).

type Finding = { level: string; post: string; msg: string };
type Fields = { title?: string; body?: string; hashtags?: string[] };
const FIELD_VN: Record<string, string> = { title: "tiêu đề", body: "nội dung", hashtags: "hashtag" };

export const SocialTab: React.FC<{ d: EpisodeDetail; reload: () => void }> = ({ d, reload }) => {
  const posts = d.social?.posts ?? [];
  const shared = d.social?.shared ?? [];
  const guard = d.social?.guard;
  const findings = d.social?.findings ?? [];
  if (!posts.length) return <div className="state state-warn">Chưa có social/social.json hoặc file không có bài nào.</div>;
  const platforms = [...new Set(posts.map((p) => p.platform))];
  const names = [...new Set(posts.map((p) => p.name))];
  const sharedNames = new Set(shared.map((s) => s.name));
  return (
    <div className="stack">
      {guard ? (
        <div className="state state-info small">
          <strong>Giữ bí mật câu chốt:</strong> {guard.punchline}
          {guard.keepSecret?.length ? <div>Không nhắc: {guard.keepSecret.join("; ")}.</div> : null}
          <div className="muted">Bộ lọc từ khóa chỉ là lưới lọc thô, không chứng minh bài không lộ câu chốt. Hãy đọc lại trước khi đăng.</div>
        </div>
      ) : null}

      <section>
        <h2>Nội dung dùng chung</h2>
        {shared.length ? (
          <p className="muted small">Một nội dung cho mọi nền tảng. Bài nào chưa có nội dung riêng sẽ tự dùng bản này (bản dán và bộ đăng thủ công cũng lấy từ đây).</p>
        ) : null}
        <div className="post-grid">
          {shared.map((s) => (
            <SharedCard key={s.name} episode={d.summary.id} s={s} findings={findings.filter((f) => s.users.includes(f.post))} reload={reload} />
          ))}
          {names
            .filter((n) => !sharedNames.has(n))
            .map((n) => (
              <div key={n} className="post-card post-card-empty">
                <header className="post-head">
                  <strong>{POST_NAME[n] ?? n}</strong>
                  <Badge tone="none">riêng từng nền tảng</Badge>
                </header>
                <p className="small">
                  Mỗi nền tảng đang có nội dung riêng. Muốn dùng chung, bấm <strong>“Dùng nội dung này cho mọi nền tảng”</strong> ở bài bạn thích nhất bên dưới.
                </p>
              </div>
            ))}
        </div>
      </section>

      {platforms.map((pl) => (
        <section key={pl}>
          <h2>{PLATFORM[pl] ?? pl}</h2>
          <div className="post-grid">
            {posts
              .filter((p) => p.platform === pl)
              .map((p) => (
                <PostCard key={p.key} episode={d.summary.id} p={p} findings={findings.filter((f) => f.post === p.key)} reload={reload} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------

/** Read-only view of title / body / hashtags with copy buttons. */
const TextView: React.FC<{ post: Fields; hasTitle: boolean; inherited?: string[] }> = ({ post, hasTitle, inherited = [] }) => {
  const tag = (f: string) => (inherited.includes(f) ? <Badge tone="info">dùng chung</Badge> : null);
  return (
    <>
      {hasTitle ? (
        <div className="field-view">
          <div className="field-label">
            Tiêu đề {tag("title")} <CopyButton text={post.title ?? ""} />
          </div>
          <div className="field-text">{post.title || <span className="muted">(chưa có)</span>}</div>
        </div>
      ) : null}
      <div className="field-view">
        <div className="field-label">
          {hasTitle ? "Mô tả" : "Nội dung / caption"} {tag("body")} <CopyButton text={post.body ?? ""} />
        </div>
        <div className="field-text pre">{post.body}</div>
      </div>
      <div className="field-view">
        <div className="field-label">
          Hashtag {tag("hashtags")} <CopyButton text={(post.hashtags ?? []).join(" ")} />
        </div>
        <div className="field-text">{(post.hashtags ?? []).join(" ") || <span className="muted">(không có)</span>}</div>
      </div>
    </>
  );
};

/** Edit form for title / body / hashtags (+ cover frame). Returns only changed fields. */
const useTextForm = (post: Post) => {
  const [title, setTitle] = useState(post.title ?? "");
  const [body, setBody] = useState(post.body ?? "");
  const [tags, setTags] = useState((post.hashtags ?? []).join(" "));
  const [cover, setCover] = useState(post.coverTimestampMs !== undefined ? String(post.coverTimestampMs / 1000) : "");
  const reset = () => {
    setTitle(post.title ?? "");
    setBody(post.body ?? "");
    setTags((post.hashtags ?? []).join(" "));
    setCover(post.coverTimestampMs !== undefined ? String(post.coverTimestampMs / 1000) : "");
  };
  const patch = (editable: string[]) => {
    const out: Record<string, unknown> = {};
    if (editable.includes("title") && title !== (post.title ?? "")) out.title = title;
    if (editable.includes("body") && body !== (post.body ?? "")) out.body = body;
    const tagList = tags.split(/\s+/).filter(Boolean);
    if (editable.includes("hashtags") && tagList.join(" ") !== (post.hashtags ?? []).join(" ")) out.hashtags = tagList;
    if (editable.includes("coverTimestampMs")) {
      const ms = Math.round(Number(cover.replace(",", ".")) * 1000);
      if (ms !== post.coverTimestampMs) out.coverTimestampMs = Number.isFinite(ms) ? ms : -1;
    }
    return out;
  };
  const fields = (editable: string[], hasTitle: boolean) => (
    <>
      {editable.includes("title") ? (
        <label className="field">
          Tiêu đề <span className="muted small">({[...title].length} ký tự)</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
      ) : null}
      {editable.includes("body") ? (
        <label className="field">
          {hasTitle ? "Mô tả" : "Nội dung / caption"} <span className="muted small">({[...body].length} ký tự)</span>
          <textarea rows={7} value={body} onChange={(e) => setBody(e.target.value)} />
        </label>
      ) : null}
      {editable.includes("hashtags") ? (
        <label className="field">
          Hashtag (cách nhau bằng dấu cách)
          <input value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>
      ) : null}
      {editable.includes("coverTimestampMs") ? (
        <label className="field">
          Khung bìa gợi ý (giây)
          <input inputMode="decimal" value={cover} onChange={(e) => setCover(e.target.value)} />
        </label>
      ) : null}
    </>
  );
  return { reset, patch, fields };
};

const FindingList: React.FC<{ findings: Finding[]; showPost?: boolean }> = ({ findings, showPost }) =>
  findings.length ? (
    <ul className="findings">
      {findings.map((f, i) => (
        <li key={i} className={f.level === "LỖI" ? "f-bad" : "f-warn"}>
          {f.level}
          {showPost ? ` (${f.post})` : ""}: {f.msg}
        </li>
      ))}
    </ul>
  ) : null;

/** Save helper: PUT/POST, toast, conflict handling. */
const useSave = (reload: () => void) => {
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [conflict, setConflict] = useState<string | null>(null);
  const run = async (method: "PUT" | "POST", path: string, body: unknown, okText: (r: { changed?: boolean }) => string, after?: () => void) => {
    setSaving(true);
    try {
      const r = await send<{ changed?: boolean; findings: Finding[] }>(method, path, body);
      toast("ok", okText(r));
      const errs = r.findings.filter((f) => f.level === "LỖI");
      if (errs.length) toast("bad", `Đã lưu nhưng còn vấn đề: ${errs.map((f) => `${f.post}: ${f.msg}`).join(" ")}`);
      after?.();
      reload();
    } catch (e) {
      const err = e as ApiError;
      if (err.conflict) setConflict(err.message);
      else toast("bad", err.message);
    } finally {
      setSaving(false);
    }
  };
  return { saving, conflict, setConflict, run };
};

const ConflictNote: React.FC<{ text: string | null; onReload: () => void }> = ({ text, onReload }) =>
  text ? (
    <div className="state state-error small">
      {text}{" "}
      <button type="button" className="btn btn-small" onClick={onReload}>
        Tải lại
      </button>
    </div>
  ) : null;

// ---------------------------------------------------------------------------

const SharedCard: React.FC<{ episode: string; s: SharedPost; findings: Finding[]; reload: () => void }> = ({ episode, s, findings, reload }) => {
  const [editing, setEditing] = useState(false);
  const form = useTextForm(s.text);
  const { saving, conflict, setConflict, run } = useSave(reload);
  const editable = ["title", "body", "hashtags"].filter((f) => f !== "title" || s.text.title !== undefined);
  const hasTitle = s.text.title !== undefined;
  const dirty = editing && Object.keys(form.patch(editable)).length > 0;
  return (
    <article className="post-card post-card-shared">
      <header className="post-head">
        <strong>{POST_NAME[s.name] ?? s.name}</strong>
        <Badge tone="info">dùng chung</Badge>
        <span className="muted small">
          cho: {s.users.length ? s.users.map((k) => PLATFORM[k.split(".")[0]] ?? k).join(", ") : "chưa bài nào"}
        </span>
      </header>
      {!editing ? (
        <>
          <TextView post={s.text} hasTitle={hasTitle} />
          {hasTitle ? <p className="muted small">Chỉ YouTube có ô tiêu đề; Facebook và TikTok chỉ dùng phần nội dung và hashtag.</p> : null}
          <div className="row">
            <CopyButton text={s.paste} label="Sao chép bản dán đầy đủ" />
            <button type="button" className="btn btn-small" onClick={() => (form.reset(), setConflict(null), setEditing(true))}>
              Sửa nội dung chung
            </button>
          </div>
        </>
      ) : (
        <div className="edit">
          <ConflictNote text={conflict} onReload={() => (setEditing(false), reload())} />
          {form.fields(editable, hasTitle)}
          <p className="muted small">Thay đổi áp dụng cho mọi nền tảng đang dùng chung ({s.users.length} bài).</p>
          <div className="row">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving || !dirty}
              onClick={() => run("PUT", `/api/episodes/${episode}/social-shared/${s.name}`, { baseToken: s.token, patch: form.patch(editable) }, (r) => (r.changed ? "Đã lưu nội dung chung. social.md đã cập nhật." : "Không có thay đổi."), () => setEditing(false))}
            >
              {saving ? "Đang lưu…" : "Lưu"}
            </button>
            <button type="button" className="btn" onClick={() => setEditing(false)} disabled={saving}>
              Huỷ thay đổi
            </button>
            {!dirty ? <span className="muted small">Chưa có thay đổi.</span> : null}
          </div>
        </div>
      )}
      <FindingList findings={findings} showPost />
      <TechDetails>
        <div>
          Mã: <code>shared.{s.name}</code> · phiên bản <code>{s.token}</code>
        </div>
      </TechDetails>
    </article>
  );
};

const PostCard: React.FC<{ episode: string; p: SocialPost; findings: Finding[]; reload: () => void }> = ({ episode, p, findings, reload }) => {
  const [editing, setEditing] = useState(false);
  const [confirmShare, setConfirmShare] = useState(false);
  const form = useTextForm(p.post);
  const { saving, conflict, setConflict, run } = useSave(reload);
  const post = p.post;
  const hasTitle = p.editable.includes("title");
  const own = ["title", "body", "hashtags"].filter((f) => !p.inherited.includes(f) && (post as Record<string, unknown>)[f] !== undefined);
  const dirty = editing && Object.keys(form.patch(p.editable)).length > 0;
  const base = `/api/episodes/${episode}/social/${p.key}`;
  const usesShared = p.inherited.length > 0;

  return (
    <article className="post-card">
      <header className="post-head">
        <strong>{POST_NAME[p.name] ?? p.name}</strong>
        {post.optional ? <Badge tone="none">tùy chọn</Badge> : null}
        {p.hasShared ? usesShared && !own.length ? <Badge tone="info">dùng chung</Badge> : usesShared ? <Badge tone="wait">chung + riêng</Badge> : <Badge tone="wait">nội dung riêng</Badge> : null}
      </header>
      {!editing ? (
        <>
          <TextView post={post} hasTitle={hasTitle} inherited={p.inherited} />
          <div className="row">
            <CopyButton text={p.paste} label="Sao chép bản dán đầy đủ" />
            <button type="button" className="btn btn-small" onClick={() => (form.reset(), setConflict(null), setEditing(true))}>
              {p.hasShared ? "Sửa riêng cho nền tảng này" : "Sửa"}
            </button>
            {p.hasShared && own.length ? (
              <button
                type="button"
                className="btn btn-small"
                disabled={saving}
                onClick={() => run("PUT", base, { baseToken: p.token, patch: { reset: own } }, () => `Đã chuyển ${PLATFORM[p.platform] ?? p.platform} về nội dung chung.`)}
                title={`Bỏ ${own.map((f) => FIELD_VN[f]).join(", ")} riêng, dùng lại nội dung chung`}
              >
                Dùng nội dung chung
              </button>
            ) : null}
            {!p.hasShared ? (
              <button type="button" className="btn btn-small" onClick={() => setConfirmShare(true)} disabled={saving}>
                Dùng nội dung này cho mọi nền tảng
              </button>
            ) : null}
          </div>
          {post.coverTimestampMs !== undefined ? <p className="small">Khung bìa gợi ý: {(post.coverTimestampMs / 1000).toFixed(1)} s</p> : null}
          {[post.thumbnail, post.coverImage, post.image].filter(Boolean).length ? <p className="muted small">Ảnh: {[post.thumbnail, post.coverImage, post.image].filter(Boolean).join(", ")}</p> : null}
          {post.note ? <p className="muted small">{post.note}</p> : null}
        </>
      ) : (
        <div className="edit">
          <ConflictNote text={conflict} onReload={() => (setEditing(false), reload())} />
          {usesShared ? <p className="state state-info small">Phần bạn sửa sẽ thành nội dung riêng của {PLATFORM[p.platform] ?? p.platform}; phần không sửa vẫn dùng chung.</p> : null}
          {form.fields(p.editable, hasTitle)}
          <div className="row">
            <button
              type="button"
              className="btn btn-primary"
              disabled={saving || !dirty}
              onClick={() => run("PUT", base, { baseToken: p.token, patch: form.patch(p.editable) }, (r) => (r.changed ? "Đã lưu. social.md đã cập nhật." : "Không có thay đổi."), () => setEditing(false))}
            >
              {saving ? "Đang lưu…" : "Lưu"}
            </button>
            <button type="button" className="btn" onClick={() => setEditing(false)} disabled={saving}>
              Huỷ thay đổi
            </button>
            {!dirty ? <span className="muted small">Chưa có thay đổi.</span> : null}
          </div>
        </div>
      )}
      <FindingList findings={findings} />
      <TechDetails>
        <div>
          Mã bài: <code>{p.key}</code> · phiên bản <code>{p.token}</code>
          {p.inherited.length ? <> · dùng chung: {p.inherited.map((f) => FIELD_VN[f]).join(", ")}</> : null}
        </div>
      </TechDetails>
      {confirmShare ? (
        <Modal
          title={`Dùng chung nội dung “${POST_NAME[p.name] ?? p.name}”`}
          onClose={() => setConfirmShare(false)}
          actions={
            <>
              <button
                type="button"
                className="btn btn-primary"
                disabled={saving}
                onClick={() => run("POST", `${base}/share`, { baseToken: p.token }, () => "Đã tạo nội dung dùng chung. social.md đã cập nhật.", () => setConfirmShare(false))}
              >
                {saving ? "Đang lưu…" : "Dùng chung"}
              </button>
              <button type="button" className="btn" onClick={() => setConfirmShare(false)} disabled={saving}>
                Huỷ
              </button>
            </>
          }
        >
          <p>
            Nội dung, hashtag{post.title !== undefined ? " và tiêu đề" : ""} của bài <strong>{PLATFORM[p.platform] ?? p.platform}</strong> sẽ thành nội dung chung. Mọi bài “{POST_NAME[p.name] ?? p.name}” trên các nền tảng khác sẽ bỏ chữ riêng và dùng bản này.
          </p>
          <ul className="small">
            <li>Ảnh bìa, khung bìa, loại bài, ghi chú của từng nền tảng giữ nguyên.</li>
            <li>YouTube giữ #Shorts{post.title === undefined ? " và tiêu đề riêng" : ""}.</li>
            <li>Sau đó nên tạo lại bộ đăng thủ công (tab Bộ đăng thủ công) để bản dán khớp.</li>
          </ul>
        </Modal>
      ) : null}
    </article>
  );
};
