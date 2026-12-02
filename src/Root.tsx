import { Composition, Still } from "remotion";
import { VIDEO } from "./design/tokens";
import ep001Script from "../episodes/EP001/script/script.json";
import ep001Timeline from "../episodes/EP001/script/timeline.json";
import ep002Script from "../episodes/EP002/script/script.json";
import ep002Timeline from "../episodes/EP002/script/timeline.json";
import ep003Script from "../episodes/EP003/script/script.json";
import ep003Timeline from "../episodes/EP003/script/timeline.json";
import ep004Script from "../episodes/EP004/script/script.json";
import ep004Timeline from "../episodes/EP004/script/timeline.json";
import ep005Script from "../episodes/EP005/script/script.json";
import ep005Timeline from "../episodes/EP005/script/timeline.json";
import ep006Script from "../episodes/EP006/script/script.json";
import ep006Timeline from "../episodes/EP006/script/timeline.json";
import ep007Script from "../episodes/EP007/script/script.json";
import ep007Timeline from "../episodes/EP007/script/timeline.json";
import ep008Script from "../episodes/EP008/script/script.json";
import ep008Timeline from "../episodes/EP008/script/timeline.json";
import ep009Script from "../episodes/EP009/script/script.json";
import ep009Timeline from "../episodes/EP009/script/timeline.json";
import ep010Script from "../episodes/EP010/script/script.json";
import ep010Timeline from "../episodes/EP010/script/timeline.json";
import ep011Script from "../episodes/EP011/script/script.json";
import ep011Timeline from "../episodes/EP011/script/timeline.json";
import ep012Script from "../episodes/EP012/script/script.json";
import ep012Timeline from "../episodes/EP012/script/timeline.json";
import ep013Script from "../episodes/EP013/script/script.json";
import ep013Timeline from "../episodes/EP013/script/timeline.json";
import ep014Script from "../episodes/EP014/script/script.json";
import ep014Timeline from "../episodes/EP014/script/timeline.json";
import ep015Script from "../episodes/EP015/script/script.json";
import ep015Timeline from "../episodes/EP015/script/timeline.json";
import ep016Script from "../episodes/EP016/script/script.json";
import ep016Timeline from "../episodes/EP016/script/timeline.json";
import ep017Script from "../episodes/EP017/script/script.json";
import ep017Timeline from "../episodes/EP017/script/timeline.json";
import ep018Script from "../episodes/EP018/script/script.json";
import ep018Timeline from "../episodes/EP018/script/timeline.json";
import ep019Script from "../episodes/EP019/script/script.json";
import ep019Timeline from "../episodes/EP019/script/timeline.json";
import ep020Script from "../episodes/EP020/script/script.json";
import ep020Timeline from "../episodes/EP020/script/timeline.json";
import ep021Script from "../episodes/EP021/script/script.json";
import ep021Timeline from "../episodes/EP021/script/timeline.json";
import ep022Script from "../episodes/EP022/script/script.json";
import ep022Timeline from "../episodes/EP022/script/timeline.json";
import ep023Script from "../episodes/EP023/script/script.json";
import ep023Timeline from "../episodes/EP023/script/timeline.json";
import ep024Script from "../episodes/EP024/script/script.json";
import ep024Timeline from "../episodes/EP024/script/timeline.json";
import { EpisodeVideo, type EpScript, type Timeline } from "./episode/EpisodeVideo";
import { demoNotification } from "./episodes/demo-notification";
import { ep001Staging } from "./episodes/ep001-staging";
import { ep001Teaser1x1, ep001Thumb9x16 } from "./episodes/ep001-thumbnails";
import { ep002Staging } from "./episodes/ep002-staging";
import { ep002Teaser1x1, ep002Thumb9x16 } from "./episodes/ep002-thumbnails";
import { ep003Staging } from "./episodes/ep003-staging";
import { ep003Teaser1x1, ep003Thumb9x16 } from "./episodes/ep003-thumbnails";
import { ep004Staging } from "./episodes/ep004-staging";
import { ep004Teaser1x1, ep004Thumb9x16 } from "./episodes/ep004-thumbnails";
import { ep005Staging } from "./episodes/ep005-staging";
import { ep005Teaser1x1, ep005Thumb9x16 } from "./episodes/ep005-thumbnails";
import { ep006Staging } from "./episodes/ep006-staging";
import { ep006Teaser1x1, ep006Thumb9x16 } from "./episodes/ep006-thumbnails";
import { ep007Staging } from "./episodes/ep007-staging";
import { ep007Teaser1x1, ep007Thumb9x16 } from "./episodes/ep007-thumbnails";
import { ep008Staging } from "./episodes/ep008-staging";
import { ep008Teaser1x1, ep008Thumb9x16 } from "./episodes/ep008-thumbnails";
import { ep009Staging } from "./episodes/ep009-staging";
import { ep009Teaser1x1, ep009Thumb9x16 } from "./episodes/ep009-thumbnails";
import { ep010Staging } from "./episodes/ep010-staging";
import { ep010Teaser1x1, ep010Thumb9x16 } from "./episodes/ep010-thumbnails";
import { ep011Staging } from "./episodes/ep011-staging";
import { ep011Teaser1x1, ep011Thumb9x16 } from "./episodes/ep011-thumbnails";
import { ep012Staging } from "./episodes/ep012-staging";
import { ep012Teaser1x1, ep012Thumb9x16 } from "./episodes/ep012-thumbnails";
import { ep013Staging } from "./episodes/ep013-staging";
import { ep013Teaser1x1, ep013Thumb9x16 } from "./episodes/ep013-thumbnails";
import { ep014Staging } from "./episodes/ep014-staging";
import { ep014Teaser1x1, ep014Thumb9x16 } from "./episodes/ep014-thumbnails";
import { ep015Staging } from "./episodes/ep015-staging";
import { ep015Teaser1x1, ep015Thumb9x16 } from "./episodes/ep015-thumbnails";
import { ep016Staging } from "./episodes/ep016-staging";
import { ep016Teaser1x1, ep016Thumb9x16 } from "./episodes/ep016-thumbnails";
import { ep017Staging } from "./episodes/ep017-staging";
import { ep017Teaser1x1, ep017Thumb9x16 } from "./episodes/ep017-thumbnails";
import { ep018Staging } from "./episodes/ep018-staging";
import { ep018Teaser1x1, ep018Thumb9x16 } from "./episodes/ep018-thumbnails";
import { ep019Staging } from "./episodes/ep019-staging";
import { ep019Teaser1x1, ep019Thumb9x16 } from "./episodes/ep019-thumbnails";
import { ep020Staging } from "./episodes/ep020-staging";
import { ep020Teaser1x1, ep020Thumb9x16 } from "./episodes/ep020-thumbnails";
import { ep021Staging } from "./episodes/ep021-staging";
import { ep021Teaser1x1, ep021Thumb9x16 } from "./episodes/ep021-thumbnails";
import { ep022Staging } from "./episodes/ep022-staging";
import { ep022Teaser1x1, ep022Thumb9x16 } from "./episodes/ep022-thumbnails";
import { ep023Staging } from "./episodes/ep023-staging";
import { ep023Teaser1x1, ep023Thumb9x16 } from "./episodes/ep023-thumbnails";
import { ep024Staging } from "./episodes/ep024-staging";
import { ep024Teaser1x1, ep024Thumb9x16 } from "./episodes/ep024-thumbnails";
import { EpisodeThumbnail } from "./thumbnails/EpisodeThumbnail";
import { PlaylistCover } from "./thumbnails/PlaylistCover";
import { playlistCover1x1, playlistCover16x9 } from "./episodes/playlist-cover";
import { ScriptedScene } from "./scenes/ScriptedScene";
import { BackgroundSheet, BG_SHEET } from "./sheets/BackgroundSheet";
import { CharacterSheet, SHEET } from "./sheets/CharacterSheet";
import { TechCheck } from "./test/TechCheck";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TechCheck"
        component={TechCheck}
        durationInFrames={150}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="DemoNotification"
        component={ScriptedScene}
        durationInFrames={demoNotification.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{ script: demoNotification, debugSafeArea: false }}
      />
      <Composition
        id="EP001"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep001Timeline.durationInFrames}
        fps={ep001Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep001Script as EpScript,
          timeline: ep001Timeline as Timeline,
          staging: ep001Staging,
          audioSrc: "audio/episodes/EP001/dialogue.wav",
        }}
      />
      {/* EP001 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP001 */}
      <Still id="EP001-thumb-9x16" component={EpisodeThumbnail} width={ep001Thumb9x16.width} height={ep001Thumb9x16.height} defaultProps={{ spec: ep001Thumb9x16 }} />
      <Still id="EP001-teaser-1x1" component={EpisodeThumbnail} width={ep001Teaser1x1.width} height={ep001Teaser1x1.height} defaultProps={{ spec: ep001Teaser1x1 }} />
      <Composition
        id="EP002"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep002Timeline.durationInFrames}
        fps={ep002Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep002Script as EpScript,
          timeline: ep002Timeline as Timeline,
          staging: ep002Staging,
          audioSrc: "audio/episodes/EP002/dialogue.wav",
        }}
      />
      {/* EP002 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP002 */}
      <Still id="EP002-thumb-9x16" component={EpisodeThumbnail} width={ep002Thumb9x16.width} height={ep002Thumb9x16.height} defaultProps={{ spec: ep002Thumb9x16 }} />
      <Still id="EP002-teaser-1x1" component={EpisodeThumbnail} width={ep002Teaser1x1.width} height={ep002Teaser1x1.height} defaultProps={{ spec: ep002Teaser1x1 }} />
      <Composition
        id="EP003"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep003Timeline.durationInFrames}
        fps={ep003Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep003Script as EpScript,
          timeline: ep003Timeline as Timeline,
          staging: ep003Staging,
          audioSrc: "audio/episodes/EP003/dialogue.wav",
        }}
      />
      {/* EP003 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP003 */}
      <Still id="EP003-thumb-9x16" component={EpisodeThumbnail} width={ep003Thumb9x16.width} height={ep003Thumb9x16.height} defaultProps={{ spec: ep003Thumb9x16 }} />
      <Still id="EP003-teaser-1x1" component={EpisodeThumbnail} width={ep003Teaser1x1.width} height={ep003Teaser1x1.height} defaultProps={{ spec: ep003Teaser1x1 }} />
      <Composition
        id="EP004"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep004Timeline.durationInFrames}
        fps={ep004Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep004Script as EpScript,
          timeline: ep004Timeline as Timeline,
          staging: ep004Staging,
          audioSrc: "audio/episodes/EP004/dialogue.wav",
        }}
      />
      {/* EP004 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP004 */}
      <Still id="EP004-thumb-9x16" component={EpisodeThumbnail} width={ep004Thumb9x16.width} height={ep004Thumb9x16.height} defaultProps={{ spec: ep004Thumb9x16 }} />
      <Still id="EP004-teaser-1x1" component={EpisodeThumbnail} width={ep004Teaser1x1.width} height={ep004Teaser1x1.height} defaultProps={{ spec: ep004Teaser1x1 }} />
      <Composition
        id="EP005"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep005Timeline.durationInFrames}
        fps={ep005Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep005Script as EpScript,
          timeline: ep005Timeline as Timeline,
          staging: ep005Staging,
          audioSrc: "audio/episodes/EP005/dialogue.wav",
        }}
      />
      {/* EP005 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP005 */}
      <Still id="EP005-thumb-9x16" component={EpisodeThumbnail} width={ep005Thumb9x16.width} height={ep005Thumb9x16.height} defaultProps={{ spec: ep005Thumb9x16 }} />
      <Still id="EP005-teaser-1x1" component={EpisodeThumbnail} width={ep005Teaser1x1.width} height={ep005Teaser1x1.height} defaultProps={{ spec: ep005Teaser1x1 }} />
      <Composition
        id="EP006"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep006Timeline.durationInFrames}
        fps={ep006Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep006Script as EpScript,
          timeline: ep006Timeline as Timeline,
          staging: ep006Staging,
          audioSrc: "audio/episodes/EP006/dialogue.wav",
        }}
      />
      {/* EP006 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP006 */}
      <Still id="EP006-thumb-9x16" component={EpisodeThumbnail} width={ep006Thumb9x16.width} height={ep006Thumb9x16.height} defaultProps={{ spec: ep006Thumb9x16 }} />
      <Still id="EP006-teaser-1x1" component={EpisodeThumbnail} width={ep006Teaser1x1.width} height={ep006Teaser1x1.height} defaultProps={{ spec: ep006Teaser1x1 }} />
      <Composition
        id="EP007"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep007Timeline.durationInFrames}
        fps={ep007Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep007Script as EpScript,
          timeline: ep007Timeline as Timeline,
          staging: ep007Staging,
          audioSrc: "audio/episodes/EP007/dialogue.wav",
        }}
      />
      {/* EP007 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP007 */}
      <Still id="EP007-thumb-9x16" component={EpisodeThumbnail} width={ep007Thumb9x16.width} height={ep007Thumb9x16.height} defaultProps={{ spec: ep007Thumb9x16 }} />
      <Still id="EP007-teaser-1x1" component={EpisodeThumbnail} width={ep007Teaser1x1.width} height={ep007Teaser1x1.height} defaultProps={{ spec: ep007Teaser1x1 }} />
      <Composition
        id="EP008"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep008Timeline.durationInFrames}
        fps={ep008Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep008Script as EpScript,
          timeline: ep008Timeline as Timeline,
          staging: ep008Staging,
          audioSrc: "audio/episodes/EP008/dialogue.wav",
        }}
      />
      {/* EP008 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP008 */}
      <Still id="EP008-thumb-9x16" component={EpisodeThumbnail} width={ep008Thumb9x16.width} height={ep008Thumb9x16.height} defaultProps={{ spec: ep008Thumb9x16 }} />
      <Still id="EP008-teaser-1x1" component={EpisodeThumbnail} width={ep008Teaser1x1.width} height={ep008Teaser1x1.height} defaultProps={{ spec: ep008Teaser1x1 }} />
      <Composition
        id="EP009"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep009Timeline.durationInFrames}
        fps={ep009Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep009Script as EpScript,
          timeline: ep009Timeline as Timeline,
          staging: ep009Staging,
          audioSrc: "audio/episodes/EP009/dialogue.wav",
        }}
      />
      {/* EP009 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP009 */}
      <Still id="EP009-thumb-9x16" component={EpisodeThumbnail} width={ep009Thumb9x16.width} height={ep009Thumb9x16.height} defaultProps={{ spec: ep009Thumb9x16 }} />
      <Still id="EP009-teaser-1x1" component={EpisodeThumbnail} width={ep009Teaser1x1.width} height={ep009Teaser1x1.height} defaultProps={{ spec: ep009Teaser1x1 }} />
      <Composition
        id="EP010"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep010Timeline.durationInFrames}
        fps={ep010Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep010Script as EpScript,
          timeline: ep010Timeline as Timeline,
          staging: ep010Staging,
          audioSrc: "audio/episodes/EP010/dialogue.wav",
        }}
      />
      {/* EP010 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP010 */}
      <Still id="EP010-thumb-9x16" component={EpisodeThumbnail} width={ep010Thumb9x16.width} height={ep010Thumb9x16.height} defaultProps={{ spec: ep010Thumb9x16 }} />
      <Still id="EP010-teaser-1x1" component={EpisodeThumbnail} width={ep010Teaser1x1.width} height={ep010Teaser1x1.height} defaultProps={{ spec: ep010Teaser1x1 }} />
      <Composition
        id="EP011"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep011Timeline.durationInFrames}
        fps={ep011Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep011Script as EpScript,
          timeline: ep011Timeline as Timeline,
          staging: ep011Staging,
          audioSrc: "audio/episodes/EP011/dialogue.wav",
        }}
      />
      {/* EP011 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP011 */}
      <Still id="EP011-thumb-9x16" component={EpisodeThumbnail} width={ep011Thumb9x16.width} height={ep011Thumb9x16.height} defaultProps={{ spec: ep011Thumb9x16 }} />
      <Still id="EP011-teaser-1x1" component={EpisodeThumbnail} width={ep011Teaser1x1.width} height={ep011Teaser1x1.height} defaultProps={{ spec: ep011Teaser1x1 }} />
      <Composition
        id="EP012"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep012Timeline.durationInFrames}
        fps={ep012Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep012Script as EpScript,
          timeline: ep012Timeline as Timeline,
          staging: ep012Staging,
          audioSrc: "audio/episodes/EP012/dialogue.wav",
        }}
      />
      {/* EP012 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP012 */}
      <Still id="EP012-thumb-9x16" component={EpisodeThumbnail} width={ep012Thumb9x16.width} height={ep012Thumb9x16.height} defaultProps={{ spec: ep012Thumb9x16 }} />
      <Still id="EP012-teaser-1x1" component={EpisodeThumbnail} width={ep012Teaser1x1.width} height={ep012Teaser1x1.height} defaultProps={{ spec: ep012Teaser1x1 }} />
      <Composition
        id="EP013"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep013Timeline.durationInFrames}
        fps={ep013Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep013Script as EpScript,
          timeline: ep013Timeline as Timeline,
          staging: ep013Staging,
          audioSrc: "audio/episodes/EP013/dialogue.wav",
        }}
      />
      {/* EP013 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP013 */}
      <Still id="EP013-thumb-9x16" component={EpisodeThumbnail} width={ep013Thumb9x16.width} height={ep013Thumb9x16.height} defaultProps={{ spec: ep013Thumb9x16 }} />
      <Still id="EP013-teaser-1x1" component={EpisodeThumbnail} width={ep013Teaser1x1.width} height={ep013Teaser1x1.height} defaultProps={{ spec: ep013Teaser1x1 }} />
      <Composition
        id="EP014"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep014Timeline.durationInFrames}
        fps={ep014Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep014Script as EpScript,
          timeline: ep014Timeline as Timeline,
          staging: ep014Staging,
          audioSrc: "audio/episodes/EP014/dialogue.wav",
        }}
      />
      {/* EP014 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP014 */}
      <Still id="EP014-thumb-9x16" component={EpisodeThumbnail} width={ep014Thumb9x16.width} height={ep014Thumb9x16.height} defaultProps={{ spec: ep014Thumb9x16 }} />
      <Still id="EP014-teaser-1x1" component={EpisodeThumbnail} width={ep014Teaser1x1.width} height={ep014Teaser1x1.height} defaultProps={{ spec: ep014Teaser1x1 }} />
      <Composition
        id="EP015"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep015Timeline.durationInFrames}
        fps={ep015Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep015Script as EpScript,
          timeline: ep015Timeline as Timeline,
          staging: ep015Staging,
          audioSrc: "audio/episodes/EP015/dialogue.wav",
        }}
      />
      {/* EP015 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP015 */}
      <Still id="EP015-thumb-9x16" component={EpisodeThumbnail} width={ep015Thumb9x16.width} height={ep015Thumb9x16.height} defaultProps={{ spec: ep015Thumb9x16 }} />
      <Still id="EP015-teaser-1x1" component={EpisodeThumbnail} width={ep015Teaser1x1.width} height={ep015Teaser1x1.height} defaultProps={{ spec: ep015Teaser1x1 }} />
      <Composition
        id="EP016"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep016Timeline.durationInFrames}
        fps={ep016Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep016Script as EpScript,
          timeline: ep016Timeline as Timeline,
          staging: ep016Staging,
          audioSrc: "audio/episodes/EP016/dialogue.wav",
        }}
      />
      {/* EP016 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP016 */}
      <Still id="EP016-thumb-9x16" component={EpisodeThumbnail} width={ep016Thumb9x16.width} height={ep016Thumb9x16.height} defaultProps={{ spec: ep016Thumb9x16 }} />
      <Still id="EP016-teaser-1x1" component={EpisodeThumbnail} width={ep016Teaser1x1.width} height={ep016Teaser1x1.height} defaultProps={{ spec: ep016Teaser1x1 }} />
      <Composition
        id="EP017"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep017Timeline.durationInFrames}
        fps={ep017Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep017Script as EpScript,
          timeline: ep017Timeline as Timeline,
          staging: ep017Staging,
          audioSrc: "audio/episodes/EP017/dialogue.wav",
        }}
      />
      {/* EP017 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP017 */}
      <Still id="EP017-thumb-9x16" component={EpisodeThumbnail} width={ep017Thumb9x16.width} height={ep017Thumb9x16.height} defaultProps={{ spec: ep017Thumb9x16 }} />
      <Still id="EP017-teaser-1x1" component={EpisodeThumbnail} width={ep017Teaser1x1.width} height={ep017Teaser1x1.height} defaultProps={{ spec: ep017Teaser1x1 }} />
      <Composition
        id="EP018"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep018Timeline.durationInFrames}
        fps={ep018Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep018Script as EpScript,
          timeline: ep018Timeline as Timeline,
          staging: ep018Staging,
          audioSrc: "audio/episodes/EP018/dialogue.wav",
        }}
      />
      {/* EP018 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP018 */}
      <Still id="EP018-thumb-9x16" component={EpisodeThumbnail} width={ep018Thumb9x16.width} height={ep018Thumb9x16.height} defaultProps={{ spec: ep018Thumb9x16 }} />
      <Still id="EP018-teaser-1x1" component={EpisodeThumbnail} width={ep018Teaser1x1.width} height={ep018Teaser1x1.height} defaultProps={{ spec: ep018Teaser1x1 }} />
      <Composition
        id="EP019"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep019Timeline.durationInFrames}
        fps={ep019Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep019Script as EpScript,
          timeline: ep019Timeline as Timeline,
          staging: ep019Staging,
          audioSrc: "audio/episodes/EP019/dialogue.wav",
        }}
      />
      {/* EP019 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP019 */}
      <Still id="EP019-thumb-9x16" component={EpisodeThumbnail} width={ep019Thumb9x16.width} height={ep019Thumb9x16.height} defaultProps={{ spec: ep019Thumb9x16 }} />
      <Still id="EP019-teaser-1x1" component={EpisodeThumbnail} width={ep019Teaser1x1.width} height={ep019Teaser1x1.height} defaultProps={{ spec: ep019Teaser1x1 }} />
      <Composition
        id="EP020"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep020Timeline.durationInFrames}
        fps={ep020Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep020Script as EpScript,
          timeline: ep020Timeline as Timeline,
          staging: ep020Staging,
          audioSrc: "audio/episodes/EP020/dialogue.wav",
        }}
      />
      {/* EP020 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP020 */}
      <Still id="EP020-thumb-9x16" component={EpisodeThumbnail} width={ep020Thumb9x16.width} height={ep020Thumb9x16.height} defaultProps={{ spec: ep020Thumb9x16 }} />
      <Still id="EP020-teaser-1x1" component={EpisodeThumbnail} width={ep020Teaser1x1.width} height={ep020Teaser1x1.height} defaultProps={{ spec: ep020Teaser1x1 }} />
      <Composition
        id="EP021"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep021Timeline.durationInFrames}
        fps={ep021Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep021Script as EpScript,
          timeline: ep021Timeline as Timeline,
          staging: ep021Staging,
          audioSrc: "audio/episodes/EP021/dialogue.wav",
        }}
      />
      {/* EP021 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP021 */}
      <Still id="EP021-thumb-9x16" component={EpisodeThumbnail} width={ep021Thumb9x16.width} height={ep021Thumb9x16.height} defaultProps={{ spec: ep021Thumb9x16 }} />
      <Still id="EP021-teaser-1x1" component={EpisodeThumbnail} width={ep021Teaser1x1.width} height={ep021Teaser1x1.height} defaultProps={{ spec: ep021Teaser1x1 }} />
      <Composition
        id="EP022"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep022Timeline.durationInFrames}
        fps={ep022Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep022Script as EpScript,
          timeline: ep022Timeline as Timeline,
          staging: ep022Staging,
          audioSrc: "audio/episodes/EP022/dialogue.wav",
        }}
      />
      {/* EP022 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP022 */}
      <Still id="EP022-thumb-9x16" component={EpisodeThumbnail} width={ep022Thumb9x16.width} height={ep022Thumb9x16.height} defaultProps={{ spec: ep022Thumb9x16 }} />
      <Still id="EP022-teaser-1x1" component={EpisodeThumbnail} width={ep022Teaser1x1.width} height={ep022Teaser1x1.height} defaultProps={{ spec: ep022Teaser1x1 }} />
      <Composition
        id="EP023"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep023Timeline.durationInFrames}
        fps={ep023Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep023Script as EpScript,
          timeline: ep023Timeline as Timeline,
          staging: ep023Staging,
          audioSrc: "audio/episodes/EP023/dialogue.wav",
        }}
      />
      {/* EP023 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP023 */}
      <Still id="EP023-thumb-9x16" component={EpisodeThumbnail} width={ep023Thumb9x16.width} height={ep023Thumb9x16.height} defaultProps={{ spec: ep023Thumb9x16 }} />
      <Still id="EP023-teaser-1x1" component={EpisodeThumbnail} width={ep023Teaser1x1.width} height={ep023Teaser1x1.height} defaultProps={{ spec: ep023Teaser1x1 }} />
      <Composition
        id="EP024"
        component={EpisodeVideo}
        // Length comes from the measured timeline: ceil(contentEndSec × fps).
        durationInFrames={ep024Timeline.durationInFrames}
        fps={ep024Timeline.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{
          script: ep024Script as EpScript,
          timeline: ep024Timeline as Timeline,
          staging: ep024Staging,
          audioSrc: "audio/episodes/EP024/dialogue.wav",
        }}
      />
      {/* EP024 thumbnail (9:16) and teaser (1:1): npm run episode:thumbnails -- EP024 */}
      <Still id="EP024-thumb-9x16" component={EpisodeThumbnail} width={ep024Thumb9x16.width} height={ep024Thumb9x16.height} defaultProps={{ spec: ep024Thumb9x16 }} />
      <Still id="EP024-teaser-1x1" component={EpisodeThumbnail} width={ep024Teaser1x1.width} height={ep024Teaser1x1.height} defaultProps={{ spec: ep024Teaser1x1 }} />
      {/* Playlist / series cover (16:9): npx remotion still Playlist-cover-16x9 out/playlist/office-comedy-cover-16x9.png */}
      <Still id="Playlist-cover-16x9" component={PlaylistCover} width={playlistCover16x9.width} height={playlistCover16x9.height} defaultProps={{ spec: playlistCover16x9 }} />
      <Still id="Playlist-cover-1x1" component={PlaylistCover} width={playlistCover1x1.width} height={playlistCover1x1.height} defaultProps={{ spec: playlistCover1x1 }} />
      <Still id="CharacterSheet" component={CharacterSheet} width={SHEET.width} height={SHEET.height} />
      <Still id="BackgroundSheet" component={BackgroundSheet} width={BG_SHEET.width} height={BG_SHEET.height} />
    </>
  );
};
