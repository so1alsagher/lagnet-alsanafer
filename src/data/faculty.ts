/**
 * ====== ?????? ???? ??????? ??????????? - ????? ??????? ????????? ======
 * ??????: ???? ??????? (????? ?????? ????????). ?????? ?? ??? ?? ???? ???? ????? ??????.
 * ??? ????? ?????? ?????????: ?????? ?? ????? "?????? ?????????" ??? ???? BAU.
 */

// ---------- ???????? ----------
export type Major = { id: string; name: string; dept?: string; isNew?: boolean; desc: string };
export type DegreeKey = 'bachelor' | 'technical' | 'diploma';

const MECH = '??????? ???????????';
const ELEC = '??????? ??????????';
const CIVIL = '??????? ???????';
const CHEM = '??????? ??????????';
const MECHA = '????? ????????????';

export const DEGREES: { key: DegreeKey; title: string; hint: string; majors: Major[] }[] = [
  {
    key: 'bachelor',
    title: '?????????',
    hint: '????? ??????????? ????????',
    majors: [
      { id: 'me-bsc', name: '??????? ??????????? (???)', dept: MECH, desc: '????? ??? ????? ?????? ?????? ??????? ???????????? ?????? ????? ??????? ??????? ??????? ???? ???????.' },
      { id: 'me-thermal-hydraulic', name: '????? ?????? ???????? ?????????????', dept: MECH, desc: '???? ?????? ?????? ???????? ???????? ??????? ???????????? ??? ??????? ??????????? ?????? ??????? ????????.' },
      { id: 'me-autotronics', name: '????? ????????????', dept: MECH, desc: '???? ??? ????????? ????????????? ?? ????? ???????? ???????? ??? ?????? ?????????? ??????? ?????? ??????? ???????? ??????????.' },
      { id: 'elec-power', name: '????? ????? ??????????', dept: ELEC, desc: '?????? ????? ?????? ?????????? ?????? ????????? ?????? ????? ?????? ?????????? ???????? ???????? ??????.' },
      { id: 'elec-comm', name: '????? ?????????', dept: ELEC, desc: '????? ??? ????? ??? ????????? ?????? ?????????? ??? ??????? ?????????? ??????? ??????? ????????.' },
      { id: 'elec-computer', name: '????? ???????', dept: ELEC, desc: '???? ??? ???? ??????? ??????????? ????? ????? ????????? ???????? ??????? ???????? ?????? ?????????.' },
      { id: 'elec-network-security', name: '????? ????? ???? ???????', dept: ELEC, desc: '???? ?????? ?????? ????? ??????? ????????? ????? ??? ????????? ??????? ??????? ??????? ????????? ??????????.' },
      { id: 'mecha-bsc', name: '????? ????????????', dept: MECHA, desc: '???? ?????? ???? ????????? ????????????? ??????? ???????? ?????? ??????? ?????? ?????????? ????? ??????? ????????.' },
      { id: 'chem-industries', name: '????? ???????? ??????????', dept: CHEM, desc: '????? ??? ???????? ???????? ???? ???? ?????? ????? ??? ?????? ?????? ??? ???????? ???????? ?????????? ??????? ???????????????.' },
      { id: 'civil-roads-bridges', name: '????? ????? ???????', dept: CIVIL, desc: '???? ?????? ?????? ?????? ?????? ????? ??????? ?????? ?????? ?? ?????? ??????? ??????? ??????? ????? ??????.' },
      { id: 'physics', name: '????????', dept: '?????? ???????? ???????', desc: '???? ???????? ???????? ???? ???? ?????? ???????? ????? ?????? ?????? ?? ????????? ????????? ???????????? ????????? ???????.' },
    ],
  },
  {
    key: 'technical',
    title: '????',
    hint: '????? ??????????? ??????',
    majors: [
      { id: 'elec-energy-tech', name: '????????? ?????? ??????????', dept: ELEC, desc: '?????? ?????? ????? ??? ????? ?????? ????? ?????? ?????????? ???????? ?????????? ?? ??????? ????????.' },
      { id: 'me-ev-hybrid-tech', name: '????????? ???? ???????? ?????????? ????????', dept: MECH, desc: '???? ?????? ?????? ?????? ????? ???????? ?????????? ????????? ??? ???? ????????? ????????? ?????? ????? ???????.' },
      { id: 'me-hydraulic-heavy-tech', name: '????????? ??????? ???????????? ?? ?????? ???????', dept: MECH, desc: '????? ??? ????? ?????? ??????? ???????????? ????????? ?? ?????? ??????? ???????? ????????? ?????????.' },
      { id: 'civil-interior-tech', name: '????????? ??????? ????????', dept: CIVIL, isNew: true, desc: '???? ?????? ?????? ???????? ???????? ?? ??????? ???????? ?????????? ?? ????? ?????? ???????? ?????????? ???????? ?????????.' },
    ],
  },
  {
    key: 'diploma',
    title: '?????',
    hint: '??????? (??????? ???????? ????????)',
    majors: [
      { id: 'me-ac-refrigeration', name: '??????? ????????', dept: MECH, desc: '???? ?????? ?????? ?????? ????? ??????? ???????? ????????? ???? ????? ??????? ??????? ???????.' },
      { id: 'me-electromech-maint', name: '??????? ???????????????', dept: MECH, desc: '????? ??? ????? ??????? ???? ???? ??? ??????? ??????????? ??????????? ?? ??????? ????????.' },
      { id: 'me-ev-maint', name: '????? ???????? ?????????? ????????', dept: MECH, desc: '????? ??????? ????? ???????? ?????????? ???????? ?????? ??????? ???????? ?? ????? ????????? ????????? ??????????.' },
      { id: 'me-hydraulic-heavy-diploma', name: '????? ????? ???????????? ???????? ???????', dept: MECH, desc: '????? ?????? ????? ?? ????? ?????? ????? ???????????? ???????? ??????? ????????? ?? ?????? ??????.' },
      { id: 'me-renewable-energy', name: '????????? ?????? ????????', dept: MECH, desc: '?????? ??????? ????? ?????? ??????? ??????? ??????? ????????? ?? ??????? ????? ?? ??????? ????????.' },
      { id: 'elec-networks-diploma', name: '????????? ?????? ???????', dept: ELEC, desc: '????? ??? ????? ?????? ????? ??????? ?????? ????????? ???????? ????????.' },
      { id: 'elec-energy-diploma', name: '????????? ??????', dept: ELEC, desc: '????? ????? ????? ?? ???? ?????? ?????????? ???????? ?????? ??????? ?????????? ????????.' },
      { id: 'elec-installations', name: '??????? ?????????? ??????????', dept: ELEC, desc: '???? ???????? ???????? ??????? ?????????? ?? ??????? ????????? ?????? ???????? ?????? ????? ???????.' },
      { id: 'elec-ai-robotics', name: '????? ?????? ????????? ??????????', dept: ELEC, desc: '????? ?????? ???????? ?????? ????????? ?????????? ???????? ?????? ?????????? ???????.' },
      { id: 'civil-arch-interior', name: '????? ??????? ???????? ???????', dept: CIVIL, desc: '???? ??? ??????? ??????? ???????? ???????? ???????? ?????? ???????? ?????????? ??????? ?????????.' },
      { id: 'civil-building-tech', name: '????????? ????? ?????? ???????', dept: CIVIL, desc: '????? ??? ??? ????? ??????? ????? ?????? ?????? ??????? ???????? ???????? ??? ????????.' },
      { id: 'civil-surveying', name: '????? ????? ???? ???????', dept: CIVIL, desc: '???? ?????? ?????? ??????? ?????? ??????? ????? ????? ?????? ?????? ???? ??????? ????????.' },
      { id: 'chem-industries-diploma', name: '????????? ???????? ??????????', dept: CHEM, desc: '????? ??????? ???????? ?????????? ???????? ?????? ??????? ?????? ????? ??????? ?? ??????? ??????????.' },
      { id: 'industrial-control-tech', name: '????????? ?????? ???????', desc: '????? ??? ????? ?????? ??????? ????????? ????????? ?????????? ???????? ??????? ??????? (PLC) ????????? ?? ???????.' },
      { id: 'industrial-cim', name: '??????????? ???????? ????????', desc: '???? ???????? ??????? ?? ????? ??????? ???????? ???????? ?????? ??????? ??? ????? ??????? ???????.' },
      { id: 'aero-structures-engines', name: '????? ????? ??????? ????????', desc: '?????? ??????? ????? ???????? ????????? ?????? ??????? ?????? ??? ??????? ????? ???????.' },
      { id: 'aero-nav-comm', name: '????? ??? ??????? ?????????? ?? ????????', desc: '????? ??? ????? ??????? ?????????? ??????????? ?? ???????? ?????? ??????? ????????.' },
    ],
  },
];

export const majorSlug = (id: string) => encodeURIComponent(id.trim());

export const findMajor = (slug: string): { major: Major; degree: { key: DegreeKey; title: string; hint: string } } | undefined => {
  const id = decodeURIComponent(slug).trim();
  for (const d of DEGREES) {
    const major = d.majors.find((m) => m.id === id || m.name === id);
    if (major) return { major, degree: { key: d.key, title: d.title, hint: d.hint } };
  }
  return undefined;
};

export type GroupKey = 'eng' | 'sci' | 'hum';
export type RankKey = 'prof' | 'assoc' | 'asst' | 'lect' | 'ta' | 'dr';
export type Teacher = { name: string; rank: RankKey; dept: string; group: GroupKey; role?: string; profile?: string; photo?: string };

export const GROUPS: { key: GroupKey; title: string }[] = [
  { key: 'eng', title: 'الأقسام الهندسية (العلمية)' },
  { key: 'sci', title: 'العلوم الأساسية العلمية' },
  { key: 'hum', title: 'العلوم الأساسية الإنسانية' },
];

export const RANK_LABEL: Record<RankKey, string> = {
  prof: 'أستاذ',
  assoc: 'أستاذ مشارك',
  asst: 'أستاذ مساعد',
  lect: 'مدرس',
  ta: 'مدرس مساعد',
  dr: 'دكتور',
};

type Row = [RankKey, string, string?, string?, string?]; // [الرتبة، الاسم، منصب، رابط الملف الأكاديمي، صورة]
const make = (group: GroupKey, dept: string, rows: Row[]): Teacher[] =>
  rows.map(([rank, name, role, profile, photo]) => ({
    name,
    rank,
    dept,
    group,
    ...(role ? { role } : {}),
    ...(profile ? { profile } : {}),
    ...(photo ? { photo } : {}),
  }));

export const teacherSlug = (name: string) => encodeURIComponent(name.trim());

export const findTeacher = (slug: string): Teacher | undefined => {
  const name = decodeURIComponent(slug).trim();
  return TEACHERS.find((t) => t.name === name);
};

export const TEACHERS: Teacher[] = [
  ...make('eng', 'قسم الهندسة الميكانيكية', [
    ['prof', 'عمر بدران', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nVG3/Srq57xSbaqApgXoEA=='],
    ['prof', 'محمد الحسن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b4xqVQDP684qLD8oF3L3lQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=QCHCdyVy+4MHEFMELBBDZxSf2pkxrtHqctXJU+/9vqQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جمال جابر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PWKBVSg9tgobekqyVPQjpQ=='],
    ['prof', 'غازي المراحله', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6hSy+KqlpR5b/zJdC0c4WQ=='],
    ['prof', 'ممدوح البصول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=IwD8DDtiAaGyhy8xzJi50Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=eTtZRsFMvrWiQuEdwmwAKmkM69SV8rjbNBAf5sIgK30=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'فراس القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=u6Ge0g/nXywTERGdRG5saQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=yOXwhzOMTFr5+JMTSOW9W79Alz5fL4m+tVjy961tBU4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'خليل ابوشقير', 'تكليف قائم بأعمال مدير مركز الرصد البيئي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qprSp8Z2of9dxOLcvdX9mw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=iWUsFAzZLJSD3RiV+Wxu7EcSeIkaZpOwbPjNNkvF/wk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد الدباس', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kCOqjaVjEwTuH1kdwK8V4g=='],
    ['prof', 'محمد غيث', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=R2j+IVNV+gsGLF4+FUX+cA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=g/EkmY2b541jdbKDGoMt1wbUso9xrYhjzyE0ccJiySE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد عيال عواد', 'عميد أكاديمية الامير الحسين بن عبدالله الثاني للحماية المدنية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WDt+Uj2bEm1FRYsKinbsTA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=BB6BklvYHiNdNEbR5zO9TFJ2rveU4e+JeA+5CWt49TI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرزاق الشقيرات', 'عميد كلية الهندسة التكنولوجية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UWYYfMAJIe6pJi2FshZghg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=mDuRotwMrUUh4/SvpMkhuuWU8HsJGek9PoyQ3J9wcKI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'سليمان ابوعين', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RPw9ZVgf94vRNu5UtIH6TQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=+gwRvfWrC3Z8wr1A/NpldaMvxL3CUUr8raWh+ZKjV5E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'وليد المومني', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=aMaIEq8AdcPN1CVklW22rw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=92JsT59mIiqvRO9kqqp3/T+tB2h/Ls8sd9n0JwZCex0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'ايمن العلاوين', 'تكليفه مدير مركز التطوير وضمان الجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=T2g1cA1+uvpKsbrSh1AQLA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=k1m4igwVqZc7HaFzqetTJlkLYTvD1Ex6ax9IbZ2GYhE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'تيسير ابو رحمه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+TdWG7ltet11h5PkCkxOvA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=UFMopIa4P5nB66lbJH80zKYQQzcqaih/WR3GhQ6Fiao=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جميل حداد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=n/RaMutu3iKEl1zbTXo7HQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Es0koTMXUkxiIuoN1XAU15IESKApw9W6IoebIK780BU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'فادي الفقس', 'تكليفه مساعد عميد البحث العلمي والابتكار لشؤون لتطوير والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2/aDRZJCy5ca0JHyrsvL3g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=15Jf0imUFXCYwdJCS+SCKPOMZqYk4R0oAuXjaOyHb9k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عبدالله عليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=i0fLVJmlZuGzI2JwYtE4Aw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pgVPTo2QHpefRY1F17oSKsuCPrigRpkoYNC8jU9NaKA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'حسين المعايطة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=bB4iFve04j1mSPoFjRSogA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=zmAD1IWmSi5X8cF+xws/kjU3iVWCRRxav3QSMm/lLus=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عبدالسلام الصباغ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FKcrhtfXb2Dwgy/AzvZJwQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=CC518UUB4FCmifwwNDnRV92IEuNDulgxYfh3sBI/td0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عمر القرعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=PmKN7tlrQmd9Bkammq5TQw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=rLWJAXn1yIW5IColrV1D8w0n9KGH8WpFbMwTWVikdxs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'مهند الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qfWPlzbbujYKrZE77F/ICQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=yZBN4sPAfXF6JXX6an6ApRR3gr9ky8g1VeCGydAEBfI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'دانا خادم الجامع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DfVeB5JPP4j7HtB1NiTgFw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=E0QBON4KbHTs8pkJ/LD7jYRXJ3SPfKEd5CgeYHKvUn8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'عاصم الكراسنه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jWBwsfE9nQpkWJwk6LwVyg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=8kVgqhgQgS31gXoAeNVioOujmb3ovB3aAojJYtmjhmQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'صخر العقباوى', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=GmuGg8ys2DRQVpCJCPVr/Q=='],
    ['ta', 'عبدالله الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cPonGqLLFeU6wmkz9LTaKg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=a3D3kdtVA+YD4aC3PR8BKFBewd7TIc5brv/qiy+2eRg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'هشام المجفت', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Eo1YnZV7ffqcnwJhmOb7vQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Rk6xGYjGVvs2RtkREz6r3H+raD9L2pqE6YqlZK9OfWg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'محمدنور الشريفين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=+vTNaQJeXY4PXG/Y4VqprQ=='],
    ['ta', 'ابراهيم خريس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mNvZAaZJDNEDLqHuqgtGkQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TyXQlUGrBso1mn8KCUgAkp73axPCkRO3rq+PYwU+/BI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم الهندسة الكهربائية', [
    ['prof', 'يوسف الطوس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b3HyrJ5wBQomX5Zb+IDJMA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=5B594zW9gdS9s3Hd5ZVqMQON0pJbBBrbM7LUO9x7Stw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرحمن الزبيدي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RLYJ9tUmOL0ZdOTqxk/kpQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JSxOiGMhJG3buSznd5ovyF6eiIVkj8cKQTaD9837flg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جميل العزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ILthC9iDG1Dnp6s/UpWrFA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=HPOzyl2IsIOfe+IZNrxiqBn84sHGs1eEaah9s/BosfM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'ماجد الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=W8CayB26AdDOzv8vWZlgzw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=QH3nIuS1huW6mzcDCECtBn5qrIPuAP7c5PO3agM3AYg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'علي الدلابيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CbEQx6mibvQzdDyq/g7t5w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=uUev58TgkkeWl00HZEOmEDZgKAAGp/bKc6pjGLRXBOg=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد شرادقه', 'نائب عميدكلية الهندسة التكنولوجية للشؤون الادارية والمالية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TERM9I4sNcxh67qws/DlEw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Iy+2TElVH/lRzyhjy/1bDTX59Y3MiJmJnTl+NjA/gpI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'بلال ايوب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=XM4qNpkUzDTfLCEBL9nVKQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=FrGbpYUoSD+pm8dNsUB9Q7crK6JGmLBTa9G/78y7eQc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'ايمن الرواشده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qUlh0E7I5goNZxS2a6f6WQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JNLmJd3vr+FeA6Nr0RKw5ljnrWVq1wYeT+liW1g/Brs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'فاروق الطويل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9Bieu37g0SnSPsek9SAvyg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=aiZV4iI7oOX+b4VNN1fkQVU1Cj9oQlAh8Hyk5JydCGs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'رشاد رصرص', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wOVLwjrf5+Zuog+ktszDMg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=bfWN2tfvk5FmVus4vKBA200UWMQA2UhtJB8Zg3oKaig=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'انس قطيشات', 'مساعد عميد كلية الهندسة التكنولوجية للتكنولوجيا والذكاء الاصطناعي والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Muq0xZz0E3pz4/wvOwtF+w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=dJ5S5QimfsUzS5/A2aL9rzrzHov7WYAYdohCuCigkSU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عماد عوادة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=krdO44dbZT+nQsFTOB8MlA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TSXdc6ZRNRjsDu4gmcGazoeV0pMf/3gFwwZ2MHN8hL0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جهاد عبدالجليل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kmklGJqwP/8soEVLatmw0A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kb3wBnmAgGvspJ9hDl3Z8mOaQLYIHXKtVGK/IFTHuPc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'خلف الزيود', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CusJwh9/X5ZJH7HQ1X1HpQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Fpu9pOSbCmhkx4ifhS+xBZzTRkgjaub8jACx59TjIjo=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'مهدي نصيرات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4ZOwQNtXfcIVyXIGZ/g62A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=upssMgoIsbegPXSJIeGMW6yCKxv7tdAusHc53vEJRxU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'امجد هندي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=mywsBXo/peZHanAVqxDuqQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=nK5xaxA5nZNE+uWWpVZkR3m0Tpiy3985exjKWufxtNs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'طارق علاونه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=a5AHXAWx9gCzeEq8ZcwQgA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Pw/GygLXxbin0qSbI/o3O4am3Gm4OCooxMhLKxERL28=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'فايق الربيع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7GbMBvyTNK6tuTPnCKpl0w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=GU8xwnCoF1JvG2vuKMjsvX6L2LcyoxRyVSchsRfx++8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'اشرف الشرعه', 'تكليفه مساعد عميد كلية الهندسة التكنولوجية للشؤون الطلابية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ngL+GCdzruMxwUN+MtFTPw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=MHTP+LFkmkE1k5rmYsYUl4NbSOURM+XKS7IJPV5yCns=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'جودت الكساسبه', 'تكليفه مدير المركز الوطني للتدريب وتأهيل المدربين', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=NX5SiqHBrXFRb2sjosxP7g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kwGM4hbrQajzdfZSuXXisXUkMA0O7JYOupcJ1tJQ/bs=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'لؤي السباتين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ou91IVfpRUHRMvEbral0hw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=0cmJ+RXMc2t6C+wL86bbj7CJ1xf1LHJU6bAd1Ey4Aec=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'علي محمد علي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I6VEZ95HzewoM99pu8BUAQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NnNadvKFxLH5zOY8gkTQktHaKCxFZ5HjNbssX8TSpQE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'عماد النوافعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=oa7hV9vrzfNsGERECLdftg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=2o+Ax0UYbRX7S1Gg7NRuVTF1Sat6+WtEg+2R1TqDEpo=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'محمد عتوم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5kdSLKH7hfrFCydlx/sQsg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=cnlaOiUIzfsmS1d3VmzYh0Tk80Ku1j8HHKnzZ6AfCsc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'احمد ابو خضره', 'تكليفه مساعد العميد لشؤون التطوير والتدريب والجودة', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EGfBlx31A1NGQjj0nmt1sA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=PgrKW5OnPdBKdkhEDvoC0edFro0fvNEoPgj97mWfPPI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'ياسين الشبول', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6DrT0AVfTHvLcJDMBixc6w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=o/zsZhqra2atPrnuArRgTluEat2xt60JlCc5WxG0/zM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'انور الفليح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=5b87TAOiKJaKz3JfRyYvbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=a/IjAnF0Jk/qwr6aBJNl5KD2n0GovLlfeQ/W46L4U/w=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'رفيده شمروخ', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=KfSJJusUivHemtR938nFUA=='],
    ['lect', 'خوله عمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Ne4+7okafgCCPlGK1SvtIg=='],
    ['lect', 'روز القاسم', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QXMotFHC4I578gSob8P7kQ=='],
    ['lect', 'مازن ابو زاهر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=b1Q9wXRHnjWnlPSC8PDMbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=6mUHcOiTRtVxBcnDqXjJTiKaxsJVSjbooRoACrDa8N8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سماح مساعده', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Mfuh4h4nxzcnSFMa1JQkiQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=L0GWTHmBiLqH1cppX/RADQbj9fKI4Duz3E+tYs5atVk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'نوال الزبن', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TfS/PB86ZNJ7nFt2a0BdVw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=xlTq7tiRLfbTExawGn1KgJdD/hTZSHjISJiu9n0FmV8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سارا العمري', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=tnq7n7lH7kvORrKr72aJDQ=='],
    ['ta', 'مازن حمدان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/776gs6YBUZNJit3pTWvnQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OlH/fppokRbtaLxFLPliLnLweo75zui/nDX2nBovu7s=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'بسام صبيح', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WBxjeE70Z/7N/upFweasQw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=4ikrAWHLVTxDit/AeaZZtOXB4vLutdXsLMXFeb54RpM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'عبدالله الزعبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=23uC7uHFepCHdglENWjqOA=='],
    ['ta', 'صفاء المقبل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=3k4Fmt03HWCLHs4MB7DXNA=='],
    ['ta', 'الفيرا الدويري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=EmQfXjf9f9V/wzKPxK0eDQ=='],
  ]),
  ...make('eng', 'قسم الهندسة المدنية', [
    ['prof', 'زياد ابوحمته', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2mVd2VhL7Cnl7ScpDkd4Ew==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=lg6ii9HoMcPKttiFlmn9/Arh61Fo5UQ63zQP+P/wof0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'وليد بني سلامه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vGL/tKygKvVx5rPsiQpbFQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=cX7Vw9PcjdAh0aThJPvB5u16EAy3zN3y0igZkZHhHnQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'رائد الشرع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=RNRpng+jRGmnAIlCRuGGaA=='],
    ['prof', 'نافذ عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=98QlIAAb5R9UVOlzlkzh7w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=7LnmSOG2XS3Dim+m2cZLTK0xohWNcnzK0oGqzTsID8Q=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد عواد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=OO7IHqcs356wsau5LgU0mA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=wMrVJTTACdfKuMMx7PhEakbRwK6L25q9BEdRDq8Ylsc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'امجد ياسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=luNF/WzPIybslZtcldu5tg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=VkKSL1oa5oKg7WnSu4yJ/4Zo5uHVq3lC1YhQ5bJqxjM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عمر قطيشات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=D1TFYf5GLMuWcKE0oInQOg=='],
    ['assoc', 'عيد السهاونه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1MFxcn+MNFT0hxP1Qls/+Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=V2wGRkn0RonDgMM+Qqwj/pkjLIsHjsD4ZiBq17XH3hw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'جمال العدوان', 'تكليفه مدير دائرة الهندسة في وحدة اللوازم والاشغال', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=d05Vn7W5AFrLHE+U8Fp/zw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JVtWU3kayjEzRBE0WOp5T2IjfM8Oa5B1dRxTqgYesto=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'احمد ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=gU1H+jHkRbVn1XMgyOR6UQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=hV3Uc66dKGhG2zan73cnarvLD47WBeU6TFOXXnfkRgc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'دانا ابو ديه', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I2dmOxaaPhcKw2czkFWeNw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TemgPQVByYfqVQqepIsqsM9QDWIQreyT1OZmrcglyiQ=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'فاروق مرقه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=jrnByQeZsTJ5so+BTPkmNw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=laiaTcO613L0R6ZokUYXpXZS92qkn3P8KT/Wc3Ii3XU=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'يسرى الحديدى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=9cTHOBOKwadLXFxe+zRJdQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=o9inST7Rj3VOr9nrBbfhlPAasxxEGDO23Ioya0n0cE0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'اماني الطعامسه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=cf30VJ1uS0RuHAnV0qDDNA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ZJuOaoqrBtvFKKu0sVBtt7XwCE/y2FHEBpnJeYL8eQc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'سلام الكساسبة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1mEQ1hVp3q3By0vfSWCrFg=='],
    ['lect', 'دانا عبد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DEytxmjKNFhDOaZSJljHZg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pJgZ9gysgsaC5V/NjnQI1pAbTKXDmoyZkOk1f2tLt4Q=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'اسلام الخرابشة', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=/IW0Wa8R0CZy1MteVCumDQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=tul/UZUPqt7L+7AKTkcE48v7WKyiqYz8RTLmeGIOcpY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'علي المحاميد', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=SUDsEL53ZAQ/GOdqVev2PQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=RVWBWvphA1PUzS/l19CNzmweOq8akJni1bgn3Zr4+Tw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'الاء ابو رمان', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=l307cf6WMZdirU0fnhVpmg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=js4QFJeOSyfGaT8L83JJ4YmnkwX5fQt/LcpC6sCOaJ8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'انس الزيود', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=2b3P2TmWTz3KLvAa+RQuMA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=DBzIkyztarT+n6BkIkAhxal/HPz30niAVlj4WjxyA9U=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'رهف الحناقطه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VcuLU9+164bDaG5A6E3Hsg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TNLctM4eKtJ/YZSw/lFD0S+EuC6Z9ff+Pb1bU410VY4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'هدى قبلان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=ym+M7QGivUgp1MYqpce0Gg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=RLsrTB9ivqZsyfCpR4caUozderlU8YDMFxN7oIIqAyM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم الهندسة الكيميائية', [
    ['dr', 'زكريا القضاه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kXALbkxHoJBAdoyib4FyrQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=P/G64zhxuSUnsvYlZrXSNxNFvg+jCCgK2behRs+S8Cw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'وعيد عمر', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Up6ZzSsxlyx5NmQk6yREaw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=/ScNHrPsLLy5nLoSNxGtx2A9Ty41/VBsyc3cpMep7H0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد ابوديه معتوق', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=yNS0A2QVFUraQlM0l92/SQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ie69mW75e2lDshe7ty5hYlxbvbZo7doipYcr16GBpbM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد شواقفه', 'نائب عميد كلية الهندسة التكنولوجية للشؤون الاكاديمية', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qMH5uZ1sYxr5r/bWJi5clA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=emY0lXezb2rNnCxjfA1XGRLXU+/bPA9orrq+6zz+wSc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'مازن ابوخضر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=nYysYqEZz14n/cw6UDEkBA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Ikfvi45c3e1btfaa6alDp71ahwsDWIz2N5PFArWeCI0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'زيد العنبر', 'نائب رئيس للشؤون الاكاديمية والتعليم التقني', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Kh8AJVLCe0BtGEL5VnAl2A=='],
    ['prof', 'عمر العايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=1ouifUY4NlK6efX8qMx/lw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=JfMn4tX9sAaHhaEIvuJ0+IJfcNVmLvITctABQm4XW3c=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'بنان هديب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0dAb0wqh8TLhjZ8mJu2gEg=='],
    ['assoc', 'ابراهيم سليمان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=z5YYWOxdwKAt1l2e21WRbg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=/rMTRk6HezeUgWkhXl9MPFiPXeSeoXzzIo1l4ie9dcE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'انشراح دعنا', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=VjjFXDx9AXQXSXuG1R0cjw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=qV1xUPzPZy0+NbNJCn4uF3nDreZKnccoJR/BUFE2XrM=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'مها الرجبي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=8St3DY5d+574rmTD9Xv8fw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=MMTrE9BPTbpkCEW/vLvQUbkSK+bB8sOVqdQw26IzjmY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'اسماء عيسخان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=73Rd3DtC4XHAey5aXC55Iw=='],
    ['lect', 'ياسر عبدالهادي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=YejL/ze5/qNN9P3NLHA/8w=='],
    ['ta', 'بسام ملكاوي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vRxA8lMHgxhu8HH5hSoONQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=TnV7mVvE/UyNbyMqIbFjZleIarfFQ+MfUUhG4zFKF2k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('eng', 'قسم هندسة الميكاترونكس', [
    ['prof', 'مهدي الشماسين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=c4KSnlHknetOWwNuA9Se2w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Wsg0IVgukKh/LD94BCllduX+vnPEOjswoSBNnNjbDeA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'زائر ابو حمور', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=AaDVXwdZivf2v/acWQe1qw=='],
    ['prof', 'طارق يونس', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=CNicmh+lJBUgJG4foBvNBg=='],
    ['prof', 'ابراهيم العدوان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=vhuyGn/xWwW9c2c01JNfUA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=iccFuUl57LQ4yZNjDVKWu94S0TwfOLkX6eW03rO86JY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد الخوالده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=p6HtnwPXIBV+LZ5C0Yc6aQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=PBXmC3/Xiu9Bzkh5BITGs+SOgbYVOywPyXOKqegD25k=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'غازي القريوتي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=rgAu14+i/Aujob79o0M27g=='],
    ['assoc', 'محمد خريسات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Gt0B03+CiqffD7jiLosDUA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=KXSvktlfjI+BwmKv/1EhupwQwbn6hTl1GXOeFKTt8/o=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'زياد الاسمر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=4L4UbM1fuA48zTr4/RKJ3w==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=gOLsCf4vs+/T3D+cYngG072yF8C5e9ZhSBI53+Sa+rc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'منذر كنعان', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Pg9LJOKGsoeM5S+P/4nxeQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=H4pWQxQBLL1oZOor10zUMu6QoBY9Ln10Ef51FlRYKLk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('sci', 'قسم العلوم الأساسية العلمية', [
    ['prof', 'زياد العليمات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=J+eanuTbXY1D+AOXIm6iuQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=rzRjntMQ3X1ASqCk6D5vnbZZvR4WnWLZnqWjyAtPbnk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'جعفر العمري', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=FypJwcKrFenmjlgMEFPivw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=+22cmRY7gbEXxxT/rk6RsMztVugGFl/J/IbsznUcdAI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'مفلح الحميديين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=0YXT2rLoBwaTymY7rYVVcg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=ktrM8any5A7bxYYU9AJqtb5BqAk57HkdGEXSQHn+ab0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'منصور نواصره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=TxKjlc4bvPmTSpRfyBEzzg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=YmN4brxV0UUmbsgvzmZeU4hRXgFJK5kl9NKqmydw5s4=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'علي الشوابكه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=B9Wctiu3bpZxp2tDTX9rbw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NfbkJ2EoNJkIsrYehrnEJgxvtQ3XGDXdJhZjy9SzW3E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'محمد ناصر', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Q3VK4oFgmEpqYXTS4bsCRg=='],
    ['prof', 'غالب جمعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=POuOrTYPQdqeUfzHVtBzVQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=W8GDFzJ3IFv5eOFEU3U9EpgjRETW/RXQCpzi3sbYYX8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'وسن ال غربه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=I/8JUcynKHEpiQEwdIFF4A=='],
    ['assoc', 'عمر بدير', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOUQ8K8zQwXfpKgwXoI2Tw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=NWF6N8O67MzlAI5DkX5vQKZsDuuAEK6K55PETOBJclc=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'عمر العبيدات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=t/kH3cIJopHS6SA06Lzdhw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=Ytc+W3Ng3MmzOtMX7LyujG561I/Qm90DLCi7Srr6VAE=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'مأمون الحرايزه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=WYCQvKqoj5kRKsuAijeH+Q=='],
    ['asst', 'سكينه الرواشده', 'رئيس قسم اكاديمي - رئيس القسم', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=h4ofbbnNp6VS+3m+HRHEwA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=3CLheTDwe0hxniYN3nbMsZbc6jRAZx75B1NYpsVOrJY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['asst', 'ايمان ابو التين', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=DcL2w5ZhKuxapUf2yTLrHg=='],
    ['asst', 'ريم دبايبه', 'محاضر متفرغ', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HFtrHNdkKW0OR4PDwXkqgA=='],
    ['lect', 'شادي شواقفه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=7uazB30e2Q5gFmyNk4sPiw=='],
    ['lect', 'عمار عيسى', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=BXO0dyYfoou9b6jqr/utRA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=IaF7wg/My3YC4u3JopJ59tywh6mJM7O1/JRTO1ViA3Y=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'كامل فليفل', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kzJfsBPK1kB9PTBiQlx1jA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OyoY3STt/+J4Zp80HYexv2V/J5oe576XU6AqwAppTiY=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'هبه العمايره', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=qRkcfAKClbTbHd4f6NrwSg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=dMo7ffsWBglmREfQzt8aqRtYGLaLas+v+9wu92BEo7o=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'احمد ابوزايد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=6PAKUqu4Hmbp0yBfd6+hCw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=pP0AeXJEzx2erZayE3WKSLFRWxbCniVi3wiSlQTU0o0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
  ...make('hum', 'قسم العلوم الأساسية الإنسانية', [
    ['prof', 'احمد الربابعه', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Y2BzQ/mn4Rh1ptC2sh6Ufg==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=HFwBJl8lTq9DRS+UQTrKJsyX0tgOFtUTuC+Es2H1xeI=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'احمد النعيمي', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=QEzJbfRsKJygKJ+Frr7vgQ==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=WDa2Io5fCiIeBgGGMOgvFC7JmCh1hNIEBHbjSb3d3Yw=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'عبدالرحمن الفواز', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=MiooAzn8r0kzbrx6uErT4g==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=z7fRaUnwZvZ3Uwm9qUsN+Ux1od42qaJ6dk8Vfgf8rJ8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['prof', 'نايف الجبور', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=wbvYFHoeE020Df0IHCSlyA==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=VJN1nSOVHZzmSp+KisG/3QfsGGTdKUwJpd0N6JHd2iA=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد خطاب', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=Yxr6o3X9xY+X0BdEUpko1Q==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=34jKjsiSefLs/VKoDDAtUI5KMCy57ekm9o3LS6t/W2I=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'محمد الذنيبات', 'رئيس قسم اكاديمي', 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=kwBHiJDpOldeaTZegMYXCw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=oMHsEXaSlLPXQAkxYP46c4OM4hpM69cjLDBqrJz9dJ0=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['assoc', 'ايمان القبيلات', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=HWhFq+8PZxTs2Zp9g88xJA=='],
    ['lect', 'نبيهه الشروع', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=eIP6lpxy9cHyEFjGLIMFew==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=vcGeWGs0YM5Z9lkdxjWhOhqfHaBlbrh5ftx5rmcJcK8=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['lect', 'نضال المساعيد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=UvxTsIjKLAJyjqM61hdCdw==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=OywWduptSU/y5Wc3cwx/3ZA85u5WLVOaDsZmVUyC17E=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
    ['ta', 'كوثر الرقاد', undefined, 'https://www.bau.edu.jo/academic/Academic_Profile.aspx?lang=en&userid=zOtvOzZmkY4BuAQttklW0A==', 'https://filesrvc.bau.edu.jo/FileViewer.ashx?fid=kX1IhJChnKMoADvElsu/d0rds1/riRDFPwMh/EcIwPk=&sid=q2FUsyyhw+Lsz0hxPB7YNw==&did='],
  ]),
];
