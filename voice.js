/* Voz: hablar (voz del dispositivo o de Claude), escuchar (reconocimiento) y grabarse. */
window.Voice = (() => {
  const syn = window.speechSynthesis, SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const F = /female|woman|zira|samantha|susan|karen|moira|tessa|victoria|allison|ava\b|serena|fiona|kate|hazel|heera|jenny|aria|michelle|libby|sonia|natasha|emma|salli|joanna|google us english|catherine|linda/i;
  const M = /\bmale\b|\bman\b|david|mark\b|daniel|alex\b|fred|george|james|ravi|guy\b|ryan|william|aaron|arthur|oliver|rishi|gordon|tom\b|brian|eric|christopher|roger|steffan/i;
  let cl = null, dict = null, srOff = false, micOff = false, act = null, tok = 0;
  const cbs = [];
  const state = on => { document.documentElement.classList.toggle('speaking', on); cbs.forEach(f => f(on)); };
  const gender = v => /female/i.test(v.name) ? 'f' : M.test(v.name) ? 'm' : F.test(v.name) ? 'f' : '';
  const voices = () => (syn ? syn.getVoices() : []).filter(v => /^en([-_]|$)/i.test(v.lang));
  const acc = l => ({ US: 'Estados Unidos', GB: 'Reino Unido', AU: 'Australia', IN: 'India', IE: 'Irlanda', CA: 'Canadá', ZA: 'Sudáfrica', NZ: 'Nueva Zelanda', NG: 'Nigeria', KE: 'Kenia' })[(l.split(/[-_]/)[1] || '').toUpperCase()] || l;
  /* cfg: {src:'auto'|'dev'|'claude', uri, claude, g:'f'|'m', kid, rate, accent} */
  function pick(c) {
    const vs = voices(); if (!vs.length) return null;
    const ex = c.uri && vs.find(v => v.voiceURI === c.uri); if (ex) return { v: ex, exact: true };
    const sc = v => (gender(v) === c.g ? 4 : gender(v) ? -4 : 0) + (v.lang.replace('_', '-').toUpperCase().endsWith('-' + (c.accent || 'US')) ? 3 : 0) + (v.localService ? 1 : 0);
    return { v: [...vs].sort((a, b) => sc(b) - sc(a))[0] };
  }
  const source = c => { const d = syn && voices().length; return c.src === 'claude' && cl && navigator.onLine ? 'claude' : d ? 'dev' : cl ? 'claude' : syn ? 'dev' : null; };
  function stop() { tok++; try { syn && syn.cancel(); } catch {} try { cl && cl.stop(); } catch {} state(false); }
  async function say(text, c = {}, slow) {
    stop(); const my = ++tok, src = source(c), rate = (c.rate || 1) * (slow ? .65 : 1);
    if (!src) return false;
    state(true);
    try {
      if (src === 'claude') await cl.speak(text, { rate: Math.max(.7, Math.min(1.5, rate)), language: 'en', ...(c.claude ? { voice: c.claude } : {}) });
      else await new Promise((res, rej) => {
        const u = new SpeechSynthesisUtterance(text), p = pick(c); u.lang = p ? p.v.lang : 'en-US'; if (p) u.voice = p.v; u.rate = rate;
        /* Android no dice el género de sus voces: si no se conoce, se aproxima con el tono. */
        const g = p && gender(p.v); u.pitch = (p && p.exact ? 1 : g === c.g ? 1 : c.g === 'm' ? .72 : 1.15) * (c.kid ? 1.25 : 1);
        const t = setTimeout(res, 4000 + text.length * 160 / rate); u.onend = () => { clearTimeout(t); res(); }; u.onerror = e => { clearTimeout(t); /interrupted|canceled/.test(e.error) ? res() : rej(e); };
        Voice._u = u; syn.speak(u);
      });
      return my === tok;
    } catch { return false; } finally { if (my === tok) state(false); }
  }
  const canListen = () => (!!SR && !srOff) || !!dict;
  /* Devuelve {text, conf} o rechaza con {code}. */
  function listen(onPartial, lang) {
    stop(); hush();
    if (SR && !srOff) return new Promise((res, rej) => {
      const r = new SR(); let fin = '', conf = 0, last = '', err = ''; r.lang = lang || 'en-US'; r.interimResults = true; r.maxAlternatives = 1; r.continuous = false;
      act = { stop: () => { try { r.stop(); } catch {} }, abort: () => { err = 'aborted'; try { r.abort(); } catch {} } };
      r.onresult = e => { let t = ''; fin = ''; for (const x of e.results) { t += x[0].transcript + ' '; if (x.isFinal) { fin += x[0].transcript + ' '; conf = x[0].confidence; } } last = t; onPartial && onPartial(t.trim()); };
      r.onerror = e => { err = err || e.error; if (/not-allowed|service-not-allowed/.test(e.error)) srOff = true; };
      r.onend = () => { act = null; const t = (fin || last).trim(); if (err === 'aborted') rej({ code: 'aborted' }); else if (t) res({ text: t, conf }); else rej({ code: err || 'no-speech' }); };
      try { r.start(); } catch { act = null; rej({ code: 'failed' }); }
    });
    if (dict) return new Promise((res, rej) => {
      let t = '', part = '', done = false, idle;
      const end = async (code) => { if (done) return; done = true; clearTimeout(idle); act = null; try { await dict.stop(); } catch {} const x = (t || part).trim(); offs.forEach(f => typeof f === 'function' && f()); code !== 'aborted' && x ? res({ text: x, conf: 0 }) : rej({ code: code || 'no-speech' }); };
      const wait = () => { clearTimeout(idle); idle = setTimeout(() => end(), 1800); };
      const offs = [dict.onPartial(({ text }) => { if (done) return; part = t + ' ' + text; onPartial && onPartial(part.trim()); wait(); }), dict.onFinal(({ text }) => { if (done) return; t += ' ' + text; onPartial && onPartial(t.trim()); wait(); }), dict.onState(({ state, reason }) => { if (state === 'idle' && reason) end(); })];
      act = { stop: () => end(), abort: () => end('aborted') };
      Promise.resolve(dict.start()).catch(e => { if (e && e.code === 'not_granted') dict = null; end((e && e.code) || 'failed'); });
    });
    return Promise.reject({ code: 'not-allowed' });
  }
  const hush = () => { if (act) act.abort(); act = null; };
  const finish = () => { if (act) act.stop(); };
  /* Grabarse para compararse con el modelo; funciona sin internet. */
  let mr = null;
  async function record(onDone) {
    stop(); hush(); let s;
    try { s = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { micOff = true; throw { code: 'not-allowed' }; }
    const ch = []; mr = new MediaRecorder(s); mr.ondataavailable = e => ch.push(e.data);
    mr.onstop = () => { s.getTracks().forEach(t => t.stop()); const b = new Blob(ch, { type: mr.mimeType }); mr = null; onDone(URL.createObjectURL(b)); };
    mr.start(); const me = mr; setTimeout(() => { if (mr === me) endRec(); }, 20000);
  }
  const endRec = () => { if (mr && mr.state !== 'inactive') mr.stop(); };
  if (syn) { syn.getVoices(); syn.addEventListener && syn.addEventListener('voiceschanged', () => cbs.forEach(f => f())); }
  return { say, stop, listen, hush, finish, record, endRec, canListen, voices, gender, acc, source, canRecord: () => !micOff && !!window.MediaRecorder && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia), recording: () => !!mr, listening: () => !!act, on: f => cbs.push(f), setClaude: t => { cl = t; }, setDict: d => { dict = d; }, hasClaude: () => !!cl };
})();
