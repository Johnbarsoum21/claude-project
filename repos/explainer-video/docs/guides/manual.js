const links = [...document.querySelectorAll('.ev-manual nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function markStep() {
  let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= 60);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    const requested = sections.findIndex(s => '#' + s.id === location.hash && s.getBoundingClientRect().top >= 0);
    active = requested < 0 ? sections.length - 1 : requested;
  }
  links.forEach((link,i) => {
    if (i === Math.max(0,active)) link.setAttribute('aria-current','step');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll',markStep,{passive:true});
addEventListener('hashchange',markStep);
addEventListener('resize',markStep);
addEventListener('pageshow',markStep);
markStep();

const manual = document.querySelector('.ev-manual');
const pick = (en,cn) => document.documentElement.lang.startsWith('zh') ? cn : en;
const field = id => manual.querySelector('#'+id);
const audioModes = {
  silent: [pick('Silent. Leave out all audio tracks.','无声练习，不加任何音轨。'),pick('Export without audio.','导出无声版。'),pick('Try this first to check the motion before adding audio.','第一次可以先做无声版，方便检查动作。')],
  tts: [pick('Draft the narration and wait for my approval before using online edge-tts. Let me audition it. Use the measured audio to time the shots and captions. Stop if the requested voice is unavailable.','先给我旁白稿，确认后再用在线 edge-tts 配音，给我试听。按实测音频长度安排镜头和字幕。声音不可用时请停下来。'),pick('Mix in the approved narration, check sync and include the SRT.','混入已确认的旁白，检查画面和字幕是否同步，附上 SRT。'),pick('Online speech sends narration text to a service. For private scripts use your own recording.','在线配音会把旁白文字发给语音服务。私密脚本建议选已有录音。')],
  file: [pick('Use only my recording. If it is missing, ask for it. Time the shots and captions to the actual audio. Do not shorten it or synthesize another voice.','只用我的录音。未收到文件时先向我要，按实际录音长度安排镜头和字幕，不裁剪、不重配。'),pick('Mix in my original recording, check sync and include the SRT.','混入我的原始录音，检查字幕同步，附上 SRT。'),pick('Attach the recording in your assistant chat. Its actual length takes priority.','在助手对话里附上录音文件，实际时长以录音为准。')]
};
function syncInstructions() {
  const format = field('aspect').value;
  const vertical = format === '9:16';
  const resolution = vertical ? '1080 × 1920' : '1920 × 1080';
  const audio = field('sound').value;
  const [voice,mix,hint] = audioModes[audio];
  field('tip').textContent = hint;
  const duration = field('duration');
  if (audio === 'file' && !duration.disabled) {
    duration.dataset.previous = duration.value;
    duration.add(new Option(pick('Match audio','跟随录音'),'auto'));
    duration.value = 'auto';
    duration.disabled = true;
  } else if (audio !== 'file' && duration.disabled) {
    duration.disabled = false;
    duration.querySelector('[value=auto]')?.remove();
    duration.value = duration.dataset.previous || '10';
  }
  const seconds = duration.value;
  const length = audio === 'file' ? pick('Match my recording.', '时长跟随录音。') : pick('Aim for '+seconds+' seconds.', '目标时长 '+seconds+' 秒。');
  const beats = manual.querySelector('#preview details');
  const total = audio === 'file' ? 10 : Number(seconds);
  beats.querySelector('summary').textContent = pick('A '+total+'-second example, shot by shot',total+' 秒示例怎么分镜');
  const cuts = [0, Math.round(total * .2), Math.round(total * .7), total];
  for (const list of beats.querySelectorAll('ul')) {
    [...list.children].forEach((line,i) => {
      line.textContent = line.textContent.replace(/^\d+–\d+/, cuts[i]+'–'+cuts[i+1]);
    });
  }
  const topic = field('idea').value.trim();
  for (const block of manual.querySelectorAll('[data-style]')) {
    const {style,story} = block.dataset;
    const brief = topic ? pick('Use my topic or script below. Keep all supplied wording and figures intact. If it runs long, ask me to pick an excerpt.','请用以下主题或脚本，保留我提供的原文和数字。放不下时先让我选片段。')+'\n'+topic : story;
    block.querySelector('pre').textContent = [
      pick('Use the Explainer Video '+style+' template for a '+format+' preview. ', '用 Explainer Video 的 '+style+' 模板做 '+format+' 预览。')+length,
      brief,
      voice,
      (vertical ? pick('Recompose for portrait without cropping. ','原生竖屏重排，别裁切横版。') : '')+pick('Create a separate project. Show me the shot list, a playable preview and three stills from the start, middle and end. Wait for approval before export.','另建工程，给我分镜表、可播放的预览和首中尾三张图，等我确认再导出。')
    ].join('\n');
  }
  field('delivery').querySelector('pre').textContent = [
    pick('Run readcheck on my project in both orientations. Check for clipping, overlaps and blank or frozen frames. Stop and report any remaining issues after three repair attempts.','对我的项目运行横竖屏 readcheck，检查文字越界、重叠、白屏和卡帧。修复三轮仍未通过就停下，告诉我问题和时间点。'),
    pick('Once it passes, export only the approved '+format+' version as MP4, '+resolution+', 30 fps. ','通过后只导出确认的 '+format+' 版 MP4，'+resolution+'，30 fps。')+mix,
    pick('Verify playback. Send the path, actual duration and three stills.','检查能否正常播放，返回文件路径、实际时长和三张截图。')
  ].join('\n');
  const custom = Boolean(topic);
  beats.hidden = custom || audio === 'file';
  field('brief-note').hidden = !custom;
  field('example-review').hidden = custom;
}
manual.addEventListener('input',syncInstructions);
addEventListener('pageshow',syncInstructions);
syncInstructions();
manual.querySelector('.builder').hidden = false;
