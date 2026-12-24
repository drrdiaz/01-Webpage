(() => {
  // Public post summaries, 18 December 2026. Keep source order.
  const rvSynced = [{"id":"7541722619658616832","siteId":1000008,"title":"Brain metastases: how well does postoperative radiotherapy control resected brain metastases? AURORA-1","day":"2026-12-24","url":"https://www.linkedin.com/feed/update/urn:li:activity:7541722619658616832/"},{"id":"7541050994093359104","siteId":1000007,"title":"Prostate cancer salvage radiotherapy: does ERG expression predict benefit from adding anti-androgen therapy? (Luo et al., JNCI Cancer Spectr 2026, NRG/RTOG 9601)","day":"2026-12-22","url":"https://www.linkedin.com/feed/update/urn:li:activity:7541050994093359104/"},{"id":"7540947975540289536","siteId":1000006,"title":"Lung cancer radiotherapy: does tumour boundary blur predict contouring disagreement and local failure?","day":"2026-12-22","url":"https://www.linkedin.com/feed/update/urn:li:activity:7540947975540289536/"},{"id":"7540894430908821505","siteId":1000005,"title":"Oesophageal squamous cell carcinoma: does adding tumour regression grade fix ypTNM staging? (Xuzhang et al., Int J Radiat Oncol Biol Phys 2026)","day":"2026-12-22","url":"https://www.linkedin.com/feed/update/urn:li:activity:7540894430908821505/"},{"id":"7540743427114778624","siteId":1000004,"title":"Postoperative SRS nonreceipt after brain metastasis resection (McKenna et al., J Neurooncol 2026;180(3))","day":"2026-12-21","url":"https://www.linkedin.com/feed/update/urn:li:activity:7540743427114778624/"},{"id":"7540519329860132865","siteId":1000003,"title":"eviQ protocol 4417, pelvic and abdominal lymph node oligometastases stereotactic EBRT (version 1)","day":"2026-12-21","url":"https://www.linkedin.com/feed/update/urn:li:activity:7540519329860132865/"},{"id":"7540169147691778051","siteId":1000002,"title":"Shariat et al., SunRISe-2: gem-iDRS plus cetrelimab vs trimodality therapy in muscle-invasive bladder cancer","day":"2026-12-20","url":"https://www.linkedin.com/feed/update/urn:li:activity:7540169147691778051/"},{"id":"7539794047759212544","siteId":1000000,"title":"Jung et al., STEREO, SBRT vs radiofrequency ablation for small hepatocellular carcinoma (phase III noninferiority)","day":"2026-12-19","url":"https://www.linkedin.com/feed/update/urn:li:activity:7539794047759212544/"},{"id":"7539558829144023040","siteId":1000001,"title":"Raad et al., pooled analysis of randomised trials of locoregional therapy in de novo metastatic breast cancer (Critical Reviews in Oncology/Hematology)","day":"2026-12-19","url":"https://www.linkedin.com/feed/update/urn:li:activity:7539558829144023040/"}];
  const posts = [
    [1,"Head and neck contouring: do experts agree when they start from the same GTV?","Practical Radiation Oncology study of 32 experts across 11 countries contouring T1N2 tonsil and nasopharyngeal cases from a shared GTV and OAR set; highest agreement on CTV1, widest variation in elective nodal volumes and OAR trade-offs."],
    [2,"Prostatectomy or radiotherapy? An 18-year Stockholm cohort on prostate cancer mortality","Journal of Urology cohort of 17,778 men treated curatively (2005–2023) comparing radical prostatectomy and radiotherapy; notes baseline age and risk differences, neoadjuvant hormone therapy rates, and need for dose/ADT/era-specific detail."],
    [3,"SUPR-3D: does VMAT beat simple palliative RT for bone metastases in the lower spine and pelvis?","Phase III trial from five Canadian centres in the Red Journal randomising 160 patients (8 Gy in 1 or 20 Gy in 5 fractions) to VMAT vs simple palliative RT; no difference in day-5 FLIE nausea/vomiting QoL, though simple RT started faster and VMAT may suit re-treatment, larger pelvic fields, or nausea-prone patients."],
    [4,"REFRAME: Should radiation oncology stop saying “toxicity”?","Joint ESTRO/ASTRO position statement on NextGen Cancer Language in the Red Journal and Radiotherapy and Oncology; highlights replacing \"toxicity\" with \"adverse events\" and testing public-facing terms for risk comprehension."],
    [5,"ChatGPT-5 vs breast tumour board: how well does AI recommend breast radiotherapy?","Breast Cancer Research and Treatment study of 139 non-metastatic breast cancer patients comparing ChatGPT-5 with breast multidisciplinary tumour board recommendations; high overall concordance masked omissions of breast radiotherapy courses, requiring radiation oncology oversight."],
    [6,"Short-course RT with a simultaneous integrated boost in locally advanced rectal cancer: is 5x6 Gy well tolerated?","Practical Radiation Oncology retrospective series of 78 patients receiving 5 x 5 Gy with a 5 x 6 Gy simultaneous integrated boost to primary tumour (watch-and-wait) or lateral pelvic nodes; low acute grade 3 toxicity reported, with need for comparative data against standard 5 x 5 Gy."],
    [7,"SMART ONE: Is SINGLE-FRACTION MR-guided SBRT durable for abdominal and pelvic metastases?","Phase II multicentre update in IJROBP evaluating single-fraction MR-guided SBRT (0.35 T MR-linac) across 30 patients (32 lesions); low local failure at median 41.9 months, with 46.7% requiring online adaptation for bowel constraints."],
    [8,"What a time to be alive: ChatGPT can now run your Mac by voice. Is radiation oncology ready for it?","Commentary on OpenAI's voice-driven desktop mode (Skydive) on Mac, weighing workflow potential against screen capture retention and data privacy/HIPAA/OAIC guidance."],
    [9,"Can moderately hypofractionated online adaptive chemoradiotherapy shorten cervical cancer treatment?","Prospective single-arm IJROBP study of 30 cervical cancer patients receiving daily online adaptive RT (43.35 Gy in 17 fractions with nodal boost to 54.40 Gy) plus cisplatin and brachytherapy; shorter external beam duration compared with historical IMRT, awaiting randomised confirmation (such as SWIFT-1)."],
    [10,"Locally advanced cervical cancer: can neoadjuvant chemotherapy plus surgery replace chemoradiotherapy? A meta-analysis of 10 RCTs","Meta-analysis of 10 RCTs (3,299 patients) in Journal of Obstetrics and Gynaecology Research showing inferior 5-year PFS for NACT plus surgery vs concurrent chemoradiotherapy, reinforcing CCRT as standard definitive care."],
    [11,"SEaSTORM: Should grade 2–3 meningioma receive more than 60 Gy to gross disease?","ISRS-ESTRO guidelines in Radiotherapy & Oncology combining systematic review/meta-analysis and Delphi consensus on dose escalation above 60 Gy EQD2 in WHO grade 2–3 meningioma; highlights potential local control gains balanced against late toxicity near critical organs at risk."],
    [12,"Can PET decide who skips radiotherapy in limited-stage DLBCL? 10-year BC Cancer results at ASH 2026","ASH 2026 10-year follow-up of 505 limited-stage DLBCL patients on a PET-adapted pathway after R-CHOP, discussing interim PET guidance and higher-risk subgroups."],
    [13,"Childhood Cancer Survivor Study: thyroid radiation dose and later thyroid cancer risk","JNCI analysis of 22,971 five-year childhood cancer survivors examining thyroid dose thresholds (such as 5 Gy or higher), sex, age at exposure, and long-term risk."],
    [14,"PUMA: Can MR-guided adaptive radiotherapy make dose escalation workable again in stage III lung cancer?","Phase I trial in Radiotherapy and Oncology testing weekly online adaptive isotoxic dose escalation up to 70 Gy in stage III NSCLC, assessing feasibility, on-table time, and toxicity."],
    [15,"Eight breast cancer studies on doing less, in 75 seconds.","Overview of eight SABCS 2026 breast cancer de-escalation studies (PROSPECT, NSABP B-51, POSNOC, ADARNAT, NEONOD2, AMATERAS-BC, OTHAR, and Florence)."],
    [16,"The RadOnc Five, Special Edition: SABCS 2026. Can we do less radiotherapy, and less surgery?","Special edition breaking down key findings, practice implications, and evidence gaps across eight SABCS 2026 breast studies."],
    [17,"INTRAGO II: Does a 30 Gy IORT boost increase radiation necrosis in newly diagnosed glioblastoma?","Secondary analysis of INTRAGO II in Brachytherapy evaluating MRI-assessed radiation necrosis after 30 Gy intraoperative RT boost in glioblastoma."],
    [18,"Will more data help AI predict urinary frequency and urgency after MR-Linac radiotherapy?","IJROBP analysis using MOMENTUM MR-Linac registry data to model 3-month urinary frequency and urgency after pelvic radiotherapy."],
    [19,"Unresectable soft tissue sarcoma: can hypofractionated radiotherapy achieve local control, and at what late cost?","Phase II IJROBP study of hypofractionated radiotherapy in unresectable soft tissue sarcoma balancing local control against late grade 3 or higher toxicity."],
    [20,"OTHAR: Can one week of breast cancer radiotherapy replace three weeks when regional nodes are treated too?","SABCS 2026 phase III non-inferiority trial comparing 26 Gy in 5 fractions vs 40 Gy in 15 fractions with high regional nodal irradiation coverage."],
    [21,"PROSPECT at 10 years: can MRI select women who skip radiotherapy?","SABCS 2026 10-year results of PROSPECT (ANZ 1002) evaluating preoperative MRI selection for omitting radiotherapy in early breast cancer."],
    [22,"POSNOC: omitting axillary treatment for 1–2 positive sentinel nodes","SABCS 2026 randomised trial examining omission of further axillary treatment in early breast cancer with 1–2 sentinel node macrometastases."],
    [23,"I built my own music chart app. I never wrote a line of code.","Reflection on building a custom music chart app with Claude through conversational prompting."],
    [24,"The Weekly Five | Edition 01: five radiation oncology papers in 60 seconds","Weekly roundup highlighting five radiation oncology papers."],
    [25,"JCOG1806 (AMATERAS-BC): no breast or axillary surgery after clinical complete response in HER2-positive early breast cancer","SABCS 2026 / JCO study of omitting surgery after clinical complete response in HER2-positive early breast cancer followed by radiotherapy."],
    [26,"AI contouring of brain metastases: less manual editing, but detection of small lesions remains limited","Neuro-Oncology comparison of commercial AI versions for SRS brain metastasis detection and contouring, noting lower manual editing alongside lower sensitivity for lesions under 3 mm."],
    [27,"The 3-year pilot update of the ADARNAT trial","Pilot results comparing axillary radiotherapy vs axillary dissection when sentinel nodes remain positive after neoadjuvant therapy."],
    [28,"NSABP B-51/RTOG 1304: 8-year update ahead of SABCS 2026","Eight-year NRG Oncology update on regional nodal irradiation in cT1–3 N1 breast cancer converting to ypN0 after neoadjuvant chemotherapy."],
    [29,"Florence 15-year results for five-fraction partial-breast irradiation","eClinicalMedicine 15-year outcomes for 30 Gy in 5 fractions partial-breast irradiation vs whole-breast radiotherapy."],
    [30,"I Built My Own Music Chart App with AI, but I Never Wrote a Line of Code","Story behind creating a personal weekly Top 40 chart application with AI."],
    [31,"Auto-contouring of organs at risk / MSK anal and rectal cancer CTVs","JNCI Cancer Spectrum study evaluating deep-learning target volume delineation for anal and rectal cancers."],
    [32,"Bulky cervical cancer brachytherapy (SEER analysis)","Red Journal SEER analysis of brachytherapy utilisation and survival across cervical tumour sizes."],
    [33,"Australian RICE feasibility trial of MR-guided, single-fraction neoadjuvant partial-breast radiotherapy","Radiation Oncology report on preoperative single-fraction MR-guided partial-breast radiotherapy and post-surgical wound/cosmetic findings."],
    [34,"Canterbury regional cancer service radiotherapy delays (RNZ)","Commentary on RNZ reporting regarding radiotherapy wait times and workforce/equipment pressures in Canterbury."],
    [35,"Meta-analysis of metastasis-directed SBRT in oligometastatic prostate cancer","Radiation Oncology meta-analysis of randomised phase II trials of metastasis-directed SBRT in oligometastatic prostate cancer."],
    [36,"Deep learning model predicting recurrence after SBRT for early-stage NSCLC","Radiotherapy & Oncology study combining clinical, dosimetric, and imaging features to predict recurrence after lung SBRT."],
    [37,"The Weekly Five · Edition 01","Introductory post for The Weekly Five weekly radiation oncology roundup."],
    [38,"Should endocrine therapy wait until breast radiotherapy is finished? (JCO review)","JCO systematic review on sequencing endocrine therapy with breast radiotherapy."],
    [39,"Predicting who will recur after lung SBRT (deep learning model)","Follow-up/related post on deep learning recurrence prediction after early-stage NSCLC SBRT."],
    [40,"NEJM review on comprehensive cancer pain management","Commentary on coverage of palliative and stereotactic radiotherapy within a comprehensive cancer pain review."],
    [41,"RHAPSODY: salvage nodal RT for PET-detected recurrence after prostate RT","JAMA Network Open randomised phase II trial of 15-fraction vs 25-fraction salvage nodal radiotherapy with simultaneous boost."],
    [42,"INSPIRE-LM: radiotherapy followed by intrathecal trastuzumab and pertuzumab","Lancet Oncology phase II trial for HER2-positive breast cancer with leptomeningeal metastasis."],
    [43,"PROSINT 5-year outcomes (24 Gy single fraction vs 45 Gy in 5)","Red Journal pooled analysis of 5-year safety and biochemical outcomes for single-fraction vs five-fraction prostate SBRT."],
    [44,"Single Shot Liver: single-fraction MR-guided SBRT for liver metastases","Red Journal prospective phase II study of 28 Gy single-fraction MR-guided SBRT in liver malignancies and metastases."],
    [45,"Chatbots answering oesophageal RT side effects (Scientific Reports)","Evaluation of four large language models responding to oesophageal radiotherapy adverse-effect questions."],
    [46,"Icon Cancer Centre Maitland 5th anniversary","Reflection on joining Icon Cancer Centre Maitland in November and celebrating the centre's fifth anniversary with the team."],
    [47,"ESTRO–EAU–EANM Delphi consensus on PSMA PET–CT in prostate cancer","Lancet Oncology Delphi consensus on integrating PSMA PET–CT into radiotherapy decisions for prostate cancer."],
    [48,"Phase 3 trial: definitive-dose vs low-dose thoracic RT in stage IV NSCLC","Radiotherapy and Oncology phase III trial comparing 70 Gy vs 50 Gy thoracic radiotherapy in stage IV NSCLC."],
    [49,"Phase II trial: SBRT for oligoprogressive metastatic renal cell carcinoma","Red Journal phase II trial of SBRT to oligoprogressive lesions while continuing first-line systemic therapy."],
    [50,"Skeletal muscle dose-volume thresholds for 3-fraction bone SBRT","Red Journal secondary analysis exploring muscle dose constraints in three-fraction bone SBRT."],
    [51,"American Radium Society Appropriate Use Criteria: PORT for N2 NSCLC (Part 2)","Adjuvant management recommendations for technically resectable/medically operable stage III NSCLC."],
    [52,"American Radium Society Appropriate Use Criteria: resectable stage III NSCLC (Part 1 & Part 2)","Upfront management guidance alongside the adjuvant companion paper for stage III NSCLC."],
    [53,"Explainable AI for pneumonitis after RT and immunotherapy (IJROBP)","Multicentre study examining low-dose lung topography and pneumonitis risk after chemoradiation and immunotherapy."],
    [54,"STERIMGLI: HFSRT plus durvalumab vs HFSRT alone in recurrent glioblastoma","Randomised phase II trial evaluating hypofractionated stereotactic re-irradiation with or without durvalumab in recurrent glioblastoma."],
    [55,"RANZCR member survey: AI, motivation, and burnout","JMIRO survey findings on AI adoption, clinician autonomy, and burnout among radiologists and radiation oncologists."],
    [56,"Meta-analysis: partial-breast vs whole-breast irradiation","Systematic review and meta-analysis of 12 RCTs comparing partial-breast and whole-breast irradiation techniques."],
    [57,"Uncertainty-aware AI identification of malignant lymph nodes on CT","JCO Clinical Cancer Informatics study of a CT-based AI model with uncertainty flagging for nodal assessment."],
    [58,"ESTRO Reirradiation Focus Group lung reirradiation webinar","Announcement of an ESTRO case-based webinar on lung reirradiation."],
    [59,"34 Gy single fraction vs 54 Gy in 3 fractions for early-stage NSCLC","Clinical Oncology propensity-matched analysis of single-fraction vs three-fraction SBRT for peripheral early-stage NSCLC."],
    [60,"Chlorophyllin for toxicity prevention during TNT in rectal cancer","JAMA Oncology phase II placebo-controlled trial testing chlorophyllin during total neoadjuvant therapy in rectal cancer."],
    [61,"HER2 ADC and SRS for breast cancer brain metastases","Journal of Neuro-Oncology retrospective series examining symptomatic radionecrosis with concurrent vs sequential HER2 ADC and SRS."],
    [62,"Oncology Brothers rectal cancer treatment algorithms","Short discussion covering rectal cancer management strategies including TNT, selective RT, watch-and-wait, and immunotherapy."],
    [63,"NRG-LU002: maintenance vs local consolidation in oligometastatic NSCLC","JCO phase II trial of maintenance systemic therapy with or without local consolidative therapy in limited metastatic NSCLC."],
    [64,"ASTRO/PRO review on radiotherapy for hepatocellular carcinoma","Practical Radiation Oncology review on patient selection, dosing, motion management, and liver constraints in HCC."],
    [65,"Cochrane review: NACT + surgery vs CRT in cervical cancer","Cochrane review comparing neoadjuvant chemotherapy plus surgery against chemoradiotherapy in locally advanced cervical cancer."],
    [66,"ERS guideline on lung cancer in patients with IPF","European Respiratory Journal guideline on managing lung cancer in patients with idiopathic pulmonary fibrosis."],
    [67,"PACE-NODES: prostate and pelvic nodal SBRT vs prostate-only SBRT","Lancet Oncology early adverse event report comparing prostate-only vs prostate plus pelvic nodal SBRT."],
    [68,"Abdominal reirradiation: practice principles from ReCOG","Practical Radiation Oncology cases and principles on abdominal reirradiation and dose summation."],
    [69,"Contour Clinic: postoperative pelvic RT for endometrial cancer","Practical Radiation Oncology contouring guidance for postoperative pelvic radiotherapy in endometrial cancer."],
    [70,"DOSIS spine SBRT analysis (segment vs GTV-based target volumes)","Red Journal post hoc comparison of GTV-based vs segment-based high-dose volumes and vertebral fracture outcomes."],
    [71,"Hopkins study: ChatGPT linac scheduling","Medical Physics simulation and retrospective analysis using ChatGPT to reduce linear accelerator schedule gaps."],
    [72,"ARO 04-01: mitomycin/5-FU vs cisplatin/5-FU in H&N cancer","Red Journal long-term trial results comparing mitomycin/5-FU and cisplatin/5-FU with hyperfractionated accelerated RT in head and neck cancer."],
    [73,"HypoMast-IMNI: postmastectomy RT with internal mammary node irradiation","JCO randomised phase III trial comparing hypofractionated vs conventionally fractionated postmastectomy RT including internal mammary nodes."],
    [74,"SRAM randomized phase II trial 12-month update","Updated 12-month toxicity and patient-reported quality-of-life results from once-weekly pelvic-inclusive prostate SBRT vs conventional IMRT."],
    [75,"ESTRO guideline on radiotherapy in Merkel cell carcinoma","ESTRO guideline covering staging, dose fractionation, margins, timing, and omission criteria in Merkel cell carcinoma."],
    [76,"FDOPA PET and MRI for glioblastoma tumour delineation","IJROBP study assessing FDOPA PET and diffusion/perfusion MRI relative to contrast-enhancing tumour margins in glioblastoma."],
    [77,"CSCO-ASCO guideline for stage IB to III nasopharyngeal carcinoma","JCO guideline update for stage IB to III nasopharyngeal carcinoma covering imaging, induction/CRT, and adjuvant options."],
    [78,"UNION trial: short-course RT + camrelizumab + CAPOX in rectal cancer","Lancet interim phase III trial results evaluating short-course radiotherapy with immunotherapy and CAPOX in locally advanced rectal cancer."],
    [79,"ASTRO hypofractionation guideline for localised prostate cancer","ASTRO guideline recommendations on moderate hypofractionation and SBRT for localised prostate cancer."],
    [80,"JCO paper: SABR vs surgery for operable stage I NSCLC","Emulated target trial analysis using English national data comparing SABR and surgical resection in stage I NSCLC."],
    [81,"Starting as a Radiation Oncologist at Icon Cancer Centre Maitland","Announcement of starting as a Radiation Oncologist at Icon Cancer Centre Maitland serving the Hunter region."],
    [82,"ASTRO updated prostate radiotherapy guideline","Post highlighting updated ASTRO guidance on shorter prostate radiotherapy courses and SBRT."],
    [83,"DeLLphi-305 (ES-SCLC, ESMO)","ESMO/NEJM findings on tarlatamab plus maintenance durvalumab in extensive-stage small-cell lung cancer."],
    [84,"Last day with GenesisCare in Rockhampton","Farewell post marking the conclusion of three years with GenesisCare in Rockhampton."],
    [85,"Perirectal nodes in prostate cancer (Shen et al.)","Post reviewing perirectal nodal CTV delineation figures and rectal motion considerations."]
  ];
  const browser = document.querySelector('#archive-browser');
  const fallback = document.querySelector('#post-list');
  const originals = new Map();
  for (const link of fallback.querySelectorAll('a')) {
    const title = link.querySelector('span')?.textContent.split(' · ')[0];
    if (title) originals.set(title.toLowerCase(), link.href);
  }
  const input = browser.querySelector('input');
  const status = browser.querySelector('output');
  const results = browser.querySelector('.archive-results');
  const [prev, next] = browser.querySelectorAll('button');
  const sites = {
    Prostate:[2,35,41,43,47,67,79,82,85],
    Breast:[5,15,16,20,21,22,25,27,28,29,33,38,42,56,61,73],
    Lung:[14,36,39,48,51,52,53,58,59,63,66,80,83],
    'Head & neck':[1,72,77],
    CNS:[11,17,26,42,54,61,76],
    GI:[6,31,44,45,60,62,64,68,78],
    Gynaecological:[9,10,32,65,69]
  };
  const select = browser.querySelector('select');
  for (const site of Object.keys(sites)) select.add(new Option(site, site));
  const feed = new URL('recent-activity/all/', document.querySelector('#linkedin-archive .profile').href);
  const all = browser.querySelector('.archive-all');
  const size = 3;
  let start = 0;
  let expanded = false;
  const archive = posts.map(([id,title,text]) => ({
    id, title, text, tags:Object.keys(sites).filter(site => sites[site].includes(id))
  }));
  archive.unshift(...rvSynced.map(p=>({id:p.siteId,title:p.title,text:'',tags:[],url:p.url})));
  let matches = archive;

  function render() {
    const end = expanded ? matches.length : Math.min(start + size, matches.length);
    prev.disabled = start === 0;
    next.disabled = end === matches.length;
    prev.hidden = next.hidden = expanded || matches.length <= size;
    all.hidden = matches.length <= size;
    all.setAttribute('aria-expanded', expanded);
    all.textContent = expanded ? 'Show fewer posts' : 'Browse all ' + matches.length + ' posts';
    status.textContent = matches.length === 1 ? '1 post' : matches.length ? (start + 1) + '–' + end + ' of ' + matches.length + ' posts' : 'No posts found';
    results.replaceChildren();
    for (const {id,title,text,tags,url:directUrl} of matches.slice(start,end)) {
      const row = document.createElement('div');
      row.className = 'post-preview';
      row.id = 'post-' + id;
      const tag = document.createElement('div');
      tag.className = 'post-author';
      tag.textContent = tags.join(' · ') || 'Dr Rodrigo Diaz';
      const heading = document.createElement('h3');
      heading.textContent = title;
      const body = document.createElement('p');
      body.textContent = text;
      const url = directUrl || originals.get(title.split(':')[0].toLowerCase());
      const link = document.createElement('a');
      link.href = url || feed.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = url ? 'Read post on LinkedIn' : 'Browse my LinkedIn posts';
      row.append(tag, heading, body, link);
      if (text.length > 130) {
        const more = document.createElement('button');
        more.textContent = 'Read summary';
        more.setAttribute('aria-expanded',false);
        more.onclick = () => {
          const open = row.classList.toggle('unfold');
          more.setAttribute('aria-expanded',open);
          more.textContent = open ? 'Show less' : 'Read summary';
        };
        body.after(more);
        row.classList.add('excerpt');
      }
      results.append(row);
    }
    if (!matches.length) {
      const reset = document.createElement('button');
      reset.textContent = 'Clear filters';
      reset.onclick = () => { input.value = select.value = ''; search(); input.focus(); };
      results.append(reset);
    }
  }
  function search() {
    const terms = input.value.trim().toLowerCase().split(/\s+/);
    matches = archive.filter(({title,text,tags}) => {
      const content = [title,text,...tags].join(' ').toLowerCase();
      return (!select.value || tags.includes(select.value)) && terms.every(term => content.includes(term));
    });
    expanded = false;
    start = 0;
    render();
  }
  input.oninput = select.onchange = search;
  prev.onclick = () => { start -= size; render(); };
  next.onclick = () => { start += size; render(); };
  all.onclick = () => {
    expanded = !expanded;
    start = 0;
    render();
    browser.scrollIntoView();
    results.querySelector('button,a')?.focus({preventScroll:true});
  };
  window.insights = {archive, reveal(id) {
    const index = archive.findIndex(post => post.id === id);
    if (index < 0) return;
    input.value = select.value = '';
    matches = archive;
    start = Math.floor(index / size) * size;
    expanded = false;
    render();
    const row = document.getElementById('post-' + id);
    row.querySelector('button')?.click();
    row.scrollIntoView({block:'center'});
  }};
  search();
  fallback.hidden = true;
  browser.hidden = false;
})();
