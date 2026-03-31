<script>
/* ─── DATA ─── */
const subjectColors = {
  'คณิตศาสตร์': { bg:'#fdf0ef', text:'#c0392b', dot:'#e74c3c' },
  'ฟิสิกส์':    { bg:'#eaf4fb', text:'#2980b9', dot:'#3498db' },
  'เคมี':       { bg:'#eafaf1', text:'#27ae60', dot:'#27ae60' },
  'ชีววิทยา':   { bg:'#f5eef8', text:'#8e44ad', dot:'#8e44ad' },
  'ภาษาไทย':    { bg:'#fef9e7', text:'#d4ac0d', dot:'#e67e22' },
  'ภาษาอังกฤษ': { bg:'#eafaf7', text:'#16a085', dot:'#16a085' },
  'สังคมศึกษา': { bg:'#fef0e7', text:'#d35400', dot:'#d35400' },
};

const subjectEmojis = {
  'คณิตศาสตร์': '📐',
  'ฟิสิกส์':    '⚛️',
  'เคมี':       '🧪',
  'ชีววิทยา':   '🧬',
  'ภาษาไทย':    '📖',
  'ภาษาอังกฤษ': '🌐',
  'สังคมศึกษา': '🗺️',
};

const subjectBg = {
  'คณิตศาสตร์': 'linear-gradient(135deg,#fdecea,#fce4e1)',
  'ฟิสิกส์':    'linear-gradient(135deg,#daeef8,#c5e3f5)',
  'เคมี':       'linear-gradient(135deg,#d5f5e3,#c0efd4)',
  'ชีววิทยา':   'linear-gradient(135deg,#ead6f5,#dfc0ef)',
  'ภาษาไทย':    'linear-gradient(135deg,#fef9e7,#fdf2c4)',
  'ภาษาอังกฤษ': 'linear-gradient(135deg,#d0f0ea,#bbead8)',
  'สังคมศึกษา': 'linear-gradient(135deg,#fde9d9,#fbd5b7)',
};

const avatarColors = ['#e74c3c','#3498db','#27ae60','#8e44ad','#e67e22','#16a085','#c0392b','#2980b9'];

const notes = [
  { id:1,  title:'สรุปแคลคูลัส บทที่ 1–3 ฉบับสมบูรณ์',   subject:'คณิตศาสตร์', level:'ม.6', author:'มินตรา', authorColor:'#e74c3c', likes:142, views:1820, tags:['แคลคูลัส','อนุพันธ์','ปริพันธ์'], desc:'สรุปครบทุกสูตร พร้อมตัวอย่างโจทย์และเฉลยละเอียด ครอบคลุมอนุพันธ์ ปริพันธ์ และลิมิต', date:'2 วันที่แล้ว' },
  { id:2,  title:'ฟิสิกส์ ม.5 คลื่นและแสง สรุปสั้น เข้าใจง่าย', subject:'ฟิสิกส์', level:'ม.5', author:'ก้องภพ', authorColor:'#3498db', likes:98,  views:1240, tags:['คลื่น','แสง','เลนส์'], desc:'สรุปเนื้อหาคลื่น การหักเห การสะท้อน เลนส์นูน เลนส์เว้า พร้อมสูตรทุกข้อ', date:'5 วันที่แล้ว' },
  { id:3,  title:'เคมี ม.4 ตารางธาตุและพันธะเคมี',          subject:'เคมี',       level:'ม.4', author:'สุดารัตน์', authorColor:'#27ae60', likes:76,  views:980,  tags:['ตารางธาตุ','พันธะโคเวเลนต์','ไอออนิก'], desc:'อธิบายการจัดเรียงอิเล็กตรอน พันธะไอออนิก โคเวเลนต์ และโลหะ พร้อมตัวอย่าง', date:'1 สัปดาห์' },
  { id:4,  title:'ชีววิทยา ม.5 ระบบหมุนเวียนเลือด',         subject:'ชีววิทยา',   level:'ม.5', author:'พิมพ์ชนก', authorColor:'#8e44ad', likes:63,  views:870,  tags:['หัวใจ','เลือด','หลอดเลือด'], desc:'สรุปโครงสร้างหัวใจ การไหลเวียนของเลือด ชนิดของหลอดเลือด และเม็ดเลือด', date:'3 วันที่แล้ว' },
  { id:5,  title:'ภาษาไทย ม.6 ลักษณะของภาษาและฉันทลักษณ์',  subject:'ภาษาไทย',   level:'ม.6', author:'ณัฐพล',   authorColor:'#e67e22', likes:55,  views:740,  tags:['ฉันทลักษณ์','โคลง','กาพย์'], desc:'สรุปรูปแบบฉันทลักษณ์ทุกประเภท โคลงสี่สุภาพ กาพย์ยานี กลอนสุภาพ', date:'4 วันที่แล้ว' },
  { id:6,  title:'ฟิสิกส์ ม.6 ไฟฟ้าและแม่เหล็ก ฉบับ PAT2',  subject:'ฟิสิกส์',   level:'ม.6', author:'อรรถพล',  authorColor:'#2980b9', likes:134, views:1650, tags:['ไฟฟ้า','แม่เหล็ก','PAT2'], desc:'เน้นโจทย์ PAT2 สรุปสูตรสำคัญและวิธีคิดอย่างเป็นระบบ', date:'1 วันที่แล้ว' },
  { id:7,  title:'ภาษาอังกฤษ Grammar ม.ปลาย ครบทุก Tense',  subject:'ภาษาอังกฤษ',level:'ม.4–6', author:'Stella',  authorColor:'#16a085', likes:187, views:2300, tags:['Grammar','Tense','ONET'], desc:'Tense ทั้ง 12 แบบ พร้อมตัวอย่างประโยคและข้อสังเกต เน้น O-NET', date:'3 วันที่แล้ว' },
  { id:8,  title:'สังคม ม.4 เศรษฐศาสตร์เบื้องต้น',          subject:'สังคมศึกษา', level:'ม.4', author:'ธนิดา',   authorColor:'#d35400', likes:44,  views:610,  tags:['เศรษฐศาสตร์','อุปสงค์','อุปทาน'], desc:'สรุประบบเศรษฐกิจ อุปสงค์ อุปทาน ราคาดุลยภาพ และหน้าที่ของเงิน', date:'6 วันที่แล้ว' },
  { id:9,  title:'เคมี ม.5 กรด-เบส pH และบัฟเฟอร์',         subject:'เคมี',       level:'ม.5', author:'กัญญา',   authorColor:'#27ae60', likes:89,  views:1100, tags:['กรด','เบส','pH','บัฟเฟอร์'], desc:'สรุปทฤษฎีกรด-เบส การคำนวณ pH น้ำยาบัฟเฟอร์ พร้อมสูตรและตัวอย่าง', date:'2 วันที่แล้ว' },
  { id:10, title:'คณิต ม.4 เซตและตรรกศาสตร์',               subject:'คณิตศาสตร์', level:'ม.4', author:'ชัยณรงค์', authorColor:'#c0392b', likes:67,  views:890,  tags:['เซต','ตรรกศาสตร์','ประพจน์'], desc:'อธิบายการดำเนินการของเซต ประพจน์ ตัวบ่งปริมาณ และตารางค่าความจริง', date:'5 วันที่แล้ว' },
  { id:11, title:'ชีววิทยา ม.6 พันธุศาสตร์และยีน DNA',       subject:'ชีววิทยา',   level:'ม.6', author:'วรรณิสา',  authorColor:'#8e44ad', likes:112, views:1450, tags:['DNA','พันธุกรรม','ยีน'], desc:'สรุปโครงสร้าง DNA กระบวนการถ่ายทอดพันธุกรรม มิวเทชัน และเทคโนโลยีชีวภาพ', date:'2 วันที่แล้ว' },
  { id:12, title:'ฟิสิกส์ ม.4 การเคลื่อนที่แบบต่างๆ',        subject:'ฟิสิกส์',   level:'ม.4', author:'ภูริทัต',  authorColor:'#3498db', likes:58,  views:780,  tags:['กลศาสตร์','โพรเจกไทล์','วงกลม'], desc:'สรุปการเคลื่อนที่เชิงเส้น โพรเจกไทล์ และการเคลื่อนที่แบบวงกลม พร้อมสูตร', date:'1 สัปดาห์' },
];

let currentLayout = 'grid';
let currentFilter = 'all';
let currentSubject = null;
let likedNotes = new Set();
let tags = [];

/* ─── RENDER NOTES ─── */
function renderNotes(data) {
  const container = document.getElementById('notesContainer');
  if (data.length === 0) {
    container.innerHTML = `<div class="empty" style="grid-column:1/-1">
      <div class="empty-icon">🔍</div>
      <h3>ไม่พบสรุปที่ค้นหา</h3>
      <p>ลองเปลี่ยนคำค้นหา หรือเลือกวิชาอื่น</p>
    </div>`;
    return;
  }

  if (currentLayout === 'grid') {
    container.className = 'notes-grid';
    container.innerHTML = data.map(n => {
      const sc = subjectColors[n.subject] || { bg:'#f5f5f5', text:'#666', dot:'#999' };
      const liked = likedNotes.has(n.id);
      return `
        <div class="note-card" onclick="openDetail(${n.id})">
          <div class="note-top" style="background:${subjectBg[n.subject]||'#f5f5f5'}">
            <span style="position:relative;z-index:1">${subjectEmojis[n.subject]||'📄'}</span>
          </div>
          <div class="note-body">
            <div class="note-subject" style="background:${sc.bg};color:${sc.text};">
              <span style="width:6px;height:6px;border-radius:50%;background:${sc.dot};display:inline-block;"></span>
              ${n.subject} · ${n.level}
            </div>
            <div class="note-title">${n.title}</div>
            <div class="note-meta">
              <span>👁 ${n.views.toLocaleString()}</span>
              <span>📅 ${n.date}</span>
            </div>
          </div>
          <div class="note-footer">
            <div class="note-author">
              <div class="author-av" style="background:${n.authorColor}">${n.author[0]}</div>
              ${n.author}
            </div>
            <div class="note-like ${liked?'liked':''}" onclick="toggleLike(event,${n.id},this)">
              ${liked?'❤️':'🤍'} <span>${n.likes + (liked?1:0)}</span>
            </div>
          </div>
        </div>`;
    }).join('');
  } else {
    container.className = '';
    container.innerHTML = `
      <table class="notes-table">
        <thead>
          <tr>
            <th>ชื่อสรุป</th>
            <th>วิชา</th>
            <th>ระดับ</th>
            <th>ผู้ลง</th>
            <th>👁 ดู</th>
            <th>❤️ ไลก์</th>
            <th>📅 วันที่</th>
          </tr>
        </thead>
        <tbody>
          ${data.map(n => {
            const sc = subjectColors[n.subject] || { bg:'#f5f5f5', text:'#666' };
            return `
              <tr onclick="openDetail(${n.id})" style="cursor:pointer;">
                <td><strong style="font-family:'Kanit',sans-serif;font-size:0.88rem;">${n.title}</strong></td>
                <td><span style="background:${sc.bg};color:${sc.text};padding:0.18rem 0.5rem;border-radius:6px;font-size:0.75rem;font-weight:700;">${n.subject}</span></td>
                <td style="color:var(--ink3);font-size:0.82rem;">${n.level}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:0.4rem;">
                    <div style="width:22px;height:22px;border-radius:50%;background:${n.authorColor};display:flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;color:#fff;font-family:'Kanit',sans-serif;">${n.author[0]}</div>
                    <span style="font-size:0.82rem;">${n.author}</span>
                  </div>
                </td>
                <td style="color:var(--ink3);font-size:0.82rem;">${n.views.toLocaleString()}</td>
                <td style="color:var(--accent);font-size:0.82rem;font-weight:700;">${n.likes}</td>
                <td style="color:var(--ink3);font-size:0.82rem;">${n.date}</td>
              </tr>`;
          }).join('')}
        </tbody>
      </table>`;
  }
}

/* ─── FILTER / SORT ─── */
function getFilteredNotes() {
  let data = [...notes];
  const q = document.getElementById('searchInput').value.toLowerCase();
  if (q) data = data.filter(n => n.title.toLowerCase().includes(q) || n.subject.toLowerCase().includes(q) || n.tags.some(t => t.toLowerCase().includes(q)));
  if (currentSubject) data = data.filter(n => n.subject === currentSubject);
  if (currentFilter === 'popular') data.sort((a,b) => b.likes - a.likes);
  else if (currentFilter === 'new') data.sort((a,b) => b.id - a.id);
  else if (currentFilter === 'saved') data = data.filter(n => likedNotes.has(n.id));
  else if (currentFilter === 'mine') data = data.filter(n => n.author === 'ฉัน');
  return data;
}

function filterNotes() { renderNotes(getFilteredNotes()); }

function setView(view, el) {
  currentFilter = view;
  currentSubject = null;
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  filterNotes();
}

function filterBySubject(subj, el) {
  currentSubject = currentSubject === subj ? null : subj;
  currentFilter = 'all';
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (currentSubject) el.classList.add('active');
  filterNotes();
}

function setLayout(layout, el) {
  currentLayout = layout;
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  filterNotes();
}

/* ─── LIKE ─── */
function toggleLike(e, id, el) {
  e.stopPropagation();
  if (likedNotes.has(id)) likedNotes.delete(id);
  else likedNotes.add(id);
  filterNotes();
}

/* ─── DETAIL PANEL ─── */
function openDetail(id) {
  const n = notes.find(x => x.id === id);
  if (!n) return;
  const sc = subjectColors[n.subject] || { bg:'#eee', text:'#333' };

  document.getElementById('detailTitle').textContent = n.title;
  document.getElementById('detailSubjectBadge').innerHTML = `
    <span style="background:${sc.bg};color:${sc.text};padding:0.2rem 0.7rem;border-radius:6px;font-size:0.75rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;">
      ${subjectEmojis[n.subject]||'📄'} ${n.subject} · ${n.level}
    </span>`;
  document.getElementById('detailInfo').innerHTML = `
    <span>👁 ${n.views.toLocaleString()} ครั้ง</span>
    <span>❤️ ${n.likes} ไลก์</span>
    <span>📅 ${n.date}</span>
    <span>👤 ${n.author}</span>`;
  document.getElementById('detailDesc').textContent = n.desc;
  document.getElementById('detailTags').innerHTML = n.tags.map(t => `<span class="detail-tag"># ${t}</span>`).join('');

  document.getElementById('detailPanel').classList.add('open');
}

function closeDetail() {
  document.getElementById('detailPanel').classList.remove('open');
}

/* ─── MODAL ─── */
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

function fileSelected(e) {
  const f = e.target.files[0];
  if (f) {
    const el = document.getElementById('fileChosen');
    el.style.display = 'block';
    el.textContent = '✓ เลือกไฟล์: ' + f.name;
  }
}

/* ─── TAGS ─── */
function addTag(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    const val = e.target.value.trim();
    if (val && !tags.includes(val)) {
      tags.push(val);
      renderTags();
    }
    e.target.value = '';
  }
}
function removeTag(t) {
  tags = tags.filter(x => x !== t);
  renderTags();
}
function renderTags() {
  const container = document.getElementById('tagInput');
  const input = document.getElementById('tagField');
  container.innerHTML = '';
  tags.forEach(t => {
    const el = document.createElement('span');
    el.className = 'tag';
    el.innerHTML = `${t} <span class="tag-remove" onclick="removeTag('${t}')">✕</span>`;
    container.appendChild(el);
  });
  container.appendChild(input);
}

function submitNote() {
  const title = document.getElementById('noteTitle').value.trim();
  const subject = document.getElementById('noteSubject').value;
  const level = document.getElementById('noteLevel').value;
  const desc = document.getElementById('noteDesc').value.trim();

  if (!title || !subject) {
    showToast('⚠️ กรุณากรอกชื่อสรุปและวิชา');
    return;
  }

  const newNote = {
    id: notes.length + 1,
    title, subject, level,
    desc: desc || 'ไม่มีคำอธิบาย',
    author: 'ฉัน',
    authorColor: avatarColors[Math.floor(Math.random() * avatarColors.length)],
    likes: 0, views: 0,
    tags: [...tags],
    date: 'เมื่อกี้'
  };

  notes.unshift(newNote);
  tags = [];
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteSubject').value = '';
  document.getElementById('noteDesc').value = '';
  renderTags();

  closeModal();
  filterNotes();
  showToast('✅ ลงสรุปสำเร็จ!');
}

/* ─── TOAST ─── */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ─── INIT ─── */
renderNotes(notes);
</script>