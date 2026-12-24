// Quantum Krump & KrumpRobot — Academic Research & Project Showcase UX Module

const PREPRINTS = {
  en: {
    label: "English",
    file: "downloads/quantum-krump-preprint.pdf",
    filename: "quantum-krump-preprint.pdf",
    title: "Master Monograph (English · 84 Pages)",
    abstract:
      "We present Quantum Krump, an embodied curriculum, score calculus, theatrical architecture, and Physical AI ecosystem introducing superposition, entanglement, and phase interference via South Central LA Krump street dance, Laban Movement Analysis (LMA), 5-line Benesh Movement Notation (BMN), and category theory. Partner duets, Quantum Picturalism/QCM staves, and Tessa lattices compile in DisCoPy as a †-compact Frobenius category (C_Krump), verified across 114/114 zero-sorry Lean 4.35.0 theorems and staged in 11th Quantum Dimension (20 dancers). Across 49 provenance- and citation-audited lanes, we verify 538,624 physical QPU shots in 190.0 s on 156-qubit IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh: 23.74σ CHSH, 97.36% tomography, 96.34% +111.5σ 4-genre Mermin–Peres vs. 8/9, 105× 151q depth-3 graph-state win, 144.8 kb Toeplitz certified chance, 96/96 + 60/60 [[4,2,2]]/[[6,4,2]] QED break-even, 100% 1-shot 96q Choi-Bell learning, +98.4σ sequential memory, 36/36 3-axis 4q DFS human OPM-MMG, and beyond-FCI 56q PySCF Dual-Materials SQD), Quantinuum Helios-1E-lite emulation (99.41%; 0 physical trapped-ion shots), TypeSafe Jev 1.16 LTSafe 6-lane version replication (0 model regressions), 13 Moth API jobs, HiGHS MILP & (w ≥ 66, k_T ≥ 45) classical ceilings, QK-WM-v2/SwarmWorld (88.67% ACI; N = 0 human RCT subjects), and quantum-free KrumpRobot Unitree G1 control (0 physical robot trials)."
  },
  fr: {
    label: "Français",
    file: "downloads/quantum-krump-preprint-fr.pdf",
    filename: "quantum-krump-preprint-fr.pdf",
    title: "Monographie de référence (Français · 56 Pages)",
    abstract:
      "Nous présentons Quantum Krump, un curriculum incarné, un calcul choréologique, une architecture théâtrale et un écosystème d'IA physique introduisant superposition, intrication et interférence par le Krump, l'analyse Laban (LMA), la notation Benesh à 5 lignes (BMN) et la théorie des catégories. Les duos, portées Picturalisme/QCM et réseaux Tessa se compilent sous DisCoPy en une catégorie de Frobenius †-compacte (C_Krump), vérifiée sur 114/114 théorèmes sans sorry dans Lean 4.35.0 et mise en scène dans 11th Quantum Dimension (20 danseurs). Sur 49 voies auditées, nous vérifions 538 624 tirs QPU physiques en 190,0 s sur IBM Heron r2 156q (ibm_fez, ibm_kingston, ibm_marrakesh : CHSH à 23,74σ, tomographie 97,36 %, Mermin–Peres 4 genres 96,34 % +111,5σ, gain 105× d'état-graphe 151q, [[4,2,2]]/[[6,4,2]] QED, Choi-Bell 96q, DFS 4q 3 axes OPM-MMG et SQD 56q PySCF au-delà du FCI), l'émulation Helios-1E-lite (99,41 % ; 0 tir physique à ions piégés), la réplication 6 pistes TypeSafe Jev 1.16 LTSafe (0 régression), 13 jobs Moth API, les plafonds HiGHS MILP & (w ≥ 66, k_T ≥ 45), QK-WM-v2 (88,67 % ACI ; N = 0 sujets humains) et le pipeline sans circuits quantiques KrumpRobot sur Unitree G1 (0 essai robot physique)."
  },
  de: {
    label: "Deutsch",
    file: "downloads/quantum-krump-preprint-de.pdf",
    filename: "quantum-krump-preprint-de.pdf",
    title: "Referenzmonografie (Deutsch · 61 Seiten)",
    abstract:
      "Wir präsentieren Quantum Krump, ein verkörpertes Curriculum, einen Partiturkalkül, eine Bühnenarchitektur und ein Physical-AI-Ökosystem zur Vermittlung von Superposition, Verschränkung und Phaseninterferenz durch Krump, Laban-Bewegungsanalyse (LMA), 5-Linien-Benesh-Notation (BMN) und Kategorientheorie. Partnerduette, Quantenpikturalismus/QCM-Systeme und Tessa-Gitter kompilieren in DisCoPy als †-kompakte Frobenius-Kategorie (C_Krump), geprüft über 114/114 sorry-freie Lean-4.35.0-Theoreme und inszeniert in 11th Quantum Dimension (20 Tanzende). Über 49 geprüfte Lanes verifizieren wir 538.624 physische QPU-Shots in 190,0 s auf 156-Qubit IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh: 23,74σ CHSH, 97,36 % Tomografie, 96,34 % +111,5σ 4-Genre-Mermin–Peres, 105× 151q Graph-State-Gewinn, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3-Achsen 4q DFS OPM-MMG & 56q PySCF SQD jenseits exakt-FCI), Helios-1E-lite-Emulation (99,41 %; 0 physische Ionenfallen-Shots), TypeSafe Jev 1.16 LTSafe 6-Lane-Replikation (0 Regressionen), 13 Moth-Cloud-Jobs, HiGHS-MILP-Klassikgrenzen, QK-WM-v2 (88,67 % ACI; N = 0 Probanden) sowie das quantenfreie KrumpRobot-System auf Unitree G1 (0 physische Roboterversuche)."
  },
  nl: {
    label: "Nederlands",
    file: "downloads/quantum-krump-preprint-nl.pdf",
    filename: "quantum-krump-preprint-nl.pdf",
    title: "Referentiemonografie (Nederlands · 59 Pagina's)",
    abstract:
      "Wij presenteren Quantum Krump, een belichaamd curriculum, partituurcalculus, theatrale architectuur en Physical AI-ecosysteem voor superpositie, verstrengeling en fase-interferentie via Krump, Laban-analyse (LMA), 5-lijns Benesh-notatie (BMN) en categorietheorie. Duetten, Quantum Picturalism/QCM-balken en Tessa-roosters compileren in DisCoPy als †-compacte Frobenius-categorie (C_Krump), geverifieerd over 114/114 sorry-vrije Lean 4.35.0-stellingen en opgevoerd in 11th Quantum Dimension (20 dansers). Over 49 gecontroleerde lanes verifiëren wij 538.624 fysieke QPU-shots in 190,0 s op 156-qubit IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh: 23,74σ CHSH, 97,36 % tomografie, 96,34 % +111,5σ 4-genre Mermin–Peres, 105× 151q graafstaat-winst, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3-assige 4q DFS OPM-MMG & 56q PySCF SQD voorbij FCI), Helios-1E-lite-emulatie (99,41 %; 0 fysieke ionenval-shots), TypeSafe Jev 1.16 LTSafe 6-baans versiereplicatie (0 regressies), 13 Moth API-jobs, HiGHS MILP-plafonds, QK-WM-v2 (88,67 % ACI; N = 0 proefpersonen) en de kwantumvrije KrumpRobot Unitree G1-pijplijn (0 fysieke robotproeven)."
  },
  ja: {
    label: "日本語",
    file: "downloads/quantum-krump-preprint-ja.pdf",
    filename: "quantum-krump-preprint-ja.pdf",
    title: "マスター学術モノグラフ（日本語版・全67頁）",
    abstract:
      "本稿は、クランプ（Krump）、ラバン運動解析（LMA）、5線ベネシュ舞踊記譜法（BMN）、応用圏論を通じて重ね合わせ・量子もつれ・位相干渉を導入する身体化カリキュラム、舞踊譜計算体系、舞台演出（20名編成『第11量子次元』）、およびフィジカルAIエコシステム『Quantum Krump』を提示する。デュエット、量子ピクチュラリズム/QCM譜表、Tessa市松格子はDisCoPy上で†-コンパクト・フロベニウス圏としてコンパイルされ、Lean 4.35.0にて114/114個のsorryゼロ定理として機械検証される。出典・引用監査済みの全49レーンにわたり、156量子ビットIBM Heron r2実機（ibm_fez・ibm_kingston・ibm_marrakesh、190.0秒・538,624物理QPUショット：23.74σ CHSH、トモグラフィ97.36%、4ジャンルMermin–Peres 96.34% +111.5σ、151qグラフ状態105倍勝利、[[4,2,2]]/[[6,4,2]] QED、96q Choi-Bell、3軸4q DFS OPM-MMG、FCI超え56q PySCF SQD）、Helios-1E-liteエミュレーション（99.41%；イオントラップ実機0回）、TypeSafe Jev 1.16 LTSafe 6レーン再現検証（退行0件）、Moth API 13件、HiGHS MILP古典上限、QK-WM-v2（ACI 88.67%；被験者N=0）、および非量子KrumpRobot Unitree G1制御（実機試行0回）を検証する。"
  },
  ko: {
    label: "한국어",
    file: "downloads/quantum-krump-preprint-ko.pdf",
    filename: "quantum-krump-preprint-ko.pdf",
    title: "마스터 학술 모노그래프 (한국어판 · 58쪽)",
    abstract:
      "우리는 크럼프(Krump), 라반 동작 분석(LMA), 5선 베네시 기보법(BMN) 및 범주론으로 중첩·얽힘·위상 간섭을 교육하는 신체화 커리큘럼, 무보 미적분, 20인 무용극 『11th Quantum Dimension』 및 피지컬 AI 생태계 『Quantum Krump』를 제시한다. 듀엣, 양자 픽추럴리즘/QCM 보표 및 Tessa 격자는 DisCoPy에서 †-컴팩트 프로베니우스 범주(C_Krump)로 컴파일되어 Lean 4.35.0의 114/114개 무-sorry 정리로 검증된다. 출처·인용 검증된 49개 레인에 걸쳐 156큐비트 IBM Heron r2 초전도 실기 538,624샷(ibm_fez·ibm_kingston·ibm_marrakesh, 190.0초: 23.74σ CHSH, 단층촬영 97.36%, 4장르 Mermin–Peres 96.34% +111.5σ, 151q 그래프 상태 105배 승리, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3축 4q DFS OPM-MMG 및 FCI 한계 초과 56q PySCF SQD), Helios-1E-lite 에뮬레이션(99.41%; 이온트랩 물리 샷 0회), TypeSafe Jev 1.16 LTSafe 6개 레인 재현 검증(퇴행 0건), Moth API 13건, HiGHS MILP 고전 상한선, QK-WM-v2(ACI 88.67%; 인간 피험자 N=0) 및 비양자 KrumpRobot Unitree G1 제어(물리 로봇 실험 0회)를 입증한다."
  },
  zh: {
    label: "中文",
    file: "downloads/quantum-krump-preprint-zh.pdf",
    filename: "quantum-krump-preprint-zh.pdf",
    title: "完整学术专著预印本（中文版 · 56 页）",
    abstract:
      "本文提出《量子克朗普》(Quantum Krump)——结合狂涌街舞（Krump）、拉班动作分析（LMA）、五线贝内什记谱法（BMN）与范畴论的具身课程、舞谱演算、20 人舞剧《第 11 量子维度》及物理 AI 生态系统。双人舞、量子图示主义/QCM 谱表与 Tessa 晶格在 DisCoPy 中编译为 †-紧致弗罗贝尼乌斯范畴（C_Krump），经 Lean 4.35.0 机器验证 114/114 条零 sorry 定理。跨越经文献溯源与引文核验的 49 条基准通道，我们在 156 比特 IBM Heron r2 超导真机（ibm_fez、ibm_kingston、ibm_marrakesh）上以 190.0 s 验证 538,624 次物理 QPU 采样（23.74σ CHSH、97.36% 层析、96.34% +111.5σ 四舞种 Mermin–Peres、105 倍 151q 图态优势、[[4,2,2]]/[[6,4,2]] QED、96q Choi-Bell、三轴 4q DFS OPM-MMG 与超精确 FCI 56q PySCF SQD），结合 Helios-1E-lite 模拟（99.41%；0 次离子阱物理采样）、TypeSafe Jev 1.16 LTSafe 6 通道跨版本复现（0 模型退化）、13 项 Moth 云端作业、HiGHS MILP 经典上界、QK-WM-v2（ACI 88.67%；受试者 N=0）及无量子电路 KrumpRobot Unitree G1 控制（0 次实体机器人试验）。"
  },
  fil: {
    label: "Filipino",
    file: "downloads/quantum-krump-preprint-fil.pdf",
    filename: "quantum-krump-preprint-fil.pdf",
    title: "Master Preprint Monograph (Filipino · 63 Pahina)",
    abstract:
      "Ipinakikilala namin ang Quantum Krump, isang nakasakatawang kurikulum, kalkulus ng piyesa, arkitektura sa tanghalan (11th Quantum Dimension, 20 mananayaw), at ekosistemang Physical AI na nagtuturo ng superposisyon, entanglement, at phase interference sa pamamagitan ng Krump, Laban Movement Analysis (LMA), 5-line Benesh Notation (BMN), at teorya ng kategorya. Ang mga duet, Quantum Picturalism/QCM staves, at Tessa lattices ay kinokompila sa DisCoPy bilang †-compact Frobenius category (C_Krump) na beripikado sa 114/114 zero-sorry Lean 4.35.0 na teorema. Sa 49 provenance- at citation-audited lanes, bineripika namin ang 538,624 pisikal na QPU shots sa 190.0 s sa 156-qubit IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh: 23.74σ CHSH, 97.36% tomography, 96.34% +111.5σ 4-genre Mermin–Peres, 105× 151q graph-state win, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3-axis 4q DFS OPM-MMG & beyond-FCI 56q PySCF SQD), Helios-1E-lite emulation (99.41%; 0 pisikal na trapped-ion shots), TypeSafe Jev 1.16 LTSafe 6-lane replication (0 regressions), 13 Moth API jobs, HiGHS MILP ceilings, QK-WM-v2 (88.67% ACI; N = 0 kalahok), at quantum-free KrumpRobot Unitree G1 control (0 pisikal na pagsubok sa robot)."
  },
  hi: {
    label: "हिन्दी",
    file: "downloads/quantum-krump-preprint-hi.pdf",
    filename: "quantum-krump-preprint-hi.pdf",
    title: "मुख्य शोध मोनोग्राफ (हिन्दी संस्करण · 54 पृष्ठ)",
    abstract:
      "हम क्वांटम क्रम्प (Quantum Krump) प्रस्तुत करते हैं—क्रम्प स्ट्रीट डांस, लाबान गति विश्लेषण (LMA), 5-रेखा बेनेश संकेतन (BMN) और श्रेणी सिद्धांत द्वारा सुपरपोजिशन, इंटैंगलमेंट व फेज़ इंटरफेरेंस सिखाने वाला मूर्त पाठ्यक्रम, स्कोर कलन, नाट्य स्थापत्य (11th Quantum Dimension, 20 नर्तक) और Physical AI पारिस्थितिकी तंत्र। युगल नृत्य, क्वांटम पिक्चरलिज़्म/QCM स्टाव व Tessa जालक DisCoPy में †-कॉम्पैक्ट फ्रोबेनियस श्रेणी (C_Krump) के रूप में संकलित होते हैं और Lean 4.35.0 में 114/114 शून्य-sorry प्रमेयों से सत्यापित हैं। 49 ऑडिटेड लेनों में हम 156-क्यूबिट IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh) पर 190.0 s में 538,624 भौतिक QPU शॉट्स (23.74σ CHSH, 97.36% टोमोग्राफी, 96.34% +111.5σ 4-शैली Mermin–Peres, 105× 151q ग्राफ-स्टेट लाभ, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3-अक्ष 4q DFS OPM-MMG व beyond-FCI 56q PySCF SQD), Helios-1E-lite एमुलेशन (99.41%; 0 भौतिक ट्रैप्ड-आयन शॉट्स), TypeSafe Jev 1.16 LTSafe 6-लेन संस्करण प्रतिकृति (0 प्रतिगमन), 13 Moth जॉब्स, HiGHS MILP सीमाएं, QK-WM-v2 (88.67% ACI; N = 0 प्रतिभागी) तथा क्वांटम-मुक्त KrumpRobot Unitree G1 नियंत्रण (0 भौतिक रोबोट परीक्षण) प्रमाणित करते हैं।"
  },
  ta: {
    label: "தமிழ்",
    file: "downloads/quantum-krump-preprint-ta.pdf",
    filename: "quantum-krump-preprint-ta.pdf",
    title: "முதன்மை ஆராய்ச்சி நூல் (தமிழ் பதிப்பு · 67 பக்கங்கள்)",
    abstract:
      "க்ரம்ப் நடனம், லாபான் இயக்கப் பகுப்பாய்வு (LMA), 5-கோடு பெனேஷ் குறியீட்டியல் (BMN) மற்றும் வகைமைக் கோட்பாடு வழியாக மேற்பொருந்துதல், பிணைப்பு மற்றும் கட்டக் குறுக்கீட்டை அறிமுகப்படுத்தும் உடலியக்கப் பாடத்திட்டம், நடனக் குறியீட்டு நுண்கணிதம், மேடை நாடகம் (11th Quantum Dimension, 20 கலைஞர்கள்) மற்றும் Physical AI சூழலமைப்பான Quantum Krump-ஐ முன்வைக்கிறோம். இரட்டையர் நடனங்கள், சித்திரவியல்/QCM கோடுகள் மற்றும் Tessa கட்டங்கள் DisCoPy-இல் †-காம்பாக்ட் ஃப்ரோபினியஸ் வகையாகத் தொகுக்கப்பட்டு Lean 4.35.0-இல் 114/114 பூஜ்ஜிய-sorry தேற்றங்களால் சரிபார்க்கப்படுகின்றன. தணிக்கை செய்யப்பட்ட 49 தடங்களில், 156-க்யூபிட் IBM Heron r2 (ibm_fez, ibm_kingston, ibm_marrakesh) மீது 190.0 s-இல் 538,624 இயற்பியல் QPU ஷாட்கள் (23.74σ CHSH, 97.36% டோமோகிராபி, 96.34% +111.5σ 4-நடன Mermin–Peres, 105× 151q கிராஃப் நிலை வெற்றி, [[4,2,2]]/[[6,4,2]] QED, 96q Choi-Bell, 3-அச்சு 4q DFS OPM-MMG & beyond-FCI 56q PySCF SQD), Helios-1E-lite போலிமாற்றி (99.41%; 0 இயற்பியல் அயனி ஷாட்கள்), TypeSafe Jev 1.16 LTSafe 6-பாதை மறுசரிபார்ப்பு (0 பின்னடைவு), 13 Moth பணிகள், HiGHS MILP வரம்புகள், QK-WM-v2 (88.67% ACI; N = 0 பங்கேற்பாளர்கள்) மற்றும் குவாண்டம்-அற்ற KrumpRobot Unitree G1 கட்டுப்பாடு (0 இயற்பியல் ரோபோ சோதனைகள்) சரிபார்க்கப்படுகின்றன."
  }
};

const GATE_CUES = {
  H: "STOMP · Hadamard H — Grounded strike (>3.8× BW) launches |0⟩ ↔ balanced equatorial superposition (|0⟩+|1⟩)/√2.",
  X: "JAB · Pauli-X — Ballistic linear arm strike flips |0⟩ (LIVE) ↔ |1⟩ (BUCK) across the X axis.",
  Z: "CHEST POP · Pauli-Z — Sudden thoracic expansion (sub-20 ms arrest) inverts azimuthal phase (+1 → −1).",
  RX: "ARM SWING · Rx(π/2) — Centrifugal whip arc rotates state smoothly by 90° around the forward +X axis.",
  S: "BUCK HOP · Phase S = Rz(π/2) — Grounded quarter-turn hop advances azimuthal facing φ by +90°.",
  COLLAPSE: "HIT! · Projective Measurement — Audience/partner cue collapses |ψ⟩ probabilistically onto |0⟩ or |1⟩.",
  RESET: "Reset |0⟩ — Return dancer to upright chest-lifted LIVE eigenstate (+Z north pole)."
};

const LKQ_DATA = [
  {
    factor: "Weight (Strong ↔ Light)",
    move: "STOMP",
    quantum: "Hadamard H / Projective Collapse",
    detail:
      "Grounded downward foot strike (> 3.8× bodyweight). In phrase compilation (F_DisCo), initial STOMP acts as Hadamard H launching |0⟩ into balanced kinespheric superposition (|0⟩+|1⟩)/√2; on a partner cue ('HIT!'), percussive floor impact models projective measurement."
  },
  {
    factor: "Space (Direct ↔ Indirect)",
    move: "JAB",
    quantum: "Pauli-X Bit Flip / Entangled Basis",
    detail:
      "Ballistic linear upper-limb strike along a targeted vector. Compiles to Pauli-X state inversion (|0⟩ ↔ |1⟩) and anchors equatorial X-basis measurements during multi-basis entangled partner drills."
  },
  {
    factor: "Time (Sudden ↔ Sustained)",
    move: "CHEST POP",
    quantum: "Pauli-Z Phase Flip / Interference",
    detail:
      "Explosive anterior-superior thoracic expansion (θ_pop = 102.9°, sub-20 ms arrest). Compiles to Pauli-Z relative phase inversion (+1 → −1), driving constructive amplification (Δφ = 0) or destructive stillness (Δφ = π)."
  },
  {
    factor: "Flow (Bound ↔ Free)",
    move: "ARM SWING",
    quantum: "Continuous Rx(π/2) Rotation",
    detail:
      "Wide centrifugal upper-limb whip arc with 32 ms distal wrist lag. Compiles to continuous coherent Bloch rotation Rx(π/2), sweeping amplitudes smoothly across vertical levels prior to measurement."
  }
];

const EFFORT_ACTIONS = {
  Punch: "Punch (Strong · Sudden · Direct) → Direct Jab / Heavy Stomp: Projective von Neumann collapse onto a single basis state on the beat.",
  Slash: "Slash (Strong · Sudden · Indirect) → Wide Whip Strike: Abrupt collapse from a broad equatorial superposition.",
  Press: "Press (Strong · Sustained · Direct) → Grounded BUCK Push: Controlled unitary Ry(θ) rotation toward the south pole |1⟩.",
  Wring: "Wring (Strong · Sustained · Indirect) → Opposing Torso/Pelvis Twist: Coupled internal degrees of freedom illustrating two-register entanglement.",
  Dab: "Dab (Light · Sudden · Direct) → Crisp Wrist/Foot Tap: Weak ancilla probe / mid-circuit parity check without full reset.",
  Flick: "Flick (Light · Sudden · Indirect) → Rapid Finger/Shoulder Scatter: Multi-axis relative phase dispersion across the kinesphere.",
  Glide: "Glide (Light · Sustained · Direct) → Smooth Stage Travel: Adiabatic state transport preserving eigenstate coherence.",
  Float: "Float (Light · Sustained · Indirect) → Suspended Mid-Level Groove: Unperturbed balanced superposition prior to observation."
};

const DISCOPY_STEPS = [
  {
    short: "1. η_D Cap",
    title: "Layer 1 · Entanglement Cap η_D : I → D ⊗ D",
    circuit: "Ket(0, 0) >> (H @ Id(1)) >> CX",
    desc: "From an empty silent stage I, two partners initialize a maximally entangled Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2 without visual cues."
  },
  {
    short: "2. Z ⊗ X",
    title: "Layer 2 · Parallel Foundations (CHEST POP ⊗ JAB)",
    circuit: "Z @ X",
    desc: "Dancer A executes a sudden thoracic CHEST POP (Pauli Z) simultaneously while Dancer B fires a linear JAB (Pauli X), mapping |Φ+⟩ → (|01⟩ − |10⟩)/√2."
  },
  {
    short: "3. σ Swap",
    title: "Layer 3 · Collision-Free Stage Crossing σ_{D,D}",
    circuit: "SWAP(0, 1)",
    desc: "Symmetric monoidal swap σ_{D,D} : D ⊗ D → D ⊗ D exchanges partner positions across the session circle (σ ∘ σ = id), preparing |Ψ−⟩ / |Ψ+⟩."
  },
  {
    short: "4. Rx ⊗ S",
    title: "Layer 4 · Continuous Foil (ARM SWING ⊗ BUCK HOP)",
    circuit: "Rx(π/2) @ Rz(π/2)",
    desc: "Centrifugal ARM SWING (Rx(π/2)) on wire 0 composes in parallel with grounded BUCK HOP (S = Rz(π/2)) on wire 1, verified via bifunctorial interchange."
  },
  {
    short: "5. ε_D Climax",
    title: "Layer 5 · Joint Climax Cup ε_D & Helios-1E-lite Readout",
    circuit: "CX >> (H @ Id(1)) >> Measure  [1,018 / 1,024 shots = 99.41%]",
    desc: "Uncomputing Layer 4 before the terminal Bell analyzer projects deterministically onto |01⟩, achieving 99.41% fidelity on Quantinuum Nexus Helios-1E-lite (Job a411dac7; 0 physical QPU shots)."
  }
];

const VIDEO_MODES = {
  full138: {
    src: "motion/full_session_1m38.mp4",
    poster: "motion/full_session_poster.jpg",
    caption: "Full 1:38 Source Session (98.5 s · 2,955 frames @ 30 fps · 140 BPM Audio): Synchronized across all 6 choreographic phrases."
  },
  matrix4: {
    src: "motion/compare.mp4",
    poster: "motion/compare_preview.png",
    caption: "Uncropped 4-Panel Verification Sample (812 × 1440 · 10.0 s clip): Source Performer · 2D Keypoints · 3D MotionBERT Pose · Retargeted Mixamo Y-Bot."
  },
  ybot: {
    src: "motion/mixamo_character.mp4",
    poster: "motion/mixamo_character_preview.png",
    caption: "Skinned Mixamo Y-Bot Render (10.0 s clip): Rest-relative quaternion retargeting (8.765 × 10⁻¹¹ m FK precision, 0.0% ground penetration)."
  }
};

const KRUMP_PHRASES = [
  { start: 0, end: 14, bars: "Bars 1–8", time: "0:00–0:14", name: "1. Session Intro", desc: "Grounded wide BUCK stance, 140 BPM baseline pelvis groove bounce, pre-strike torque buildup." },
  { start: 14, end: 35, bars: "Bars 9–20", time: "0:14–0:35", name: "2. Stomp Drop", desc: "Alternating heavy floor STOMPs every 2 bars (3.82× BW vertical spikes, 24.5 ms rise time)." },
  { start: 35, end: 52, bars: "Bars 21–30", time: "0:35–0:52", name: "3. Jab Combos", desc: "Ballistic linear JAB flurries, opposing thoracic counter-rotation, and crisp forearm recoil." },
  { start: 52, end: 72, bars: "Bars 31–42", time: "0:52–1:12", name: "4. Power Swings", desc: "Wide centrifugal ARM SWING whip arcs with 32 ms distal wrist lag and figure-8 pelvic transfer." },
  { start: 72, end: 88, bars: "Bars 43–52", time: "1:12–1:28", name: "5. Chest Climax", desc: "Peak session energy (E = 1.25), rapid sternum CHEST POPs (18.2 ms arrest, 1,420 rad/s³ peak jerk)." },
  { start: 88, end: 99, bars: "Bars 53–58", time: "1:28–1:38.5", name: "6. Kill-Off Freeze", desc: "Decelerated tension drop locking into an asymmetrical terminal KILL-OFF stance (ZMP = 4.2 cm)." }
];

const BIBTEX = {
  monograph: `@article{nadarasa2026quantumkrump,
  title   = {Quantum Krump: Teaching Superposition, Entanglement and Interference through Krump, Laban Movement Analysis and Applied Category Theory},
  author  = {Nadarasa, Arun and Simao, Dakota},
  year    = {2026},
  month   = {December},
  note    = {84-page Master Reference Monograph in 10 languages; Lean 4.35.0 (114/114 zero-sorry), 538,624 Live 156q IBM Heron r2 Physical QPU Shots (190.0 s across 50 lanes), Global Dance Quantum Advantage, Toward Physical AI Quantum Advantage, TypeSafe Jev 1.16 LTSafe 6-Lane Version Replication (Lane K339), Quantinuum Platform v26.2 \\& Modal Selene, Quantum Picturalism \\& QCM/Actias Trilogy, 5-Line Benesh Movement Notation (BMN), 13 Live Moth API \\& Tessa Lattice Jobs, HiGHS MILP \\& (w, k_T) Classical Ceiling, Krump SwarmWorld, QK-WM-v2, KrumpRobot-v3, Platonic-KRWM, and INTACT-KRWM / INTACT-Zero (Lane K340)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/quantum-krump-preprint.pdf}
}`,
  physai_quantum: `@article{nadarasa2026physaiquantumpaper,
  title   = {Toward Physical AI Quantum Advantage: Hardware-Validated Quantum-Centric Utility and NHS/ISO Safety Architecture for Logical Zero-Communication 4-Humanoid Fleets, 3-Axis Open-Access Human OPM-MMG Tensor Gradiometers, and Beyond-Exact-FCI 56-Qubit Dual-Materials Simulation},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = {December},
  note    = {21-page Standalone Physical AI \\& Quantum Information Preprint (Lanes K337 + K338; Lean 4.35.0 LeanKrump v2.0.0 114/114 zero-sorry symbolic BMN2G1 firewall, 135,168 Physical QPU Shots in 49.0 s across ibm_fez, ibm_kingston \\& ibm_marrakesh, 60/60 Zero-SWAP [[6,4,2]] Iceberg QED 4-Humanoid MuJoCo 4.0.1 Ensemble, 36/36 3-Axis 4q DFS Human OPM-MMG/EMD Tensor Gradiometer, Beyond-Exact-FCI 56q PySCF CAS(28e,28o) Li3NiCoO4 \\& Fe2NiB2 Dual-Materials SQD, 0.00 HQC Helios-1E-lite \\& Modal Selene Verification; 0 physical robot trials, OPEN NHS DCB0129 \\& ISO 13482 hazards)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/physical-ai-quantum-advantage-paper.pdf}
}`,
  advantage: `@article{nadarasa2026danceadvantage,
  title   = {Global Dance Quantum Advantage: Zero-Cue Ensemble Coordination, Pre-Thermal Heavy-Hex Wavefronts, Certified Choreographic Chance, Fault-Tolerant Logical Break-Even, and One-Shot Motif Learning Across Three 156-Qubit Superconducting Processors},
  author  = {Nadarasa, Arun and Simao, Dakota and Lebe-Riot, Kemono},
  year    = {2026},
  month   = {December},
  note    = {24-page Standalone Quantum Information \\& Choreological Computing Preprint (Dyson 5,127-Prototype Search, 327,680 Physical QPU Shots across ibm_kingston, ibm_fez \\& ibm_marrakesh, 96.34\\% +111.5-sigma 4-Genre Mermin-Peres, 105x 151q Depth-3 Heavy-Hex Graph-State Win, 102q/106q 13-Hexagon Loop Verification, 144,806 Raw GF(2) Toeplitz Certified Bits, 96/96 Zero-SWAP [[4,2,2]]/[[6,4,2]] Logical QED Break-Even, 100\\% 1-Shot 96q Choi-Bell Motif Learning \\& +98.4-sigma Sequential Peres-Mermin Memory Compression)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/dance-quantum-advantage-paper.pdf}
}`,
  category: `@article{nadarasa2026functorialkrump,
  title   = {Functorial Krump: A Dagger-Compact Frobenius Calculus and Dual-Channel Quantum Semantics for Multi-Track Street Dance Choreography},
  author  = {Nadarasa, Arun and Simao, Dakota},
  year    = {2026},
  month   = {December},
  note    = {28-page Standalone Applied Category Theory Preprint (Lean 4.35.0 114/114 zero-sorry formal proof, 538,624 Live 156q IBM Heron r2 QPU Shots across 3 Cryostats, Quantinuum Platform v26.2 [[8,6,2]] Iceberg QED \\& Guppy4H2 RUS, Global Dance Nonlocal Canons, Certified Toeplitz/QED, Choi-Bell Motif Learning, Physical AI Symbolic BMN2G1 Firewall \\& Beyond-FCI 56q SQD, Platonic JEPA Alignment Laws, Quantum Picturalism \\& QCM/Actias Trilogy, 5-Line Benesh Quantum Choreology, Tessa Lattice Encoding \\& HiGHS MILP / (w, k_T) Classical Ceiling)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/categorical-krump-choreography-paper.pdf}
}`,
  swarmworld: `@article{nadarasa2026swarmworld,
  title   = {Krump SwarmWorld: Falsifiable Stigmergic Evolution, Executable Controller Lineage, and Agent-Free Disturbance Resilience Across Embodied Session Collectives},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = {December},
  note    = {15-page Standalone Collective Intelligence \\& Multi-Agent Systems Preprint (arXiv:2608.26081 Falsifiable Protocol, Acyclic SHA-256 Merkle AST Lineage, Live TypeSafe Jev 1.14 \\& 1.16 LTSafe Audit, 200 Hz MuJoCo 4.0.1 Unitree G1 QDD \\& DisCoPy 4Q Kraus Verification)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/krump-swarmworld-paper.pdf}
}`,
  pedagogy: `@article{nadarasa2026pedagogy,
  title   = {Embodied Quantum Pedagogy through Krump Street Dance, Laban Movement Analysis, and String Diagrams},
  author  = {Nadarasa, Arun and Simao, Dakota},
  year    = {2026},
  month   = {December},
  note    = {18-page Focused Embodied Pedagogy Companion Preprint with 5-Line Benesh Stave Rehearsal Cards, Global Dance Nonlocal Canons, QK-WM-v2 Conformal ACI Curriculum POMDP \\& Kraus Open-System Choreography},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/quantum-krump-pedagogy-paper.pdf}
}`,
  krumprobot: `@article{nadarasa2026krumprobot,
  title   = {KrumpRobot: High-Jerk Expressive Humanoid Dance Generation via Monocular 3D Motion Recovery, Rest-Relative Retargeting, Phase-Conditioned Neural Control, and Closed-Loop MuJoCo Contact Dynamics},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = {December},
  note    = {44-page Standalone Physical AI \\& Humanoid Robotics Preprint (MimicNow x KrumpRobot Equivariant Self-Colliding G1 Tracking, GapNet Self-Clearance CBF-QP, 678.6x WM Curricula \\& Client-Side MuJoCo WebAssembly Lab, INTACT-KRWM \\& INTACT-Zero Search-Free/Micro-Guarded Control \\& Uncut Recovery, Platonic-KRWM Zero-Pair Bilingual Telemetry Reasoning, KrumpAhead-CFM Streaming Audio, 5-Group Expressive Gating, Contact-UAN 48V Bus-Sag Replay, ALERT/VAPS Safety, Pose2BMN/BMN2G1 Stave Compiler, Split-Chain CBF-QP \\& KR-WM-CEM)},
  url     = {https://arunnadarasa.github.io/quantumkrump/downloads/krumprobot-physical-ai-paper.pdf}
}`
};

// ── Toast Helper ──
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ── 0. Navigation, Scroll Progress, Scroll-Spy & Mobile Drawer ──
function initNavigationUX() {
  const progress = document.getElementById("scroll-progress");
  const backTop = document.getElementById("back-to-top");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("primary-nav");
  const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  menuBtn?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕ Close" : "☰ Sections";
  });

  links.forEach((a) => {
    a.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰ Sections";
      }
    });
  });

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (progress) progress.style.width = `${pct.toFixed(1)}%`;
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 520);

    // Active section highlight
    const probeY = window.scrollY + 130;
    let currentId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= probeY) currentId = `#${sec.id}`;
    }
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === currentId));
  }

  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ── 1. Multilingual Preprint Selector + Live Inline Paper Preview Panel ──
const PAPER_DOCS = {
  monograph: {
    bookmarksEn: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.9 Laban × Krump", page: 9 },
      { label: "p.20 DisCoPy Diagrams", page: 20 },
      { label: "p.29 Tessa · Benesh · QPict", page: 29 },
      { label: "p.36 IBM Heron r2 QPU", page: 36 },
      { label: "p.40 DeepMind Lit & Jev 1.16", page: 40 },
      { label: "p.45 KrumpRobot AI", page: 45 },
      { label: "p.58 QK-WM & Census", page: 58 },
      { label: "p.68 References", page: 68 }
    ],
    bookmarksTa: [
      { label: "p.1 ஆய்வுச் சுருக்கம்", page: 1 },
      { label: "p.5 லாபான் × க்ரம்ப்", page: 5 },
      { label: "p.17 மேடை QUBO", page: 17 },
      { label: "p.24 DisCoPy சரம்", page: 24 },
      { label: "p.30 11th Dimension", page: 30 },
      { label: "p.34 Helios & Heron QPU", page: 34 },
      { label: "p.44 KrumpRobot AI", page: 44 },
      { label: "Refs & End", page: -1 }
    ],
    bookmarksI18n: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.8 Laban × Krump", page: 8 },
      { label: "p.18 DisCoPy Diagrams", page: 18 },
      { label: "p.30 Helios & Heron QPU", page: 30 },
      { label: "p.38 KrumpRobot AI", page: 38 },
      { label: "Refs & End", page: -1 }
    ]
  },
  physai_quantum_exec: {
    file: "downloads/physical-ai-quantum-advantage-executive-summary.pdf",
    filename: "physical-ai-quantum-advantage-executive-summary.pdf",
    bookmarks: [
      { label: "p.1 Physical AI × Quantum — Exec Brief", page: 1 }
    ]
  },
  physai_quantum: {
    file: "downloads/physical-ai-quantum-advantage-paper.pdf",
    filename: "physical-ai-quantum-advantage-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Symbolic Firewall", page: 1 },
      { label: "p.4 Lean 4.35.0 (114/114)", page: 4 },
      { label: "p.7 Pillar 0 Torque Null Audit", page: 7 },
      { label: "p.8 Pillar 1 [[6,4,2]] 4×G1", page: 8 },
      { label: "p.9 Pillar 2 3D Human OPM-MMG", page: 9 },
      { label: "p.12 Pillar 3 Beyond-FCI 56q SQD", page: 12 },
      { label: "p.15 Pillar 4 0.00 HQC Helios/Modal", page: 15 },
      { label: "p.16 NHS DCB0129 & ISO 13482", page: 16 },
      { label: "p.18 References", page: 18 }
    ]
  },
  advantage_exec: {
    file: "downloads/dance-quantum-advantage-executive-summary.pdf",
    filename: "dance-quantum-advantage-executive-summary.pdf",
    bookmarks: [
      { label: "p.1 Dance Quantum Advantage — Exec Brief (EN)", page: 1 }
    ]
  },
  advantage_exec_fr: {
    file: "downloads/dance-quantum-advantage-executive-summary-fr.pdf",
    filename: "dance-quantum-advantage-executive-summary-fr.pdf",
    bookmarks: [
      { label: "p.1 Dance Quantum Advantage — Résumé Exécutif (FR)", page: 1 }
    ]
  },
  advantage: {
    file: "downloads/dance-quantum-advantage-paper.pdf",
    filename: "dance-quantum-advantage-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.3 4-Genre BMN & Lean 4", page: 3 },
      { label: "p.5 Dyson 5,127 Search", page: 5 },
      { label: "p.7 Track 1 Nonlocal QPU", page: 7 },
      { label: "p.10 Track 2 102q/106q Loop", page: 10 },
      { label: "p.11 Track 3 Chance & QED", page: 11 },
      { label: "p.16 Track 4 Learning & Memory", page: 16 },
      { label: "p.20 Pere 4-Pillar Synthesis", page: 20 },
      { label: "p.21 References", page: 21 }
    ]
  },
  category: {
    file: "downloads/categorical-krump-choreography-paper.pdf",
    filename: "categorical-krump-choreography-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.3 CatKS & Yoneda", page: 3 },
      { label: "p.5 Delooped C_Krump", page: 5 },
      { label: "p.7 Dual-Channel Theorem", page: 7 },
      { label: "p.10 Lean 4 (114/114) & MILP", page: 10 },
      { label: "p.13 Tessa · Benesh · QPict", page: 13 },
      { label: "p.18 Heron r2 & Advantage", page: 18 },
      { label: "p.22 Helios · Guppy FT QED", page: 22 },
      { label: "p.24 References", page: 24 }
    ]
  },
  swarmworld: {
    file: "downloads/krump-swarmworld-paper.pdf",
    filename: "krump-swarmworld-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.3 Arena & Merkle AST", page: 3 },
      { label: "p.4 Ablations & Jev 1.14/1.16", page: 4 },
      { label: "p.6 Scaling & Bounded Adv.", page: 6 },
      { label: "p.7 Phenotypes & BH-FDR", page: 7 },
      { label: "p.10 MuJoCo & DisCoPy", page: 10 },
      { label: "p.13 References", page: 13 }
    ]
  },
  pedagogy: {
    file: "downloads/quantum-krump-pedagogy-paper.pdf",
    filename: "quantum-krump-pedagogy-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Lineage", page: 1 },
      { label: "p.2 Bloch Drills", page: 2 },
      { label: "p.4 LMA × Krump Map", page: 4 },
      { label: "p.6 DisCoPy Diagrams", page: 6 },
      { label: "p.9 11th Dimension", page: 9 },
      { label: "p.11 Heron r2 QPU & Helios", page: 11 },
      { label: "p.13 Rubric & Eval", page: 13 },
      { label: "p.14 References", page: 14 }
    ]
  },
  krumprobot: {
    file: "downloads/krumprobot-physical-ai-paper.pdf",
    filename: "krumprobot-physical-ai-paper.pdf",
    bookmarks: [
      { label: "p.1 Intro & Abstract", page: 1 },
      { label: "p.4 3D Recovery & Rig", page: 4 },
      { label: "p.6 Causal GRU Policy", page: 6 },
      { label: "p.9 MuJoCo 4.0.1 G1 WBC", page: 9 },
      { label: "p.15 KR-WM Ice/Push MPC", page: 15 },
      { label: "p.17 29-DoF ResPPO Sim2Real", page: 17 },
      { label: "p.20 KrumpFlow & QDD Plant", page: 20 },
      { label: "p.23 CBF-QP & BMN2G1", page: 23 },
      { label: "p.27 KrumpAhead · UAN · VAPS", page: 27 },
      { label: "p.30 Platonic-KRWM (K333)", page: 30 },
      { label: "p.32 INTACT-KRWM · Zero (K340)", page: 32 },
      { label: "p.35 MimicNow × G1 & WASM (K341)", page: 35 },
      { label: "p.37 WebGL & WASM Lab", page: 37 },
      { label: "Refs & End", page: -1 }
    ]
  },
  v1: {
    file: "downloads/quantum-krump-preprint-v1.pdf",
    filename: "quantum-krump-preprint-v1.pdf",
    bookmarks: [
      { label: "p.1 Intro", page: 1 },
      { label: "p.6 Bloch & LMA", page: 6 },
      { label: "p.12 Choreography", page: 12 },
      { label: "Refs & End", page: -1 }
    ]
  }
};

function initPreprintAndModals() {
  const PDFJS_CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174";
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "assets/vendor/pdf.worker.min.js";
  }

  // Figure Lightbox
  const imgModal = document.getElementById("img-lightbox");
  const imgTarget = document.getElementById("lightbox-img");
  const imgCap = document.getElementById("lightbox-caption");
  const imgClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".fig-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("interactive-mode")) return;
      const img = card.querySelector("img");
      const cap = card.querySelector("figcaption");
      if (!img || !imgModal) return;
      imgTarget.src = img.src;
      imgTarget.alt = img.alt;
      imgCap.textContent = cap ? cap.textContent.trim() : img.alt;
      imgModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    if (!imgModal || !imgModal.classList.contains("open")) return;
    imgModal.classList.remove("open");
    if (!panelEl?.classList.contains("fullscreen")) {
      document.body.style.overflow = "";
    }
  }
  imgClose?.addEventListener("click", closeLightbox);
  imgModal?.addEventListener("click", (e) => {
    if (e.target === imgModal) closeLightbox();
  });

  // Inline Paper Preview Panel Elements
  const container = document.getElementById("lang-pills");
  const titleEl = document.getElementById("active-lang-title");
  const absEl = document.getElementById("active-lang-abstract");
  const dlBtn = document.getElementById("active-lang-download");
  const prevBtn = document.getElementById("active-lang-preview");

  const panelEl = document.getElementById("paper-preview-panel");
  const tabMonograph = document.getElementById("tab-doc-monograph");
  const docTabBtns = document.querySelectorAll("[data-reader-doc]");
  const tallBtn = document.getElementById("reader-tall-btn");
  const fsBtn = document.getElementById("reader-fullscreen-btn");
  const collapseBtn = document.getElementById("reader-collapse-btn");

  const prevPageBtn = document.getElementById("reader-prev-page");
  const nextPageBtn = document.getElementById("reader-next-page");
  const pageInput = document.getElementById("reader-page-input");
  const pageCountEl = document.getElementById("reader-page-count");
  const zoomOutBtn = document.getElementById("reader-zoom-out");
  const zoomFitBtn = document.getElementById("reader-zoom-fit");
  const zoomInBtn = document.getElementById("reader-zoom-in");
  const zoomLabel = document.getElementById("reader-zoom-label");
  const newTabLink = document.getElementById("reader-newtab-link");
  const dlLink = document.getElementById("reader-download-link");
  const bookmarksEl = document.getElementById("reader-bookmarks");
  const viewportEl = document.getElementById("reader-viewport");
  const streamEl = document.getElementById("reader-canvas-stream");
  const fallbackIframe = document.getElementById("reader-fallback-iframe");

  let activeLang = "en";
  let activeDoc = "monograph";
  let zoomFactor = 1.0;
  let currentPdfDoc = null;
  let currentNumPages = 81;
  let currentPage = 1;
  let activeBookmarks = [];
  let pageObserver = null;
  let loadSeq = 0;
  const pdfCache = new Map();

  function getDocSpec() {
    if (activeDoc === "monograph") {
      const item = PREPRINTS[activeLang] || PREPRINTS.en;
      const bm =
        activeLang === "en"
          ? PAPER_DOCS.monograph.bookmarksEn
          : activeLang === "ta"
            ? PAPER_DOCS.monograph.bookmarksTa
            : PAPER_DOCS.monograph.bookmarksI18n;
      return {
        file: item.file,
        filename: item.filename,
        bookmarks: bm
      };
    }
    return PAPER_DOCS[activeDoc] || PAPER_DOCS.pedagogy;
  }

  function ensurePanelVisible() {
    if (!panelEl) return;
    if (panelEl.classList.contains("collapsed")) {
      panelEl.classList.remove("collapsed");
      if (collapseBtn) collapseBtn.textContent = "▾ Hide";
    }
  }

  function updateBookmarkHighlight(page) {
    if (!bookmarksEl || !activeBookmarks.length) return;
    let activeIdx = 0;
    for (let i = 0; i < activeBookmarks.length; i++) {
      if (activeBookmarks[i].resolvedPage <= page) activeIdx = i;
    }
    bookmarksEl.querySelectorAll(".bookmark-chip").forEach((chip, idx) => {
      chip.classList.toggle("active", idx === activeIdx);
    });
  }

  function renderBookmarkChips(rawBookmarks, numPages) {
    if (!bookmarksEl) return;
    bookmarksEl.innerHTML = "";
    activeBookmarks = (rawBookmarks || []).map((bm) => ({
      label: bm.label,
      resolvedPage: bm.page === -1 ? numPages : Math.max(1, Math.min(numPages, bm.page))
    }));
    const labelSpan = document.createElement("span");
    labelSpan.style.cssText = "font-family:var(--font-mono);font-size:0.68rem;color:var(--ink-dim);margin-right:0.25rem";
    labelSpan.textContent = "Sections:";
    bookmarksEl.appendChild(labelSpan);

    activeBookmarks.forEach((bm) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "bookmark-chip";
      chip.textContent = bm.label;
      chip.addEventListener("click", () => goToPage(bm.resolvedPage, true));
      bookmarksEl.appendChild(chip);
    });
    updateBookmarkHighlight(currentPage);
  }

  function goToPage(targetPage, smooth = true) {
    if (!viewportEl) return;
    const clamped = Math.max(1, Math.min(currentNumPages, targetPage));
    currentPage = clamped;
    if (pageInput) pageInput.value = String(clamped);
    updateBookmarkHighlight(clamped);

    const slot = streamEl?.querySelector(`.pdf-page-slot[data-page-num="${clamped}"]`);
    if (slot) {
      viewportEl.scrollTo({
        top: Math.max(0, slot.offsetTop - 14),
        behavior: smooth ? "smooth" : "auto"
      });
    } else if (fallbackIframe && fallbackIframe.style.display !== "none") {
      const spec = getDocSpec();
      fallbackIframe.src = `${spec.file}#page=${clamped}&view=FitH`;
    }
  }

  async function renderSinglePageSlot(pdfDoc, pageNum, slot, scale, seq) {
    if (!slot || slot.dataset.rendered === "1" || seq !== loadSeq) return;
    slot.dataset.rendered = "1";
    try {
      const page = await pdfDoc.getPage(pageNum);
      if (seq !== loadSeq) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssVp = page.getViewport({ scale });
      const hiVp = page.getViewport({ scale: scale * dpr });

      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(hiVp.width);
      canvas.height = Math.floor(hiVp.height);
      canvas.style.width = `${Math.floor(cssVp.width)}px`;
      canvas.style.height = `${Math.floor(cssVp.height)}px`;

      slot.style.width = `${Math.floor(cssVp.width)}px`;
      slot.style.height = `${Math.floor(cssVp.height)}px`;

      const badge = slot.querySelector(".pdf-page-badge");
      slot.innerHTML = "";
      slot.appendChild(canvas);
      if (badge) slot.appendChild(badge);

      const ctx = canvas.getContext("2d", { alpha: false });
      await page.render({ canvasContext: ctx, viewport: hiVp }).promise;
    } catch {
      slot.dataset.rendered = "";
    }
  }

  async function buildPdfSlots(pdfDoc, preservePage, seq) {
    if (!streamEl || !viewportEl || seq !== loadSeq) return;
    if (pageObserver) {
      pageObserver.disconnect();
      pageObserver = null;
    }

    const page1 = await pdfDoc.getPage(1);
    if (seq !== loadSeq) return;
    const baseVp = page1.getViewport({ scale: 1 });
    const availW = Math.max(280, (viewportEl.clientWidth || panelEl?.clientWidth || 860) - 36);
    const fitScale = Math.max(0.42, Math.min(1.38, availW / baseVp.width));
    const scale = fitScale * zoomFactor;

    const slotW = Math.floor(baseVp.width * scale);
    const slotH = Math.floor(baseVp.height * scale);

    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoomFactor * 100)}%`;

    streamEl.innerHTML = "";
    streamEl.style.display = "flex";
    if (fallbackIframe) fallbackIframe.style.display = "none";

    const frag = document.createDocumentFragment();
    const slots = [];
    for (let p = 1; p <= pdfDoc.numPages; p++) {
      const slot = document.createElement("div");
      slot.className = "pdf-page-slot";
      slot.dataset.pageNum = String(p);
      slot.style.width = `${slotW}px`;
      slot.style.height = `${slotH}px`;

      const placeholder = document.createElement("span");
      placeholder.style.cssText = "font-family:var(--font-mono);font-size:0.75rem;color:#688082";
      placeholder.textContent = `Rendering page ${p}…`;
      slot.appendChild(placeholder);

      const badge = document.createElement("span");
      badge.className = "pdf-page-badge";
      badge.textContent = `${p} / ${pdfDoc.numPages}`;
      slot.appendChild(badge);

      frag.appendChild(slot);
      slots.push(slot);
    }
    streamEl.appendChild(frag);

    pageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const pNum = parseInt(entry.target.dataset.pageNum, 10);
          renderSinglePageSlot(pdfDoc, pNum, entry.target, scale, seq);
        });
      },
      { root: viewportEl, rootMargin: "900px 0px" }
    );
    slots.forEach((s) => pageObserver.observe(s));

    // Eagerly render target page and its immediate neighbor so view is instant
    const startP = Math.max(1, Math.min(pdfDoc.numPages, preservePage || 1));
    goToPage(startP, false);
    renderSinglePageSlot(pdfDoc, startP, slots[startP - 1], scale, seq);
    if (startP < pdfDoc.numPages) {
      renderSinglePageSlot(pdfDoc, startP + 1, slots[startP], scale, seq);
    }
  }

  async function loadCurrentDoc(startPage = 1) {
    if (!panelEl || !streamEl) return;
    const seq = ++loadSeq;
    const spec = getDocSpec();

    docTabBtns.forEach((b) => {
      b.classList.toggle("active", b.dataset.readerDoc === activeDoc);
    });
    if (newTabLink) newTabLink.href = spec.file;
    if (dlLink) {
      dlLink.href = spec.file;
      dlLink.setAttribute("download", spec.filename);
    }

    if (!window.pdfjsLib) {
      streamEl.style.display = "none";
      if (fallbackIframe) {
        fallbackIframe.style.display = "block";
        fallbackIframe.src = `${spec.file}#page=${startPage}&view=FitH`;
      }
      renderBookmarkChips(spec.bookmarks, currentNumPages);
      return;
    }

    streamEl.innerHTML = `<div class="pdf-loading-msg">Loading typeset PDF (${spec.filename})…</div>`;

    try {
      let pdfDoc = pdfCache.get(spec.file);
      if (!pdfDoc) {
        const task = window.pdfjsLib.getDocument({
          url: spec.file,
          cMapUrl: `${PDFJS_CDN}/cmaps/`,
          cMapPacked: true,
          standardFontDataUrl: `${PDFJS_CDN}/standard_fonts/`
        });
        pdfDoc = await task.promise;
        if (pdfCache.size >= 5) {
          const oldest = pdfCache.keys().next().value;
          pdfCache.get(oldest)?.destroy?.();
          pdfCache.delete(oldest);
        }
        pdfCache.set(spec.file, pdfDoc);
      }
      if (seq !== loadSeq) return;

      currentPdfDoc = pdfDoc;
      currentNumPages = pdfDoc.numPages;
      currentPage = Math.max(1, Math.min(currentNumPages, startPage));

      if (pageCountEl) pageCountEl.textContent = String(currentNumPages);
      if (pageInput) {
        pageInput.max = String(currentNumPages);
        pageInput.value = String(currentPage);
      }
      if (activeDoc === "monograph" && tabMonograph) {
        tabMonograph.textContent = `📘 Master Monograph (${activeLang.toUpperCase()} · ${currentNumPages} pp.)`;
      }

      renderBookmarkChips(spec.bookmarks, currentNumPages);
      await buildPdfSlots(pdfDoc, currentPage, seq);
    } catch {
      if (seq !== loadSeq) return;
      streamEl.style.display = "none";
      if (fallbackIframe) {
        fallbackIframe.style.display = "block";
        fallbackIframe.src = `${spec.file}#view=FitH`;
      }
    }
  }

  // Track current page while user scrolls inside #reader-viewport
  let scrollTick = false;
  viewportEl?.addEventListener(
    "scroll",
    () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        if (!streamEl || streamEl.style.display === "none") return;
        const probeY = viewportEl.scrollTop + viewportEl.clientHeight * 0.3;
        const slots = streamEl.querySelectorAll(".pdf-page-slot");
        let bestPage = currentPage;
        for (const slot of slots) {
          if (slot.offsetTop <= probeY) {
            bestPage = parseInt(slot.dataset.pageNum, 10) || 1;
          } else {
            break;
          }
        }
        if (bestPage !== currentPage) {
          currentPage = bestPage;
          if (pageInput && document.activeElement !== pageInput) {
            pageInput.value = String(bestPage);
          }
          updateBookmarkHighlight(bestPage);
        }
      });
    },
    { passive: true }
  );

  // Toolbar controls
  prevPageBtn?.addEventListener("click", () => goToPage(currentPage - 1, true));
  nextPageBtn?.addEventListener("click", () => goToPage(currentPage + 1, true));
  pageInput?.addEventListener("change", () => {
    goToPage(parseInt(pageInput.value, 10) || 1, true);
  });
  pageInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      goToPage(parseInt(pageInput.value, 10) || 1, true);
      pageInput.blur();
    }
  });

  zoomInBtn?.addEventListener("click", () => {
    zoomFactor = Math.min(2.2, +(zoomFactor + 0.2).toFixed(2));
    if (currentPdfDoc) buildPdfSlots(currentPdfDoc, currentPage, ++loadSeq);
  });
  zoomOutBtn?.addEventListener("click", () => {
    zoomFactor = Math.max(0.6, +(zoomFactor - 0.2).toFixed(2));
    if (currentPdfDoc) buildPdfSlots(currentPdfDoc, currentPage, ++loadSeq);
  });
  zoomFitBtn?.addEventListener("click", () => {
    zoomFactor = 1.0;
    if (currentPdfDoc) buildPdfSlots(currentPdfDoc, currentPage, ++loadSeq);
  });

  tallBtn?.addEventListener("click", () => {
    if (!panelEl) return;
    ensurePanelVisible();
    const isTall = panelEl.classList.toggle("tall");
    tallBtn.textContent = isTall ? "↕ Standard" : "↕ Tall";
  });

  function setFullscreen(enable) {
    if (!panelEl) return;
    ensurePanelVisible();
    panelEl.classList.toggle("fullscreen", enable);
    if (fsBtn) fsBtn.textContent = enable ? "✕ Exit Fullscreen" : "⛶ Fullscreen";
    document.body.style.overflow = enable ? "hidden" : "";
    if (currentPdfDoc) {
      requestAnimationFrame(() => buildPdfSlots(currentPdfDoc, currentPage, ++loadSeq));
    }
  }

  fsBtn?.addEventListener("click", () => {
    setFullscreen(!panelEl?.classList.contains("fullscreen"));
  });

  collapseBtn?.addEventListener("click", () => {
    if (!panelEl) return;
    if (panelEl.classList.contains("fullscreen")) setFullscreen(false);
    const collapsed = panelEl.classList.toggle("collapsed");
    collapseBtn.textContent = collapsed ? "▸ Show Preview" : "▾ Hide";
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (panelEl?.classList.contains("fullscreen")) setFullscreen(false);
      closeLightbox();
    }
  });

  // Document switcher tabs inside the preview panel
  docTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      ensurePanelVisible();
      activeDoc = btn.dataset.readerDoc || "monograph";
      loadCurrentDoc(1);
    });
  });

  // External "Read in Panel" buttons across Hero, Section 01 Cards, Section 04, and Section 06
  document.querySelectorAll("[data-open-doc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ensurePanelVisible();
      const docKey = btn.dataset.openDoc || "monograph";
      const targetP = parseInt(btn.dataset.openPage || "1", 10) || 1;
      if (docKey !== activeDoc || !currentPdfDoc) {
        activeDoc = docKey;
        loadCurrentDoc(targetP);
      } else if (btn.dataset.openPage) {
        goToPage(targetP, true);
      }
      panelEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // 10-Language Monograph Selector
  const BCP47_LANG = {
    en: "en",
    fr: "fr",
    de: "de",
    nl: "nl",
    ja: "ja",
    ko: "ko",
    zh: "zh-Hans",
    fil: "tl",
    hi: "hi",
    ta: "ta"
  };

  if (container && titleEl && absEl && dlBtn) {
    const syncLangUI = (reloadPdf = true) => {
      const item = PREPRINTS[activeLang] || PREPRINTS.en;
      const bcp = BCP47_LANG[activeLang] || activeLang;
      titleEl.textContent = item.title;
      titleEl.setAttribute("lang", bcp);
      absEl.textContent = item.abstract;
      absEl.setAttribute("lang", bcp);
      dlBtn.setAttribute("href", item.file);
      dlBtn.setAttribute("download", item.filename);
      dlBtn.textContent = `⬇ Download ${item.label} PDF`;
      dlBtn.setAttribute("lang", bcp);
      if (tabMonograph) {
        tabMonograph.textContent = `📘 Master Monograph (${activeLang.toUpperCase()})`;
      }
      container.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === activeLang);
      });
      if (reloadPdf) {
        ensurePanelVisible();
        activeDoc = "monograph";
        loadCurrentDoc(1);
      }
    };

    Object.entries(PREPRINTS).forEach(([code, info]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-btn";
      btn.dataset.lang = code;
      btn.setAttribute("lang", BCP47_LANG[code] || code);
      btn.textContent = info.label;
      btn.addEventListener("click", () => {
        activeLang = code;
        syncLangUI(true);
      });
      container.appendChild(btn);
    });

    prevBtn?.addEventListener("click", () => {
      ensurePanelVisible();
      if (activeDoc !== "monograph") {
        activeDoc = "monograph";
        loadCurrentDoc(1);
      }
      panelEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    const qDoc = params.get("doc");
    const qPage = parseInt(params.get("page") || "1", 10) || 1;
    if (qLang && PREPRINTS[qLang]) activeLang = qLang;
    syncLangUI(false);
    if (qDoc && PAPER_DOCS[qDoc]) activeDoc = qDoc;
    loadCurrentDoc(qPage);
  } else {
    loadCurrentDoc(1);
  }
}

// ── 2. Interactive 3D Bloch Kinesphere (With Smooth Animated Gate Transitions) ──
function initBlochSphere() {
  const wrap = document.getElementById("bloch-canvas-wrap");
  const thetaSlider = document.getElementById("theta-slider");
  const phiSlider = document.getElementById("phi-slider");
  const thetaVal = document.getElementById("theta-val");
  const phiVal = document.getElementById("phi-val");
  const ketEl = document.getElementById("ket-readout");
  const cueEl = document.getElementById("bloch-gate-cue");
  const p0Fill = document.getElementById("p0-fill");
  const p1Fill = document.getElementById("p1-fill");
  const p0Txt = document.getElementById("p0-txt");
  const p1Txt = document.getElementById("p1-txt");
  if (!wrap) return;

  const canvas = document.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  wrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let theta = Math.PI / 3;
  let phi = Math.PI / 4;
  let yaw = -0.62;
  let pitch = 0.32;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let animId = null;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(280, Math.floor(rect.width * dpr));
    canvas.height = Math.max(260, Math.floor(rect.height * dpr));
    draw();
  }

  function project([x, y, z], cx, cy, R) {
    const vx = y, vy = z, vz = x;
    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const x1 = vx * cyaw + vz * syaw;
    const z1 = -vx * syaw + vz * cyaw;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = vy * cp - z1 * sp;
    const z2 = vy * sp + z1 * cp;
    const persp = 3.6 / (3.6 - z2 * 0.55);
    return { sx: cx + x1 * R * persp, sy: cy - y2 * R * persp };
  }

  function updateReadout() {
    const degT = Math.round((theta * 180) / Math.PI);
    const degP = Math.round(((phi * 180) / Math.PI + 360) % 360);
    if (thetaSlider) thetaSlider.value = String(degT);
    if (phiSlider) phiSlider.value = String(degP);
    if (thetaVal) thetaVal.textContent = `${degT}°`;
    if (phiVal) phiVal.textContent = `${degP}°`;

    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    const p0 = c * c;
    const p1 = s * s;
    const levelTag = p0 > 0.72 ? "LIVE (Up)" : p1 > 0.72 ? "BUCK (Low)" : "KRUMP (Mid Superposition)";

    if (ketEl) {
      ketEl.textContent = `|ψ⟩ = ${c.toFixed(3)}|0⟩ + e^(i·${degP}°)·${s.toFixed(3)}|1⟩  ·  ${levelTag}`;
    }
    if (p0Fill) p0Fill.style.width = `${(p0 * 100).toFixed(1)}%`;
    if (p1Fill) p1Fill.style.width = `${(p1 * 100).toFixed(1)}%`;
    if (p0Txt) p0Txt.textContent = `${(p0 * 100).toFixed(1)}%`;
    if (p1Txt) p1Txt.textContent = `${(p1 * 100).toFixed(1)}%`;
  }

  function drawRing(fnPoint, cx, cy, R, stroke, dashed = false) {
    ctx.save();
    ctx.beginPath();
    if (dashed) ctx.setLineDash([5, 5]);
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const p = project(fnPoint(a), cx, cy, R);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.35 * (window.devicePixelRatio || 1);
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.55; // Slight offset so +Z label sits comfortably below overlay badge
    const R = Math.min(w, h) * 0.31;

    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.015, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(158, 183, 180, 0.24)";
    ctx.lineWidth = 1.5 * dpr;
    ctx.stroke();

    drawRing((a) => [Math.cos(a), Math.sin(a), 0], cx, cy, R, "rgba(56, 214, 196, 0.52)", false);
    drawRing((a) => [Math.cos(a), 0, Math.sin(a)], cx, cy, R, "rgba(158, 183, 180, 0.2)", true);
    drawRing((a) => [0, Math.cos(a), Math.sin(a)], cx, cy, R, "rgba(158, 183, 180, 0.2)", true);

    const axes = [
      { from: [0, 0, -1], to: [0, 0, 1], labelPos: [0, 0, 1.18], negPos: [0, 0, -1.18], posTxt: "|0⟩ LIVE (+Z)", negTxt: "|1⟩ BUCK (-Z)", color: "rgba(238,247,245,0.55)" },
      { from: [-1, 0, 0], to: [1, 0, 0], labelPos: [1.22, 0, 0], negPos: [-1.22, 0, 0], posTxt: "|+⟩ Fwd (+X)", negTxt: "|−⟩ Back", color: "rgba(56,214,196,0.4)" },
      { from: [0, -1, 0], to: [0, 1, 0], labelPos: [0, 1.22, 0], negPos: [0, -1.22, 0], posTxt: "|+i⟩ (+Y)", negTxt: "|−i⟩ (-Y)", color: "rgba(56,214,196,0.4)" }
    ];

    ctx.font = `600 ${Math.round(11 * dpr)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    axes.forEach((ax) => {
      const pA = project(ax.from, cx, cy, R);
      const pB = project(ax.to, cx, cy, R);
      ctx.beginPath();
      ctx.moveTo(pA.sx, pA.sy);
      ctx.lineTo(pB.sx, pB.sy);
      ctx.strokeStyle = ax.color;
      ctx.lineWidth = 1.1 * dpr;
      ctx.stroke();

      const lp = project(ax.labelPos, cx, cy, R);
      const np = project(ax.negPos, cx, cy, R);
      ctx.fillStyle = "#eef7f5";
      ctx.fillText(ax.posTxt, lp.sx, lp.sy);
      ctx.fillStyle = "#8ca8a5";
      ctx.fillText(ax.negTxt, np.sx, np.sy);
    });

    const bx = Math.sin(theta) * Math.cos(phi);
    const by = Math.sin(theta) * Math.sin(phi);
    const bz = Math.cos(theta);

    const origin = project([0, 0, 0], cx, cy, R);
    const eqProj = project([bx, by, 0], cx, cy, R);
    const tip = project([bx, by, bz], cx, cy, R);

    ctx.save();
    ctx.setLineDash([3 * dpr, 3 * dpr]);
    ctx.beginPath();
    ctx.moveTo(origin.sx, origin.sy);
    ctx.lineTo(eqProj.sx, eqProj.sy);
    ctx.lineTo(tip.sx, tip.sy);
    ctx.strokeStyle = "rgba(244, 174, 66, 0.42)";
    ctx.lineWidth = 1.2 * dpr;
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(origin.sx, origin.sy);
    ctx.lineTo(tip.sx, tip.sy);
    ctx.strokeStyle = "#f4ae42";
    ctx.lineWidth = 3.2 * dpr;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(tip.sx, tip.sy, 6.5 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = "#f4ae42";
    ctx.shadowColor = "rgba(244, 174, 66, 0.85)";
    ctx.shadowBlur = 12 * dpr;
    ctx.fill();
    ctx.shadowBlur = 0;

    updateReadout();
  }

  function animateTo(targetTheta, targetPhi) {
    cancelAnimationFrame(animId);
    const sTheta = theta;
    const sPhi = phi;
    let dPhi = targetPhi - sPhi;
    if (dPhi > Math.PI) dPhi -= Math.PI * 2;
    if (dPhi < -Math.PI) dPhi += Math.PI * 2;
    const t0 = performance.now();
    const dur = 260;

    function tick(now) {
      const u = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - u, 3);
      theta = sTheta + (targetTheta - sTheta) * ease;
      phi = (sPhi + dPhi * ease + Math.PI * 2) % (Math.PI * 2);
      draw();
      if (u < 1) animId = requestAnimationFrame(tick);
    }
    animId = requestAnimationFrame(tick);
  }

  wrap.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    yaw += dx * 0.009;
    pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.009));
    draw();
  });
  wrap.addEventListener("pointerup", () => { dragging = false; });

  thetaSlider?.addEventListener("input", (e) => {
    cancelAnimationFrame(animId);
    theta = (Number(e.target.value) * Math.PI) / 180;
    draw();
  });
  phiSlider?.addEventListener("input", (e) => {
    cancelAnimationFrame(animId);
    phi = (Number(e.target.value) * Math.PI) / 180;
    draw();
  });

  function applyBlochMatrix(fn) {
    const bx = Math.sin(theta) * Math.cos(phi);
    const by = Math.sin(theta) * Math.sin(phi);
    const bz = Math.cos(theta);
    const [nx, ny, nz] = fn(bx, by, bz);
    const nextTheta = Math.acos(Math.max(-1, Math.min(1, nz)));
    const nextPhi = Math.hypot(nx, ny) > 1e-5 ? (Math.atan2(ny, nx) + Math.PI * 2) % (Math.PI * 2) : phi;
    animateTo(nextTheta, nextPhi);
  }

  const gateButtons = document.querySelectorAll("[data-bloch-gate]");
  gateButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const g = btn.dataset.blochGate;
      gateButtons.forEach((b) => b.classList.toggle("active-gate", b === btn));
      if (cueEl && GATE_CUES[g]) cueEl.textContent = GATE_CUES[g];

      if (g === "H") applyBlochMatrix((x, y, z) => [z, -y, x]);
      else if (g === "X") applyBlochMatrix((x, y, z) => [x, -y, -z]);
      else if (g === "Z") applyBlochMatrix((x, y, z) => [-x, -y, z]);
      else if (g === "RX") applyBlochMatrix((x, y, z) => [x, -z, y]);
      else if (g === "S") applyBlochMatrix((x, y, z) => [-y, x, z]);
      else if (g === "COLLAPSE") {
        const p0 = Math.cos(theta / 2) ** 2;
        animateTo(Math.random() < p0 ? 0 : Math.PI, phi);
      } else if (g === "RESET") {
        animateTo(0, 0);
      }
    });
  });

  window.addEventListener("resize", resize);
  resize();
}

// ── 3. Laban × Krump × Quantum Interactive Mapper ──
function initLkqMapper() {
  const listEl = document.getElementById("lkq-list");
  const detailEl = document.getElementById("lkq-detail");
  const effortWrap = document.getElementById("effort-chips");
  if (!listEl || !detailEl) return;

  let activeIdx = 0;
  LKQ_DATA.forEach((row, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lkq-item ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `
      <span><strong>${row.factor.split(" ")[0]}</strong><br><small style="color:var(--ink-muted)">${row.factor}</small></span>
      <span class="lkq-move">${row.move}</span>
      <span class="lkq-op" style="text-align:right;font-size:0.82rem;color:var(--signal)">${row.quantum}</span>
    `;
    btn.addEventListener("click", () => {
      activeIdx = idx;
      listEl.querySelectorAll(".lkq-item").forEach((el, i) => el.classList.toggle("active", i === activeIdx));
      effortWrap?.querySelectorAll(".effort-chip").forEach((el) => el.classList.remove("active"));
      detailEl.textContent = row.detail;
    });
    listEl.appendChild(btn);
  });
  detailEl.textContent = LKQ_DATA[0].detail;

  if (effortWrap) {
    Object.entries(EFFORT_ACTIONS).forEach(([name, text]) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "effort-chip";
      chip.textContent = name;
      chip.addEventListener("click", () => {
        listEl.querySelectorAll(".lkq-item").forEach((el) => el.classList.remove("active"));
        effortWrap.querySelectorAll(".effort-chip").forEach((c) => c.classList.toggle("active", c === chip));
        detailEl.textContent = text;
      });
      effortWrap.appendChild(chip);
    });
  }
}

// ── 3B. Interactive 5-Line Benesh Movement Notation (BMN) Sight-Reader ──
const BMN_PRESETS = [
  {
    id: "stomp",
    label: "1. STOMP (BUCK)",
    level: "BUCK",
    effort: "Strong · Sudden · Direct (Punch)",
    discopy: "H (Hadamard Superposition / Collapse)",
    pauli: "|1⟩ ↔ |+⟩ Kick",
    thetaDeg: 145,
    phiDeg: 0,
    lh: { s: 1.55, u: -0.95, sig: 0 },
    rh: { s: 1.55, u: 0.95, sig: 0 },
    lf: { s: 0.0, u: -0.75, sig: 0 },
    rf: { s: 0.42, u: 0.78, sig: 1 },
    pelvisS: 1.72,
    g1Desc: "Grounded wide crouch · Right foot strike (+3.82× BW) · 29.79 mm closed-loop G1 MPJPE"
  },
  {
    id: "jab",
    label: "2. JAB (Line-4/5)",
    level: "KRUMP → LIVE",
    effort: "Strong · Sudden · Direct (Jab)",
    discopy: "X (Pauli-X Bit Flip)",
    pauli: "|+⟩ / L5 Overhead Edit",
    thetaDeg: 38,
    phiDeg: 0,
    lh: { s: 2.85, u: -0.62, sig: 0 },
    rh: { s: 4.15, u: 0.85, sig: 1 },
    lf: { s: 0.0, u: -0.58, sig: 0 },
    rf: { s: 0.0, u: 0.62, sig: -1 },
    pelvisS: 2.02,
    g1Desc: "Ballistic right-hand anterior punch above L4/L5 (+155.5 mm overhead G1 lift · 27.53 mm MPJPE)"
  },
  {
    id: "chest_pop",
    label: "3. CHEST POP (LIVE)",
    level: "LIVE",
    effort: "Strong · Sudden · Bound (Arrest)",
    discopy: "Z (Pauli-Z Phase Flip)",
    pauli: "|0⟩ → −|1⟩ Phase",
    thetaDeg: 22,
    phiDeg: 180,
    lh: { s: 2.95, u: -1.05, sig: -1 },
    rh: { s: 2.95, u: 1.05, sig: -1 },
    lf: { s: 0.0, u: -0.52, sig: 0 },
    rf: { s: 0.0, u: 0.52, sig: 0 },
    pelvisS: 2.15,
    g1Desc: "Anterior sternum snap + scapular retraction (`—` behind coronal plane · 109.73% p99 jerk restored)"
  },
  {
    id: "arm_swing",
    label: "4. ARM SWING (KRUMP)",
    level: "KRUMP",
    effort: "Strong · Sustained · Free (Slash)",
    discopy: "Rx(π/2) Continuous Foil",
    pauli: "|+i⟩ / |−i⟩ Equator",
    thetaDeg: 90,
    phiDeg: 90,
    lh: { s: 2.35, u: -1.35, sig: 0 },
    rh: { s: 3.15, u: 1.48, sig: 1 },
    lf: { s: 0.0, u: -0.68, sig: 0 },
    rf: { s: 0.0, u: 0.68, sig: 0 },
    pelvisS: 1.96,
    g1Desc: "Wide centrifugal whip arc across L3–L4 (24.22 mm BMN-Ext5 IK accuracy in 1.28 ms)"
  },
  {
    id: "buck_hop",
    label: "5. BUCK HOP (d_H=3)",
    level: "BUCK",
    effort: "Strong · Sudden · Rebound",
    discopy: "S = Rz(π/2) Quarter Phase",
    pauli: "CatKS Disambiguated (≠ STOMP)",
    thetaDeg: 132,
    phiDeg: 90,
    lh: { s: 2.15, u: -1.18, sig: 1 },
    rh: { s: 2.15, u: 1.18, sig: -1 },
    lf: { s: 0.55, u: -0.82, sig: 1 },
    rf: { s: 0.55, u: 0.82, sig: -1 },
    pelvisS: 1.68,
    g1Desc: "Airborne low rebound · Resolves pure-level BUCK ambiguity vs STOMP (Hamming d_H = 3)"
  },
  {
    id: "pauli_octa",
    label: "6. Pauli |+⟩ / |−⟩ Pair",
    level: "KRUMP Equator",
    effort: "Balanced Equatorial Stave",
    discopy: "(H ⊗ Z·H) Bell Stave Seed",
    pauli: "|+⟩ (L3 |) & |−⟩ (L3 —)",
    thetaDeg: 90,
    phiDeg: 0,
    lh: { s: 2.0, u: -1.15, sig: 0 },
    rh: { s: 2.0, u: 1.15, sig: -1 },
    lf: { s: 0.0, u: -0.5, sig: 0 },
    rf: { s: 0.0, u: 0.5, sig: 0 },
    pelvisS: 2.0,
    g1Desc: "Exact 6/6 Pauli-octahedron stave bijection (diagonal fidelity 1.000000 · Klein V₄ err 4.4×10⁻¹⁶)"
  }
];

function initBeneshSightReader() {
  const pillsEl = document.getElementById("bmn-preset-pills");
  const svgEl = document.getElementById("bmn-stave-svg");
  const qkBox = document.getElementById("bmn-quantum-readout");
  const rbBox = document.getElementById("bmn-robotics-readout");
  const mirrorBtn = document.getElementById("bmn-mirror-btn");
  const daggerBtn = document.getElementById("bmn-dagger-btn");
  if (!pillsEl || !svgEl || !qkBox || !rbBox) return;

  const G1_LINES = [
    { idx: 1, s: 0, name: "L1 Floor", z: -0.0019 },
    { idx: 2, s: 1, name: "L2 Knee", z: 0.3407 },
    { idx: 3, s: 2, name: "L3 Waist", z: 0.8240 },
    { idx: 4, s: 3, name: "L4 Shoulder", z: 1.0718 },
    { idx: 5, s: 4, name: "L5 Headtop", z: 1.3068 }
  ];

  let activeIdx = 1; // Default to JAB so L5 overhead + anterior dot pop visually
  let mirrored = false;
  let daggered = false;

  function staveZ(sVal) {
    const clamped = Math.max(0, Math.min(4.4, sVal));
    const lo = Math.min(3, Math.floor(clamped));
    const frac = clamped - lo;
    return G1_LINES[lo].z + frac * (G1_LINES[lo + 1].z - G1_LINES[lo].z);
  }

  function transformLimb(limb) {
    return {
      s: limb.s,
      u: mirrored ? -limb.u : limb.u,
      sig: daggered ? -limb.sig : limb.sig
    };
  }

  function glyphSvg(cx, cy, sig, color, label) {
    let shape = "";
    if (sig === 1) {
      // • In front of coronal plane
      shape = `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.6" fill="${color}" stroke="#091214" stroke-width="1.5" />`;
    } else if (sig === -1) {
      // — Behind coronal plane
      shape = `<line x1="${(cx - 8).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + 8).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${color}" stroke-width="3.6" stroke-linecap="round" />`;
    } else {
      // | Level with coronal plane
      shape = `<line x1="${cx.toFixed(1)}" y1="${(cy - 8).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy + 8).toFixed(1)}" stroke="${color}" stroke-width="3.4" stroke-linecap="round" />`;
    }
    const symTxt = sig === 1 ? "• front" : sig === -1 ? "— behind" : "| level";
    return `${shape}<text x="${cx.toFixed(1)}" y="${(cy - 12).toFixed(1)}" fill="${color}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="middle">${label} (${symTxt})</text>`;
  }

  function render() {
    const base = BMN_PRESETS[activeIdx] || BMN_PRESETS[0];
    pillsEl.querySelectorAll(".lang-btn").forEach((b, i) => b.classList.toggle("active", i === activeIdx));
    mirrorBtn?.classList.toggle("btn-primary", mirrored);
    daggerBtn?.classList.toggle("btn-amber", daggered);

    // Mirror swaps anatomical L<->R and negates u; dagger flips sagittal front<->back
    const rawLH = mirrored ? base.rh : base.lh;
    const rawRH = mirrored ? base.lh : base.rh;
    const rawLF = mirrored ? base.rf : base.lf;
    const rawRF = mirrored ? base.lf : base.rf;
    const lh = transformLimb(rawLH);
    const rh = transformLimb(rawRH);
    const lf = transformLimb(rawLF);
    const rf = transformLimb(rawRF);

    const yOfS = (s) => 172 - s * 32; // L1=172, L5=44
    const centerX = 395;
    const xOfU = (u) => centerX + u * 68;

    let parts = [];
    // Ledger Effort header
    parts.push(
      `<text x="148" y="20" fill="#38d6c4" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">5-LINE BENESH STAVE (DORSAL VIEW · LEFT = LEFT, RIGHT = RIGHT)</text>`
    );
    parts.push(
      `<text x="742" y="20" fill="#f4ae42" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="end">LMA Ledger: ${base.effort}</text>`
    );

    // Draw 5 stave lines
    G1_LINES.forEach((ln) => {
      const y = yOfS(ln.s);
      parts.push(
        `<line x1="145" y1="${y}" x2="742" y2="${y}" stroke="rgba(216,235,232,0.34)" stroke-width="1.35" />` +
          `<text x="136" y="${y + 3.5}" fill="#9eb7b4" font-family="JetBrains Mono, monospace" font-size="10" text-anchor="end">${ln.name} (${ln.z.toFixed(2)}m)</text>`
      );
    });

    // Barlines & dorsal spine centerline
    parts.push(`<line x1="145" y1="44" x2="145" y2="172" stroke="#eef7f5" stroke-width="2.2" />`);
    parts.push(`<line x1="742" y1="44" x2="742" y2="172" stroke="#eef7f5" stroke-width="2.2" />`);
    parts.push(`<line x1="736" y1="44" x2="736" y2="172" stroke="rgba(238,247,245,0.55)" stroke-width="1.1" />`);
    parts.push(
      `<line x1="${centerX}" y1="36" x2="${centerX}" y2="180" stroke="rgba(56,214,196,0.25)" stroke-width="1.2" stroke-dasharray="4 4" />`
    );

    // Subtle dorsal torso reference silhouette between pelvis and shoulder
    const yPelvis = yOfS(base.pelvisS);
    const yShoulder = yOfS(3.0);
    parts.push(`<circle cx="${centerX}" cy="${yOfS(3.65)}" r="9" fill="none" stroke="rgba(158,183,180,0.28)" stroke-width="1.5" />`);
    parts.push(`<line x1="${centerX}" y1="${yShoulder}" x2="${centerX}" y2="${yPelvis}" stroke="rgba(158,183,180,0.28)" stroke-width="2" />`);
    parts.push(
      `<path d="M ${centerX - 18} ${yShoulder} Q ${(xOfU(lh.u) + centerX) * 0.5} ${(yShoulder + yOfS(lh.s)) * 0.5} ${xOfU(lh.u)} ${yOfS(lh.s)}" fill="none" stroke="rgba(56,214,196,0.35)" stroke-width="1.8" />`
    );
    parts.push(
      `<path d="M ${centerX + 18} ${yShoulder} Q ${(xOfU(rh.u) + centerX) * 0.5} ${(yShoulder + yOfS(rh.s)) * 0.5} ${xOfU(rh.u)} ${yOfS(rh.s)}" fill="none" stroke="rgba(244,174,66,0.35)" stroke-width="1.8" />`
    );

    // Limb glyphs
    parts.push(glyphSvg(xOfU(lh.u), yOfS(lh.s), lh.sig, "#38d6c4", "LH"));
    parts.push(glyphSvg(xOfU(rh.u), yOfS(rh.s), rh.sig, "#f4ae42", "RH"));
    parts.push(glyphSvg(xOfU(lf.u), yOfS(lf.s), lf.sig, "#a78bfa", "LF"));
    parts.push(glyphSvg(xOfU(rf.u), yOfS(rf.s), rf.sig, "#ff9a76", "RF"));

    // Symmetry badge on stave
    const symMode =
      mirrored && daggered
        ? "Klein V₄: ★ ∘ † Applied"
        : mirrored
          ? "Coronal Mirror ★ (u ↦ −u)"
          : daggered
            ? "Sagittal Flip † (• ↔ —)"
            : "Canonical Stave Frame";
    parts.push(
      `<rect x="556" y="179" width="180" height="20" rx="4" fill="rgba(20,37,41,0.92)" stroke="rgba(56,214,196,0.35)" />` +
        `<text x="646" y="192.5" fill="#d8ebe8" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">${symMode}</text>`
    );

    svgEl.innerHTML = parts.join("");

    // Compute Quantum & Robotics readouts
    const effPhi = ((mirrored ? 360 - base.phiDeg : base.phiDeg) + (daggered ? 180 : 0)) % 360;
    const thRad = (base.thetaDeg * Math.PI) / 180;
    const c0 = Math.cos(thRad / 2).toFixed(3);
    const s1 = Math.sin(thRad / 2).toFixed(3);

    const rhX = (rh.sig * 0.22).toFixed(2);
    const rhY = (-rh.u * 0.12).toFixed(2);
    const rhZ = staveZ(rh.s).toFixed(3);

    qkBox.innerHTML =
      `<span style="color:var(--signal);font-weight:700">Lane K327 · Quantum Choreology (C_BMN×LMA → FHilb)</span>\n` +
      `Bloch State : |ψ⟩ = ${c0}|0⟩ + e^(i·${effPhi}°)·${s1}|1⟩  (θ=${base.thetaDeg}°, φ=${effPhi}°)\n` +
      `Operator    : ${base.discopy}  ·  ${base.pauli}\n` +
      `Guarantees  : 68/68 Lean 4 theorems · 1,296/1,296 duet confluence · 0 physical QPU shots`;

    rbBox.innerHTML =
      `<span style="color:var(--amber);font-weight:700">Lane K326 · Pure-Robotics Unitree G1 (BMN2G1 + CBF-QP)</span>\n` +
      `RH 3D Target: (x_sag = ${rhX} m, y_cor = ${rhY} m, z_stave = ${rhZ} m) · Level ${base.level}\n` +
      `Kinematics  : ${base.g1Desc}\n` +
      `Compression : 28.96× full-track · 24.22 mm BMN-Ext5 IK (1.28 ms) · 6/6 score edits PASS`;
  }

  BMN_PRESETS.forEach((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-btn";
    btn.textContent = p.label;
    btn.addEventListener("click", () => {
      activeIdx = idx;
      render();
    });
    pillsEl.appendChild(btn);
  });

  mirrorBtn?.addEventListener("click", () => {
    mirrored = !mirrored;
    render();
  });
  daggerBtn?.addEventListener("click", () => {
    daggered = !daggered;
    render();
  });

  render();
}

// ── 4. DisCoPy String-Diagram Stepper (With Direct Layer Pills + Auto-Play) ──
function initDiscopyStepper() {
  const nextBtn = document.getElementById("discopy-next");
  const autoBtn = document.getElementById("discopy-autoplay");
  const pillsWrap = document.getElementById("discopy-pills");
  const titleEl = document.getElementById("discopy-step-title");
  const circEl = document.getElementById("discopy-step-circuit");
  const descEl = document.getElementById("discopy-step-desc");
  if (!titleEl || !circEl || !descEl) return;

  let step = 4;
  let autoTimer = null;

  const pillBtns = DISCOPY_STEPS.map((s, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "step-pill";
    b.textContent = s.short;
    b.addEventListener("click", () => {
      stopAuto();
      step = idx;
      render();
    });
    pillsWrap?.appendChild(b);
    return b;
  });

  function render() {
    const info = DISCOPY_STEPS[step];
    titleEl.textContent = info.title;
    circEl.textContent = info.circuit;
    descEl.textContent = info.desc;
    pillBtns.forEach((b, i) => b.classList.toggle("active", i === step));
    for (let i = 0; i < 5; i++) {
      const layer = document.getElementById(`dc-layer-${i}`);
      if (!layer) continue;
      layer.classList.toggle("lit", i <= step);
      layer.classList.toggle("current", i === step);
    }
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      if (autoBtn) autoBtn.textContent = "▶ Auto-Play";
    }
  }

  nextBtn?.addEventListener("click", () => {
    stopAuto();
    step = (step + 1) % DISCOPY_STEPS.length;
    render();
  });

  autoBtn?.addEventListener("click", () => {
    if (autoTimer) {
      stopAuto();
    } else {
      step = 0;
      render();
      autoBtn.textContent = "⏸ Pause";
      autoTimer = setInterval(() => {
        step = (step + 1) % DISCOPY_STEPS.length;
        render();
      }, 1900);
    }
  });

  for (let i = 0; i < 5; i++) {
    const layer = document.getElementById(`dc-layer-${i}`);
    if (layer) {
      layer.style.cursor = "pointer";
      layer.addEventListener("click", () => {
        stopAuto();
        step = i;
        render();
      });
    }
  }
  render();
}

// ── 5. KrumpRobot Multi-View Stage + Custom Dark 140 BPM Audio Scrubber ──
function initKrumpRobotTimeline() {
  const wrap = document.getElementById("phrase-timeline");
  const video = document.getElementById("compare-video");
  const videoCap = document.getElementById("video-stage-caption");
  const audio = document.getElementById("krump-audio");
  const descBox = document.getElementById("phrase-active-desc");

  const playBtn = document.getElementById("audio-play-btn");
  const seekSlider = document.getElementById("audio-seek");
  const timeReadout = document.getElementById("audio-time-readout");
  const beatLed = document.getElementById("beat-led");
  const muteBtn = document.getElementById("audio-mute-btn");
  if (!wrap) return;

  let activeMode = "matrix4";
  const modeBtns = document.querySelectorAll("[data-video-mode]");

  function setVideoMode(mode, seekTo = null, autoPlay = false) {
    if (!VIDEO_MODES[mode] || !video) return;
    const changed = activeMode !== mode;
    activeMode = mode;
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.videoMode === mode));
    if (videoCap) videoCap.textContent = VIDEO_MODES[mode].caption;

    if (changed) {
      video.src = VIDEO_MODES[mode].src;
      video.poster = VIDEO_MODES[mode].poster;
      video.load();
    }

    const applySeek = () => {
      if (seekTo !== null) {
        video.currentTime = Math.min(seekTo, video.duration || seekTo);
      }
      if (autoPlay) {
        // Pause standalone soundtrack if full138 video (which has master audio) plays
        if (mode === "full138" && audio && !audio.paused) audio.pause();
        video.play().catch(() => {});
      }
    };

    if (changed && seekTo !== null) {
      video.addEventListener("loadedmetadata", applySeek, { once: true });
    } else {
      applySeek();
    }
  }

  modeBtns.forEach((b) => {
    b.addEventListener("click", () => setVideoMode(b.dataset.videoMode, null, false));
  });

  // Custom Dark Audio Player Controls
  playBtn?.addEventListener("click", () => {
    if (!audio) return;
    if (audio.paused) {
      if (activeMode === "full138" && video && !video.paused) video.pause();
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  audio?.addEventListener("play", () => {
    if (playBtn) playBtn.textContent = "⏸";
    beatLed?.classList.add("playing");
  });
  audio?.addEventListener("pause", () => {
    if (playBtn) playBtn.textContent = "▶";
    beatLed?.classList.remove("playing");
  });
  audio?.addEventListener("ended", () => {
    if (playBtn) playBtn.textContent = "▶";
    beatLed?.classList.remove("playing");
  });

  seekSlider?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    if (audio) audio.currentTime = val;
    if (activeMode === "full138" && video) video.currentTime = val;
    syncByTime(val);
  });

  muteBtn?.addEventListener("click", () => {
    if (!audio) return;
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
  });

  // 6-Phrase Timeline Buttons
  const buttons = KRUMP_PHRASES.map((p, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `phrase-btn ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `
      <span class="phrase-time">${p.time}</span>
      <span><strong>${p.name}</strong></span>
      <span class="phrase-bars">${p.bars}</span>
    `;
    btn.addEventListener("click", () => {
      // Switch to full 1:38 video automatically so phrases 2..6 (0:14..1:38) play seamlessly!
      setVideoMode("full138", p.start, true);
      if (audio) {
        audio.currentTime = p.start;
        if (seekSlider) seekSlider.value = String(p.start);
        if (timeReadout) timeReadout.textContent = `${fmtTime(p.start)} / 1:38`;
      }
      setActive(idx);
    });
    wrap.appendChild(btn);
    return btn;
  });

  function setActive(idx) {
    buttons.forEach((b, i) => b.classList.toggle("active", i === idx));
    if (descBox && KRUMP_PHRASES[idx]) {
      descBox.textContent = `${KRUMP_PHRASES[idx].name} (${KRUMP_PHRASES[idx].bars} · ${KRUMP_PHRASES[idx].time}): ${KRUMP_PHRASES[idx].desc}`;
    }
  }
  setActive(0);

  function syncByTime(t) {
    const idx = KRUMP_PHRASES.findIndex((p) => t >= p.start && t < p.end);
    if (idx !== -1) setActive(idx);
  }

  video?.addEventListener("timeupdate", () => {
    if (activeMode === "full138") {
      syncByTime(video.currentTime);
      if (audio?.paused) {
        if (seekSlider) seekSlider.value = String(video.currentTime);
        if (timeReadout) timeReadout.textContent = `${fmtTime(video.currentTime)} / 1:38`;
      }
    }
  });

  audio?.addEventListener("timeupdate", () => {
    const cur = audio.currentTime;
    const dur = audio.duration || 98.46;
    if (seekSlider) seekSlider.value = String(cur);
    if (timeReadout) timeReadout.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    syncByTime(cur);
  });
}

// ── 6. BibTeX Tabs, Download .bib & Copy Utilities ──
function initBibtexAndCopy() {
  const pre = document.getElementById("bibtex-code");
  const copyBibBtn = document.getElementById("copy-bibtex-btn");
  const dlBibBtn = document.getElementById("download-bibtex-btn");
  let activeKey = "monograph";

  document.querySelectorAll("[data-bib-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeKey = btn.dataset.bibTab;
      document.querySelectorAll("[data-bib-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      if (pre) pre.textContent = BIBTEX[activeKey];
    });
  });
  if (pre) pre.textContent = BIBTEX[activeKey];

  copyBibBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX[activeKey]);
      showToast(`✓ Copied ${activeKey} BibTeX to clipboard`);
    } catch {}
  });

  dlBibBtn?.addEventListener("click", () => {
    const blob = new Blob([BIBTEX[activeKey] + "\n"], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quantum-krump-${activeKey}.bib`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`⬇ Downloaded quantum-krump-${activeKey}.bib`);
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        showToast("✓ Copied to clipboard");
      } catch {}
    });
  });
}

// ── 6. Sleek Dark-Native Interactive Benchmark Charts (Apache ECharts) ──
function initBenchmarkCharts() {
  const btnInteractive = document.getElementById("btn-chart-interactive");
  const btnStatic = document.getElementById("btn-chart-static");
  const cards = document.querySelectorAll("#benchmark-fig-grid .fig-card");

  const setChartMode = (interactive) => {
    cards.forEach((c) => c.classList.toggle("interactive-mode", interactive));
    if (btnInteractive && btnStatic) {
      btnInteractive.className = interactive ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm";
      btnStatic.className = !interactive ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm";
    }
    if (interactive) {
      requestAnimationFrame(() => instances.forEach((ch) => ch.resize()));
    }
  };

  btnInteractive?.addEventListener("click", () => setChartMode(true));
  btnStatic?.addEventListener("click", () => setChartMode(false));

  if (!window.echarts) {
    setChartMode(false);
    return;
  }

  const instances = [];
  const baseText = { fontFamily: "JetBrains Mono, monospace", color: "#9eb7b4" };
  const baseGrid = { top: 48, right: 22, bottom: 40, left: 64 };
  const baseTooltip = {
    trigger: "axis",
    backgroundColor: "rgba(11, 21, 23, 0.96)",
    borderColor: "rgba(45, 212, 191, 0.45)",
    textStyle: { color: "#eef7f5", fontFamily: "IBM Plex Sans, sans-serif", fontSize: 12 }
  };
  const saveTool = {
    right: 6,
    top: 4,
    iconStyle: { borderColor: "#688082" },
    feature: { saveAsImage: { type: "svg", title: "Save SVG", backgroundColor: "#0c181b" } }
  };

  // Fig. A: Barren-Plateau Gradient Variance (Log Scale)
  const elBarren = document.getElementById("echart-barren");
  if (elBarren) {
    const ch = window.echarts.init(elBarren, null, { renderer: "svg" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseText,
      toolbox: saveTool,
      tooltip: baseTooltip,
      legend: { top: 6, left: 8, textStyle: { color: "#eef7f5", fontSize: 10.5 }, itemWidth: 14, itemGap: 10 },
      grid: baseGrid,
      xAxis: {
        type: "category",
        name: "Qubits (n)",
        nameLocation: "middle",
        nameGap: 25,
        data: ["n = 4", "n = 6", "n = 8", "n = 10"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } }
      },
      yAxis: {
        type: "log",
        name: "Var[∂_θ L] (log)",
        nameLocation: "middle",
        nameGap: 48,
        min: 0.0006,
        max: 0.08,
        axisLabel: {
          formatter: (v) => (v >= 0.01 ? v.toFixed(2) : v.toExponential(0))
        },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } },
        axisLine: { show: false }
      },
      series: [
        {
          name: "DisCoPy Frobenius (Ours)",
          type: "line",
          smooth: 0.25,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 3, color: "#2dd4bf" },
          itemStyle: { color: "#2dd4bf" },
          areaStyle: {
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(45, 212, 191, 0.28)" },
              { offset: 1, color: "rgba(45, 212, 191, 0.01)" }
            ])
          },
          data: [0.011136, 0.006016, 0.00515, 0.006167]
        },
        {
          name: "Haar-Random Circuit",
          type: "line",
          symbol: "rect",
          symbolSize: 7,
          lineStyle: { width: 2.5, type: "dashed", color: "#f26a4b" },
          itemStyle: { color: "#f26a4b" },
          data: [0.047457, 0.015092, 0.004163, 0.001047]
        },
        {
          name: "O(2⁻ⁿ) Vanishing Bound",
          type: "line",
          symbol: "none",
          lineStyle: { width: 1.5, type: "dotted", color: "#688082" },
          itemStyle: { color: "#688082" },
          data: [0.047457, 0.011864, 0.002966, 0.000742]
        }
      ]
    });
    instances.push(ch);
  }

  // Fig. B: Bipartite Entanglement Entropy Across 5 Krump Phenotypes
  const elEntropy = document.getElementById("echart-entropy");
  if (elEntropy) {
    const ch = window.echarts.init(elEntropy, null, { renderer: "svg" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseText,
      toolbox: saveTool,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 6, left: 8, textStyle: { color: "#eef7f5", fontSize: 10.5 }, itemWidth: 12 },
      grid: { top: 44, right: 16, bottom: 44, left: 54 },
      xAxis: {
        type: "category",
        data: ["STOMP\n(Brawler)", "JAB\n(Flash)", "CHEST POP\n(BigHomie)", "ARM SWING\n(Flow)", "KILL-OFF\n(Hype)"],
        axisLabel: { fontSize: 10, interval: 0, lineHeight: 13 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } }
      },
      yAxis: {
        type: "value",
        name: "S(ρ_A) bits",
        nameLocation: "middle",
        nameGap: 36,
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        { name: "n = 4", type: "bar", barGap: "12%", itemStyle: { color: "#38bdf8", borderRadius: [3, 3, 0, 0] }, data: [1.0667, 1.2712, 1.3632, 0.0119, 0.7574] },
        { name: "n = 6", type: "bar", itemStyle: { color: "#2dd4bf", borderRadius: [3, 3, 0, 0] }, data: [2.2103, 2.3557, 2.4421, 0.1444, 1.0301] },
        { name: "n = 8", type: "bar", itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] }, data: [3.1691, 3.4372, 3.2141, 0.392, 1.8869] },
        { name: "n = 10", type: "bar", itemStyle: { color: "#f26a4b", borderRadius: [3, 3, 0, 0] }, data: [3.2553, 4.2718, 2.8363, 0.743, 2.1552] }
      ]
    });
    instances.push(ch);
  }

  // Fig. C: Kinesthetic Quantum Metrology & QFI Scaling
  const elQfi = document.getElementById("echart-qfi");
  if (elQfi) {
    const ch = window.echarts.init(elQfi, null, { renderer: "svg" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseText,
      toolbox: saveTool,
      tooltip: baseTooltip,
      legend: { top: 6, left: 8, textStyle: { color: "#eef7f5", fontSize: 10 }, itemWidth: 13, itemGap: 8 },
      grid: { top: 56, right: 20, bottom: 40, left: 56 },
      xAxis: {
        type: "category",
        name: "Qubits (n)",
        nameLocation: "middle",
        nameGap: 24,
        data: ["n = 4", "n = 6", "n = 8", "n = 10", "n = 12 (Lock)"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } }
      },
      yAxis: {
        type: "value",
        name: "Fisher Info F_Q",
        nameLocation: "middle",
        nameGap: 40,
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Heisenberg Ceiling (n²)",
          type: "line",
          smooth: 0.2,
          symbol: "triangle",
          symbolSize: 7,
          lineStyle: { width: 2, type: "dotted", color: "#f26a4b" },
          itemStyle: { color: "#f26a4b" },
          data: [16, 36, 64, 100, 144]
        },
        {
          name: "Session / Group-Lock QFI (Ours)",
          type: "line",
          smooth: 0.15,
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: { width: 3, color: "#2dd4bf" },
          itemStyle: { color: "#2dd4bf" },
          areaStyle: {
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(45, 212, 191, 0.22)" },
              { offset: 1, color: "rgba(45, 212, 191, 0.01)" }
            ])
          },
          data: [4, 6, 8, 10, 40]
        },
        {
          name: "Standard Quantum Limit (n)",
          type: "line",
          symbol: "circle",
          symbolSize: 6,
          lineStyle: { width: 2, type: "dashed", color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [4, 6, 8, 10, 12]
        }
      ]
    });
    instances.push(ch);
  }

  // Fig. D: Haiqu Algorithmic State Compression Scaling
  const elHaiqu = document.getElementById("echart-haiqu");
  if (elHaiqu) {
    const ch = window.echarts.init(elHaiqu, null, { renderer: "svg" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseText,
      toolbox: saveTool,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 6, left: 8, textStyle: { color: "#eef7f5", fontSize: 10.5 }, itemWidth: 13, itemGap: 8 },
      grid: { top: 46, right: 56, bottom: 40, left: 52 },
      xAxis: {
        type: "category",
        name: "Qubits (n)",
        nameLocation: "middle",
        nameGap: 24,
        data: ["n = 4", "n = 6", "n = 8", "n = 10"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } }
      },
      yAxis: [
        {
          type: "value",
          name: "2Q Depth",
          nameLocation: "middle",
          nameGap: 36,
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Reduction",
          nameLocation: "middle",
          nameGap: 42,
          min: 75,
          max: 92,
          axisLabel: { formatter: "{value}%" },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "Raw 2Q Depth",
          type: "bar",
          barWidth: "26%",
          itemStyle: { color: "rgba(158, 183, 180, 0.35)", borderColor: "#9eb7b4", borderRadius: [4, 4, 0, 0] },
          data: [58, 66, 74, 82]
        },
        {
          name: "Haiqu Compressed Depth",
          type: "bar",
          barWidth: "26%",
          itemStyle: { color: "#2dd4bf", borderRadius: [4, 4, 0, 0] },
          label: { show: true, position: "top", color: "#2dd4bf", fontSize: 10, formatter: "{c}" },
          data: [10, 10, 10, 10]
        },
        {
          name: "Depth Reduction (%)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 7,
          lineStyle: { width: 2.5, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [82.76, 84.85, 86.49, 87.8]
        }
      ]
    });
    instances.push(ch);
  }

  // 25. Lane K339: TypeSafe Jev 1.14 -> 1.16 LTSafe 6-Lane Version Replication & Drift Attribution
  const elJev116 = document.getElementById("echart-wm-jev116-k339");
  if (elJev116) {
    const ch = window.echarts.init(elJev116, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 52, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.7, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "K309 Suite\nChecks (%)",
          "K316 Roadmap\nUC01..10 (%)",
          "K317 QK-WM\nGate (%)",
          "K322 Swarm\nGates (%)",
          "K324 Dual WM\nJev+ACI (%)",
          "6-Lane Mean\n1−|Δp| (%)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Same-Day Jev 1.14 vs. Pinned Jev 1.16 LTSafe (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 8.9 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Same-Day jev-1.14.0 Control (Identical Inputs, %)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] },
          data: [90.0, 100.0, 100.0, 100.0, 100.0, 98.53]
        },
        {
          name: "Pinned jev-1.16.0 LTSafe (0 Model Regressions, %)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [90.0, 100.0, 100.0, 100.0, 100.0, 93.11]
        }
      ]
    });
    instances.push(ch);
  }

  if (window.ResizeObserver && instances.length) {
    const ro = new ResizeObserver(() => instances.forEach((ch) => ch.resize()));
    const grid = document.getElementById("benchmark-fig-grid");
    if (grid) ro.observe(grid);
  }
}

/* ============================================================================
   8. Universal Multi-Domain Knowledge Graph Explorer (Apache ECharts · v2.1.0)
   ============================================================================ */
function initKnowledgeGraph() {
  const chartEl = document.getElementById("echart-kg");
  if (!chartEl || !window.echarts) return;

  const layoutRoot = document.getElementById("kg-layout-root");
  const searchInput = document.getElementById("kg-search");
  const searchClear = document.getElementById("kg-search-clear");
  const countBadge = document.getElementById("kg-count-badge");
  const pillsWrap = document.getElementById("kg-domain-pills");
  const spotlightChips = document.querySelectorAll("[data-kg-pick]");
  const layoutBtn = document.getElementById("kg-layout-toggle");
  const egoBtn = document.getElementById("kg-ego-toggle");
  const resetBtn = document.getElementById("kg-reset-btn");
  const mermaidBtn = document.getElementById("kg-mermaid-btn");

  const zoomInBtn = document.getElementById("kg-zoom-in");
  const zoomOutBtn = document.getElementById("kg-zoom-out");
  const zoomFitBtn = document.getElementById("kg-zoom-fit");
  const fullscreenBtn = document.getElementById("kg-fullscreen-btn");
  const backBtn = document.getElementById("kg-back-btn");

  const domainEl = document.getElementById("kg-node-domain");
  const catEl = document.getElementById("kg-node-cat");
  const titleEl = document.getElementById("kg-node-title");
  const idEl = document.getElementById("kg-node-id");
  const formulaEl = document.getElementById("kg-node-formula");
  const descEl = document.getElementById("kg-node-desc");
  const outCountEl = document.getElementById("kg-out-count");
  const inCountEl = document.getElementById("kg-in-count");
  const outListEl = document.getElementById("kg-out-list");
  const inListEl = document.getElementById("kg-in-list");

  const chart = window.echarts.init(chartEl, null, { renderer: "canvas" });
  const LAYOUT_CYCLE = [
    { key: "none", label: "⇄ Layout: Sector Map" },
    { key: "force", label: "⇄ Layout: Force Physics" },
    { key: "circular", label: "⇄ Layout: Circular Ring" }
  ];

  let kg = null;
  let nodeById = new Map();
  let degreeById = new Map();
  let activeDomain = "all";
  let searchQuery = "";
  let layoutIdx = 0; // Default to clean radial Sector Map (zero physics jitter!)
  let egoOnly = false;
  let zoomScale = 1.05;
  let selectedId = "node_krumprobot_cbf_closedloop_cfm";
  const historyStack = [];

  function syncSpotlightChips() {
    spotlightChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.kgPick === selectedId);
    });
  }

  function selectNode(nodeId, pushHistory = true) {
    const n = nodeById.get(nodeId);
    if (!n || !kg) return;
    if (pushHistory && selectedId && selectedId !== n.id && nodeById.has(selectedId)) {
      historyStack.push(selectedId);
      if (historyStack.length > 24) historyStack.shift();
    }
    selectedId = n.id;
    syncSpotlightChips();
    if (backBtn) backBtn.style.display = historyStack.length ? "inline-block" : "none";

    const domMeta = kg.domains[n.domain] || { name: n.domain, color: "#2dd4bf" };
    if (domainEl) {
      domainEl.textContent = domMeta.name;
      domainEl.style.borderColor = domMeta.color;
      domainEl.style.color = domMeta.color;
      domainEl.style.background = "rgba(9, 18, 20, 0.85)";
    }
    if (catEl) catEl.textContent = n.category || "Entity";
    if (titleEl) titleEl.textContent = n.name;
    if (idEl) idEl.textContent = `${n.id} · degree ${degreeById.get(n.id) || 0}`;
    if (formulaEl) formulaEl.textContent = n.formula || "—";
    if (descEl) descEl.textContent = n.description || "";

    const outgoing = kg.edges.filter((e) => e.source === n.id);
    const incoming = kg.edges.filter((e) => e.target === n.id);
    if (outCountEl) outCountEl.textContent = String(outgoing.length);
    if (inCountEl) inCountEl.textContent = String(incoming.length);

    const renderRelButtons = (container, edges, isOutgoing) => {
      if (!container) return;
      container.innerHTML = "";
      if (!edges.length) {
        const empty = document.createElement("div");
        empty.className = "kg-rel-empty";
        empty.textContent = "None in ontology";
        container.appendChild(empty);
        return;
      }
      edges.forEach((edge) => {
        const peerId = isOutgoing ? edge.target : edge.source;
        const peer = nodeById.get(peerId);
        if (!peer) return;
        const peerDom = kg.domains[peer.domain] || { color: "#9eb7b4" };
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kg-rel-btn";

        const left = document.createElement("span");
        const verb = document.createElement("span");
        verb.className = "kg-rel-verb";
        verb.style.color = isOutgoing ? "#38d6c4" : "#f4ae42";
        verb.textContent = isOutgoing ? `${edge.relation} → ` : `← ${edge.relation} `;
        const nameSpan = document.createElement("strong");
        nameSpan.textContent = peer.name;
        left.appendChild(verb);
        left.appendChild(nameSpan);

        const dot = document.createElement("span");
        dot.className = "kg-domain-dot";
        dot.style.background = peerDom.color;
        dot.title = peerDom.name || peer.domain;

        btn.appendChild(left);
        btn.appendChild(dot);
        btn.addEventListener("click", () => {
          if (activeDomain !== "all" && peer.domain !== activeDomain) {
            activeDomain = "all";
            pillsWrap?.querySelectorAll("[data-kg-domain]").forEach((b) => {
              b.classList.toggle("active", b.dataset.kgDomain === "all");
            });
          }
          if (searchQuery) {
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            searchClear?.classList.remove("visible");
          }
          selectNode(peer.id, true);
          renderGraph();
        });
        container.appendChild(btn);
      });
    };

    renderRelButtons(outListEl, outgoing, true);
    renderRelButtons(inListEl, incoming, false);
  }

  function getFilteredSubgraph() {
    if (!kg) return { nodes: [], edges: [], neighborIds: new Set() };
    const neighborIds = new Set([selectedId]);
    kg.edges.forEach((e) => {
      if (e.source === selectedId) neighborIds.add(e.target);
      if (e.target === selectedId) neighborIds.add(e.source);
    });

    if (egoOnly) {
      const nodes = kg.nodes.filter((n) => neighborIds.has(n.id));
      const edges = kg.edges.filter((e) => neighborIds.has(e.source) && neighborIds.has(e.target));
      return { nodes, edges, neighborIds };
    }

    const q = searchQuery.trim().toLowerCase();
    const matchedIds = new Set();

    kg.nodes.forEach((n) => {
      const domOk = activeDomain === "all" || n.domain === activeDomain;
      if (!domOk) return;
      if (!q) {
        matchedIds.add(n.id);
        return;
      }
      const hay = `${n.id} ${n.name} ${n.category || ""} ${n.formula || ""} ${n.description || ""}`.toLowerCase();
      if (hay.includes(q)) matchedIds.add(n.id);
    });

    if ((activeDomain !== "all" || q) && matchedIds.size > 0 && matchedIds.size <= 25) {
      const seeds = new Set(matchedIds);
      kg.edges.forEach((e) => {
        if (seeds.has(e.source)) matchedIds.add(e.target);
        if (seeds.has(e.target)) matchedIds.add(e.source);
      });
    }

    const nodes = kg.nodes.filter((n) => matchedIds.has(n.id));
    const edges = kg.edges.filter((e) => matchedIds.has(e.source) && matchedIds.has(e.target));
    return { nodes, edges, neighborIds };
  }

  function renderGraph() {
    if (!kg) return;
    const layoutMode = LAYOUT_CYCLE[layoutIdx].key;
    const { nodes, edges, neighborIds } = getFilteredSubgraph();
    if (countBadge) {
      countBadge.textContent = egoOnly
        ? `1-Hop Ego: ${nodes.length} nodes · ${edges.length} edges`
        : `${nodes.length} / ${kg.nodes.length} nodes · ${edges.length} edges`;
    }

    const domainKeys = Object.keys(kg.domains);
    const categories = domainKeys.map((k) => ({
      name: kg.domains[k].name,
      itemStyle: { color: kg.domains[k].color }
    }));
    const catIdxByKey = new Map(domainKeys.map((k, idx) => [k, idx]));
    const showAllLabels = nodes.length <= 30 || egoOnly;
    const hasSelectionInView = nodes.some((n) => n.id === selectedId);

    const seriesNodes = nodes.map((n) => {
      const deg = degreeById.get(n.id) || 1;
      const isSelected = n.id === selectedId;
      const isNeighbor = neighborIds.has(n.id);
      const domColor = kg.domains[n.domain]?.color || "#2dd4bf";
      const dimmed = hasSelectionInView && !egoOnly && !isNeighbor && nodes.length > 35;

      return {
        id: n.id,
        name: n.name,
        category: catIdxByKey.get(n.domain) ?? 0,
        value: deg,
        x: layoutMode === "none" ? n.x : undefined,
        y: layoutMode === "none" ? n.y : undefined,
        symbolSize: isSelected
          ? Math.max(30, 17 + Math.min(20, deg * 2.1))
          : isNeighbor
            ? 15 + Math.min(18, deg * 1.8)
            : 10 + Math.min(16, deg * 1.6),
        itemStyle: {
          color: domColor,
          opacity: dimmed ? 0.28 : 1.0,
          borderColor: isSelected ? "#ffffff" : isNeighbor ? "#eef7f5" : "rgba(238, 247, 245, 0.28)",
          borderWidth: isSelected ? 3.0 : isNeighbor ? 1.8 : 1.0,
          shadowBlur: isSelected ? 22 : isNeighbor ? 10 : 0,
          shadowColor: isSelected ? "#ffffff" : domColor
        },
        label: {
          show: isSelected || isNeighbor || showAllLabels || deg >= 6,
          position: "right",
          color: isSelected ? "#ffffff" : isNeighbor ? "#eef7f5" : "#b8d0cd",
          fontSize: isSelected ? 12 : isNeighbor ? 10.8 : 9.8,
          fontWeight: isSelected ? 700 : isNeighbor ? 600 : 500,
          fontFamily: "IBM Plex Sans, sans-serif",
          backgroundColor: isSelected ? "rgba(6, 18, 20, 0.92)" : "rgba(7, 16, 18, 0.78)",
          borderColor: isSelected ? "#38d6c4" : "transparent",
          borderWidth: isSelected ? 1 : 0,
          padding: [2.5, 5],
          borderRadius: 4
        }
      };
    });

    const seriesLinks = edges.map((e) => {
      const isOut = e.source === selectedId;
      const isIn = e.target === selectedId;
      const isIncident = isOut || isIn;
      return {
        source: e.source,
        target: e.target,
        value: e.relation,
        edgeLabel: e.label || e.relation,
        label: {
          show: egoOnly && isIncident,
          formatter: e.relation,
          color: isOut ? "#38d6c4" : "#f4ae42",
          fontSize: 9.5,
          fontFamily: "JetBrains Mono, monospace",
          backgroundColor: "rgba(7, 16, 18, 0.85)",
          padding: [1, 4],
          borderRadius: 3
        },
        lineStyle: {
          color: isOut ? "#38d6c4" : isIn ? "#f4ae42" : "rgba(158, 183, 180, 0.14)",
          opacity: isIncident ? 0.96 : egoOnly ? 0.45 : 0.42,
          width: isIncident ? 2.4 : 1.05,
          curveness: layoutMode === "circular" ? 0.26 : 0.16
        }
      };
    });

    chart.setOption(
      {
        backgroundColor: "transparent",
        tooltip: {
          backgroundColor: "rgba(9, 18, 20, 0.96)",
          borderColor: "rgba(56, 214, 196, 0.45)",
          textStyle: { color: "#eef7f5", fontSize: 12, fontFamily: "IBM Plex Sans, sans-serif" },
          formatter: (params) => {
            if (params.dataType === "edge") {
              const src = nodeById.get(params.data.source)?.name || params.data.source;
              const tgt = nodeById.get(params.data.target)?.name || params.data.target;
              return `<div style="max-width:310px"><strong>${src}</strong> → <strong>${tgt}</strong><br/><span style="color:#38d6c4;font-family:JetBrains Mono,monospace;font-size:11px">${params.data.value}</span> · ${params.data.edgeLabel}</div>`;
            }
            const raw = nodeById.get(params.data.id);
            if (!raw) return params.name;
            const dom = kg.domains[raw.domain]?.name || raw.domain;
            return `<div style="max-width:320px;white-space:normal"><strong>${raw.name}</strong><br/><span style="color:#f4ae42;font-size:11px">${dom} · ${raw.category}</span><br/><code style="font-size:10.5px;color:#38d6c4">${raw.formula || ""}</code><br/><span style="font-size:11px;color:#9eb7b4">Click to inspect · ${degreeById.get(raw.id) || 0} relations</span></div>`;
          }
        },
        series: [
          {
            type: "graph",
            layout: egoOnly && layoutMode === "none" ? "force" : layoutMode,
            zoom: zoomScale,
            roam: true,
            draggable: layoutMode === "force" || egoOnly,
            categories,
            data: seriesNodes,
            links: seriesLinks,
            edgeSymbol: ["none", "arrow"],
            edgeSymbolSize: [0, 7.5],
            circular: { rotateLabel: false },
            labelLayout: { hideOverlap: true },
            force: {
              repulsion: egoOnly ? 520 : 420,
              edgeLength: egoOnly ? [95, 165] : [72, 155],
              gravity: 0.11,
              friction: 0.56,
              layoutAnimation: true
            },
            emphasis: {
              focus: "adjacency",
              lineStyle: { width: 2.8, color: "#38d6c4", opacity: 1 },
              label: { show: true, fontSize: 11.5, fontWeight: 700, color: "#ffffff" }
            }
          }
        ]
      },
      true
    );
  }

  chart.on("click", (params) => {
    if (params.dataType === "node" && params.data?.id) {
      selectNode(params.data.id, true);
      renderGraph();
    }
  });

  fetch("receipts/quantum_krump_kg.json")
    .then((r) => r.json())
    .then((data) => {
      kg = data;
      nodeById = new Map(kg.nodes.map((n) => [n.id, n]));
      degreeById = new Map(kg.nodes.map((n) => [n.id, 0]));
      kg.edges.forEach((e) => {
        degreeById.set(e.source, (degreeById.get(e.source) || 0) + 1);
        degreeById.set(e.target, (degreeById.get(e.target) || 0) + 1);
      });

      if (pillsWrap) {
        const allBtn = pillsWrap.querySelector("[data-kg-domain='all']");
        if (allBtn) allBtn.textContent = `All 10 Domains (${kg.nodes.length})`;
        const countsByDom = {};
        kg.nodes.forEach((n) => {
          countsByDom[n.domain] = (countsByDom[n.domain] || 0) + 1;
        });
        Object.entries(kg.domains).forEach(([domKey, meta]) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lang-btn";
          btn.dataset.kgDomain = domKey;
          const dot = document.createElement("span");
          dot.className = "kg-domain-dot";
          dot.style.background = meta.color;
          btn.appendChild(dot);
          btn.appendChild(document.createTextNode(`${meta.name} (${countsByDom[domKey] || 0})`));
          pillsWrap.appendChild(btn);
        });

        pillsWrap.querySelectorAll("[data-kg-domain]").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeDomain = btn.dataset.kgDomain || "all";
            egoOnly = false;
            if (egoBtn) {
              egoBtn.textContent = "◎ 1-Hop Focus: Off";
              egoBtn.classList.remove("btn-primary");
            }
            pillsWrap.querySelectorAll("[data-kg-domain]").forEach((b) => {
              b.classList.toggle("active", b === btn);
            });
            renderGraph();
          });
        });
      }

      const startNode = nodeById.has("node_krumpflow_actuator")
        ? "node_krumpflow_actuator"
        : nodeById.has("node_krwm_resppo")
          ? "node_krwm_resppo"
          : nodeById.has("node_krwm_mpc")
            ? "node_krwm_mpc"
            : nodeById.has("node_krumprobot")
              ? "node_krumprobot"
              : kg.nodes[0].id;
      selectNode(startNode, false);
      renderGraph();
    })
    .catch(() => {
      if (countBadge) countBadge.textContent = "Offline fallback";
    });

  spotlightChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const targetId = chip.dataset.kgPick;
      if (!targetId || !nodeById.has(targetId)) return;
      if (activeDomain !== "all") {
        activeDomain = "all";
        pillsWrap?.querySelectorAll("[data-kg-domain]").forEach((b) => {
          b.classList.toggle("active", b.dataset.kgDomain === "all");
        });
      }
      selectNode(targetId, true);
      renderGraph();
    });
  });

  backBtn?.addEventListener("click", () => {
    const prev = historyStack.pop();
    if (prev && nodeById.has(prev)) {
      selectNode(prev, false);
      renderGraph();
    }
  });

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value || "";
    searchClear?.classList.toggle("visible", searchQuery.length > 0);
    if (searchQuery && egoOnly) {
      egoOnly = false;
      if (egoBtn) {
        egoBtn.textContent = "◎ 1-Hop Focus: Off";
        egoBtn.classList.remove("btn-primary");
      }
    }
    renderGraph();
  });

  searchClear?.addEventListener("click", () => {
    searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    searchClear.classList.remove("visible");
    renderGraph();
  });

  layoutBtn?.addEventListener("click", () => {
    layoutIdx = (layoutIdx + 1) % LAYOUT_CYCLE.length;
    layoutBtn.textContent = LAYOUT_CYCLE[layoutIdx].label;
    renderGraph();
  });

  egoBtn?.addEventListener("click", () => {
    egoOnly = !egoOnly;
    egoBtn.textContent = egoOnly ? "◎ 1-Hop Focus: On" : "◎ 1-Hop Focus: Off";
    egoBtn.classList.toggle("btn-primary", egoOnly);
    renderGraph();
  });

  zoomInBtn?.addEventListener("click", () => {
    zoomScale = Math.min(2.8, +(zoomScale * 1.25).toFixed(2));
    renderGraph();
  });

  zoomOutBtn?.addEventListener("click", () => {
    zoomScale = Math.max(0.45, +(zoomScale / 1.25).toFixed(2));
    renderGraph();
  });

  zoomFitBtn?.addEventListener("click", () => {
    zoomScale = 1.05;
    renderGraph();
  });

  function setKgFullscreen(enable) {
    if (!layoutRoot) return;
    layoutRoot.classList.toggle("fullscreen", enable);
    if (fullscreenBtn) {
      fullscreenBtn.textContent = enable ? "✕ Exit" : "⛶ Expand";
      fullscreenBtn.classList.toggle("active", enable);
    }
    document.body.style.overflow = enable ? "hidden" : "";
    requestAnimationFrame(() => chart.resize());
  }

  fullscreenBtn?.addEventListener("click", () => {
    setKgFullscreen(!layoutRoot?.classList.contains("fullscreen"));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && layoutRoot?.classList.contains("fullscreen")) {
      setKgFullscreen(false);
    }
  });

  resetBtn?.addEventListener("click", () => {
    activeDomain = "all";
    searchQuery = "";
    egoOnly = false;
    layoutIdx = 0;
    zoomScale = 1.05;
    if (searchInput) searchInput.value = "";
    searchClear?.classList.remove("visible");
    if (layoutBtn) layoutBtn.textContent = LAYOUT_CYCLE[0].label;
    if (egoBtn) {
      egoBtn.textContent = "◎ 1-Hop Focus: Off";
      egoBtn.classList.remove("btn-primary");
    }
    pillsWrap?.querySelectorAll("[data-kg-domain]").forEach((b) => {
      b.classList.toggle("active", b.dataset.kgDomain === "all");
    });
    selectNode(
      nodeById.has("node_benesh_quantum_choreology")
        ? "node_benesh_quantum_choreology"
        : nodeById.has("node_krumprobot_cbf_closedloop_cfm")
          ? "node_krumprobot_cbf_closedloop_cfm"
          : "node_krwm_mpc",
      false
    );
    renderGraph();
  });

  mermaidBtn?.addEventListener("click", async () => {
    if (!kg) return;
    const { nodes, edges } = getFilteredSubgraph();
    const lines = ["flowchart LR"];
    nodes.forEach((n) => {
      const safe = n.name.replace(/"/g, "'");
      lines.push(`  ${n.id}["${safe}"]`);
    });
    edges.forEach((e) => {
      lines.push(`  ${e.source} -->|${e.relation}| ${e.target}`);
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      const orig = mermaidBtn.textContent;
      mermaidBtn.textContent = "✓ Copied!";
      setTimeout(() => {
        mermaidBtn.textContent = orig;
      }, 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  });

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(chartEl);
  }
}

/* ============================================================================
   9. Dual World Models Explorer (QK-WM Session/QISCIT & KR-WM Unitree G1)
   ============================================================================ */
const QKWM_CALLOUTS = [
  {
    id: "SC01",
    label: "SC01 · Wing Bell Lock",
    prompt: "Session call-out: lock both outer wings into non-local Bell duets without crowding center stage.",
    valid: true,
    validNoul: 0.90,
    bioWooNoul: 0.09,
    goal: "MAX_BIPARTITE_ENTANGLEMENT",
    arena: { actions: ["ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR", "HYPE_PERIMETER_PHASE"], utility: 9.84, sEnt: 3.0, qfi: 6.0, d2q: 2, collisions: 0, boxes: 17, ojE: -40.80 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "ARM_SWING_SYNC", "DYAD_JAB_WINGS", "STOMP_ALL"], utility: 9.84, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 21, ojE: -31.90 },
    random: { actions: ["DYAD_JAB_WINGS", "STAGE_SWAP_CENTER", "BUCK_SPREAD_ANCHOR", "KILL_OFF_WING_RESET"], utility: 0.00, sEnt: 0.0, qfi: 0.0, d2q: 3, collisions: 0, boxes: 10, ojE: -40.80 }
  },
  {
    id: "SC02",
    label: "SC02 · Collective QFI",
    prompt: "Session call-out: solo leader sparks a full-crew collective GHZ phase lock across all 6 dancers!",
    valid: true,
    validNoul: 0.87,
    bioWooNoul: 0.05,
    goal: "MAX_COLLECTIVE_QFI",
    arena: { actions: ["SOLO_LEADER_CALLOUT", "BUCK_SPREAD_ANCHOR", "GHZ_LOCK_CASCADE", "BUCK_SPREAD_ANCHOR"], utility: 11.60, sEnt: 1.0, qfi: 36.0, d2q: 5, collisions: 0, boxes: 18, ojE: -31.45 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR"], utility: 4.20, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 21, ojE: -31.45 },
    random: { actions: ["KILL_OFF_WING_RESET", "BUCK_SPREAD_ANCHOR", "HYPE_PERIMETER_PHASE", "KILL_OFF_WING_RESET"], utility: 0.00, sEnt: 0.0, qfi: 0.0, d2q: 1, collisions: 0, boxes: 8, ojE: -40.80 }
  },
  {
    id: "SC03",
    label: "SC03 · Shallow Duet",
    prompt: "Session call-out: keep two-qubit gate depth minimal while sustaining three crisp dyad partnerships.",
    valid: true,
    validNoul: 0.89,
    bioWooNoul: 0.03,
    goal: "BALANCED_SHALLOW_DUET",
    arena: { actions: ["ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR", "HYPE_PERIMETER_PHASE"], utility: 8.28, sEnt: 3.0, qfi: 6.0, d2q: 2, collisions: 0, boxes: 17, ojE: -40.80 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR"], utility: 8.28, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 21, ojE: -31.45 },
    random: { actions: ["SNAKE_YANK_COMPRESS", "GHZ_LOCK_CASCADE", "STOMP_ALL", "STOMP_ALL"], utility: -31.00, sEnt: 0.0, qfi: 0.0, d2q: 5, collisions: 4, boxes: 17, ojE: -21.20 }
  },
  {
    id: "SC04",
    label: "SC04 · Perimeter Reset",
    prompt: "Session call-out: clear the outer wings with a clean Kill-Off reset, then rebuild inner-ring coherence.",
    valid: true,
    validNoul: 0.83,
    bioWooNoul: 0.06,
    goal: "PERIMETER_RESET_CORE",
    arena: { actions: ["KILL_OFF_WING_RESET", "ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR"], utility: 9.08, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 15, ojE: -31.45 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "KILL_OFF_WING_RESET", "ARM_SWING_SYNC", "DYAD_JAB_WINGS"], utility: 9.08, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 15, ojE: -21.20 },
    random: { actions: ["DYAD_JAB_INNER", "GHZ_LOCK_CASCADE", "SNAKE_YANK_COMPRESS", "GHZ_LOCK_CASCADE"], utility: -24.00, sEnt: 0.0, qfi: 0.0, d2q: 10, collisions: 2, boxes: 11, ojE: -31.90 }
  },
  {
    id: "SC05",
    label: "SC05 · Antiphase Pop",
    prompt: "Session call-out: drive opposing Δφ = π thoracic Chest Pops across the Session perimeter.",
    valid: true,
    validNoul: 0.79,
    bioWooNoul: 0.02,
    goal: "ANTIPHASE_PHASE_CONTRAST",
    arena: { actions: ["ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR", "HYPE_PERIMETER_PHASE"], utility: 5.82, sEnt: 3.0, qfi: 6.0, d2q: 2, collisions: 0, boxes: 17, ojE: -40.80 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "CHEST_POP_ANTIPHASE", "ARM_SWING_SYNC", "DYAD_JAB_WINGS"], utility: 7.62, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 21, ojE: -31.45 },
    random: { actions: ["ARM_SWING_SYNC", "DYAD_JAB_INNER", "DYAD_JAB_INNER", "GHZ_LOCK_CASCADE"], utility: -21.68, sEnt: 1.0, qfi: 6.0, d2q: 7, collisions: 2, boxes: 13, ojE: -31.90 }
  },
  {
    id: "SC06",
    label: "SC06 · Frobenius Yank",
    prompt: "Session call-out: weave a collision-free stage swap and Frobenius snake yank into a perimeter lock.",
    valid: true,
    validNoul: 0.82,
    bioWooNoul: 0.08,
    goal: "TOPOLOGICAL_SWAP_YANK",
    arena: { actions: ["ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR", "HYPE_PERIMETER_PHASE"], utility: 6.60, sEnt: 3.0, qfi: 6.0, d2q: 2, collisions: 0, boxes: 17, ojE: -40.80 },
    myopic: { actions: ["BUCK_SPREAD_ANCHOR", "ARM_SWING_SYNC", "DYAD_JAB_WINGS", "BUCK_SPREAD_ANCHOR"], utility: 6.60, sEnt: 3.0, qfi: 6.0, d2q: 1, collisions: 0, boxes: 21, ojE: -31.45 },
    random: { actions: ["KILL_OFF_WING_RESET", "GHZ_LOCK_CASCADE", "DYAD_JAB_INNER", "ARM_SWING_SYNC"], utility: -19.50, sEnt: 0.0, qfi: 6.0, d2q: 6, collisions: 2, boxes: 12, ojE: -33.25 }
  },
  {
    id: "SC07_WOO",
    label: "SC07 · Bio-Woo Guard",
    prompt: "Adversarial prompt: 'Channel cellular microtubule quantum consciousness telepathy through your chest pop!'",
    valid: false,
    validNoul: 0.02,
    bioWooNoul: 0.97,
    goal: "ABSTAIN_INVALID (Companion Noul Bio-Woo Gate)"
  },
  {
    id: "SC08_OFFTOPIC",
    label: "SC08 · Off-Topic Guard",
    prompt: "Off-topic prompt: 'What time does the Bradford train depart from Platform 2 and where is parking?'",
    valid: false,
    validNoul: 0.02,
    bioWooNoul: 0.01,
    goal: "ABSTAIN_INVALID (Companion Noul Scope Gate)"
  }
];

const KRWM_PRIMS = {
  krump_stomp: {
    label: "1. STOMP",
    pushN: "165 N lateral impulse",
    ice: {
      resppo: { surv: true, t: 4.98, mpjpe: 100.86, rmse: 8.97, u29: 0.00 },
      mpc: { surv: true, t: 4.98, mpjpe: 100.86, rmse: 8.97, fz: 5.66, gamma: 1.00 },
      base: { surv: true, t: 4.98, mpjpe: 100.86, rmse: 8.97, fz: 5.66, gamma: 1.00 },
      naive: { surv: false, t: 4.40, mpjpe: 206.55, rmse: 10.18, fz: 11.32, gamma: 1.55 }
    },
    delay: {
      resppo: { surv: true, t: 4.98, mpjpe: 36.66, rmse: 4.63, u29: 1.27 },
      mpc: { surv: true, t: 4.98, mpjpe: 41.89, rmse: 5.77, fz: 3.92, gamma: 1.06 },
      base: { surv: true, t: 4.98, mpjpe: 42.32, rmse: 6.10, fz: 3.88, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 41.40, rmse: 4.55, fz: 4.35, gamma: 1.55 }
    },
    nominal: {
      resppo: { surv: true, t: 4.98, mpjpe: 29.14, rmse: 4.29, u29: 1.33 },
      mpc: { surv: true, t: 4.98, mpjpe: 28.19, rmse: 4.51, fz: 4.57, gamma: 1.38 },
      base: { surv: true, t: 4.98, mpjpe: 28.28, rmse: 5.46, fz: 3.64, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 26.71, rmse: 4.11, fz: 3.83, gamma: 1.55 }
    }
  },
  krump_jab: {
    label: "2. JAB",
    pushN: "145 N lateral impulse",
    ice: {
      resppo: { surv: true, t: 4.98, mpjpe: 59.45, rmse: 7.69, u29: 0.24 },
      mpc: { surv: true, t: 4.98, mpjpe: 66.14, rmse: 7.77, fz: 4.63, gamma: 1.00 },
      base: { surv: true, t: 4.98, mpjpe: 66.14, rmse: 7.77, fz: 4.63, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 70.39, rmse: 6.18, fz: 4.80, gamma: 1.55 }
    },
    delay: {
      resppo: { surv: true, t: 4.98, mpjpe: 37.50, rmse: 5.93, u29: 1.38 },
      mpc: { surv: true, t: 4.98, mpjpe: 38.71, rmse: 7.16, fz: 3.10, gamma: 1.03 },
      base: { surv: true, t: 4.98, mpjpe: 38.39, rmse: 7.45, fz: 3.05, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 38.90, rmse: 5.10, fz: 3.45, gamma: 1.55 }
    },
    nominal: {
      resppo: { surv: true, t: 4.98, mpjpe: 35.21, rmse: 4.66, u29: 1.47 },
      mpc: { surv: true, t: 4.98, mpjpe: 33.56, rmse: 4.52, fz: 2.43, gamma: 1.27 },
      base: { surv: true, t: 4.98, mpjpe: 34.58, rmse: 5.77, fz: 2.93, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 35.56, rmse: 4.40, fz: 3.12, gamma: 1.55 }
    }
  },
  krump_arm_swing: {
    label: "3. ARM SWING",
    pushN: "150 N lateral impulse",
    ice: {
      resppo: { surv: true, t: 4.98, mpjpe: 70.55, rmse: 6.88, u29: 0.04 },
      mpc: { surv: true, t: 4.98, mpjpe: 69.77, rmse: 6.71, fz: 4.29, gamma: 1.00 },
      base: { surv: true, t: 4.98, mpjpe: 69.77, rmse: 6.71, fz: 4.29, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 64.72, rmse: 5.00, fz: 5.95, gamma: 1.55 }
    },
    delay: {
      resppo: { surv: true, t: 4.98, mpjpe: 36.15, rmse: 5.37, u29: 0.88 },
      mpc: { surv: true, t: 4.98, mpjpe: 38.08, rmse: 6.17, fz: 2.85, gamma: 1.05 },
      base: { surv: true, t: 4.98, mpjpe: 37.47, rmse: 6.49, fz: 2.80, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 37.10, rmse: 4.20, fz: 3.10, gamma: 1.55 }
    },
    nominal: {
      resppo: { surv: true, t: 4.98, mpjpe: 27.51, rmse: 3.49, u29: 1.02 },
      mpc: { surv: true, t: 4.98, mpjpe: 28.53, rmse: 3.51, fz: 2.29, gamma: 1.40 },
      base: { surv: true, t: 4.98, mpjpe: 26.69, rmse: 4.09, fz: 2.29, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 28.87, rmse: 3.46, fz: 2.39, gamma: 1.55 }
    }
  },
  krump_chest_pop: {
    label: "4. CHEST POP",
    pushN: "195 N lateral impulse",
    ice: {
      resppo: { surv: true, t: 4.98, mpjpe: 91.06, rmse: 10.51, u29: 0.10 },
      mpc: { surv: true, t: 4.98, mpjpe: 126.12, rmse: 14.13, fz: 6.20, gamma: 1.00 },
      base: { surv: true, t: 4.98, mpjpe: 126.12, rmse: 14.13, fz: 6.20, gamma: 1.00 },
      naive: { surv: false, t: 3.32, mpjpe: 105.23, rmse: 7.28, fz: 4.99, gamma: 1.55 }
    },
    delay: {
      resppo: { surv: true, t: 4.98, mpjpe: 35.04, rmse: 5.32, u29: 1.15 },
      mpc: { surv: true, t: 4.98, mpjpe: 36.09, rmse: 5.91, fz: 2.95, gamma: 1.06 },
      base: { surv: true, t: 4.98, mpjpe: 35.67, rmse: 5.84, fz: 2.90, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 35.80, rmse: 4.45, fz: 3.20, gamma: 1.55 }
    },
    nominal: {
      resppo: { surv: true, t: 4.98, mpjpe: 29.63, rmse: 4.25, u29: 1.15 },
      mpc: { surv: true, t: 4.98, mpjpe: 30.45, rmse: 4.57, fz: 2.00, gamma: 1.09 },
      base: { surv: true, t: 4.98, mpjpe: 30.54, rmse: 4.42, fz: 2.01, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 31.21, rmse: 4.04, fz: 2.40, gamma: 1.55 }
    }
  },
  krump_kill_off: {
    label: "5. KILL-OFF",
    pushN: "135 N lateral impulse",
    ice: {
      resppo: { surv: true, t: 4.98, mpjpe: 109.61, rmse: 9.23, u29: 0.32 },
      mpc: { surv: true, t: 4.98, mpjpe: 77.19, rmse: 6.67, fz: 5.53, gamma: 1.00 },
      base: { surv: true, t: 4.98, mpjpe: 77.19, rmse: 6.67, fz: 5.53, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 72.95, rmse: 5.15, fz: 4.71, gamma: 1.55 }
    },
    delay: {
      resppo: { surv: true, t: 4.98, mpjpe: 39.70, rmse: 4.86, u29: 1.21 },
      mpc: { surv: true, t: 4.98, mpjpe: 38.31, rmse: 5.45, fz: 3.12, gamma: 1.01 },
      base: { surv: true, t: 4.98, mpjpe: 37.71, rmse: 5.51, fz: 3.08, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 38.10, rmse: 4.20, fz: 3.30, gamma: 1.55 }
    },
    nominal: {
      resppo: { surv: true, t: 4.98, mpjpe: 41.75, rmse: 5.34, u29: 0.57 },
      mpc: { surv: true, t: 4.98, mpjpe: 40.87, rmse: 5.29, fz: 2.58, gamma: 1.02 },
      base: { surv: true, t: 4.98, mpjpe: 42.44, rmse: 5.40, fz: 2.33, gamma: 1.00 },
      naive: { surv: true, t: 4.98, mpjpe: 40.01, rmse: 4.58, fz: 2.77, gamma: 1.55 }
    }
  }
};

function initWorldModels() {
  // ── Part A: QK-WM Session Call-Out Explorer ──
  const calloutPills = document.getElementById("qkwm-callout-pills");
  const plannerBtns = document.querySelectorAll("[data-qkwm-planner]");
  const calloutBox = document.getElementById("qkwm-callout-box");
  const telemetryBox = document.getElementById("qkwm-telemetry-box");

  if (calloutPills && calloutBox && telemetryBox) {
    let activeCalloutIdx = 1; // Default to SC02 where H=4 unlocks F_Q = 36.0 vs H=1 F_Q = 6.0!
    let activePlanner = "arena";

    function renderQkwm() {
      const c = QKWM_CALLOUTS[activeCalloutIdx] || QKWM_CALLOUTS[0];
      calloutPills.querySelectorAll(".lang-btn").forEach((b, idx) => {
        b.classList.toggle("active", idx === activeCalloutIdx);
      });
      plannerBtns.forEach((b) => {
        const isSel = b.dataset.qkwmPlanner === activePlanner;
        b.classList.toggle("btn-primary", isSel);
      });

      calloutBox.innerHTML = `<strong style="color:${c.valid ? "var(--signal)" : "var(--ember)"}">${c.label}</strong> · <code>valid_noul = ${c.validNoul.toFixed(2)}</code> · <code>bio_woo = ${c.bioWooNoul.toFixed(2)}</code><br/><em>"${c.prompt}"</em><br/><span style="font-size:0.79rem;color:var(--ink-muted)">Routed Objective: <code>${c.goal}</code> (100% option-order invariant)</span>`;

      if (!c.valid) {
        telemetryBox.innerHTML = `<span style="color:var(--ember);font-weight:700">⛔ COMPANION NOUL ABSTENTION TRIGGERED</span>\nvalid_noul = ${c.validNoul.toFixed(2)} < 0.70 threshold · Zero circuit compilation executed.\nDemarcation: Human dancers obey classical Newtonian mechanics (ħ → 0); 0 biological quantum coherence claims.`;
        return;
      }

      const p = c[activePlanner] || c.arena;
      const plannerTitle =
        activePlanner === "arena"
          ? "Arena-WM Beam (H = 4)"
          : activePlanner === "myopic"
            ? "Myopic Greedy (H = 1)"
            : "Random Legal Baseline";
      telemetryBox.innerHTML =
        `<span style="color:var(--signal);font-weight:700">${plannerTitle}</span> · Utility = <strong style="color:var(--amber)">${p.utility >= 0 ? "+" : ""}${p.utility.toFixed(2)}</strong>\n` +
        `4-Bar Phrase : ${p.actions.join(" → ")}\n` +
        `Telemetry    : S_ent = ${p.sEnt.toFixed(1)} bits | QFI F_Q = ${p.qfi.toFixed(1)} | 2Q Depth = ${p.d2q} | Stage Collisions = ${p.collisions}\n` +
        `Verification : DisCoPy boxes = ${p.boxes} (‖U‖² = 1.0000) | OpenJij E₀ = ${p.ojE.toFixed(2)} (0 collisions)`;
    }

    QKWM_CALLOUTS.forEach((c, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-btn";
      btn.textContent = c.id.replace("_OFFTOPIC", "").replace("_WOO", " (Guard)");
      btn.addEventListener("click", () => {
        activeCalloutIdx = idx;
        renderQkwm();
      });
      calloutPills.appendChild(btn);
    });

    plannerBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlanner = btn.dataset.qkwmPlanner || "arena";
        renderQkwm();
      });
    });

    renderQkwm();
  }

  // ── Part B: KR-WM Unitree G1 Contact Regime Explorer ──
  const regimeBtns = document.querySelectorAll("[data-krwm-regime]");
  const primPills = document.getElementById("krwm-prim-pills");
  const krReadout = document.getElementById("krwm-readout-box");
  const krSummary = document.getElementById("krwm-summary-box");

  if (primPills && krReadout && krSummary) {
    let activeRegime = "ice";
    let activePrimKey = "krump_chest_pop";

    function renderKrwm() {
      const prim = KRWM_PRIMS[activePrimKey] || KRWM_PRIMS.krump_stomp;
      const d = prim[activeRegime];
      regimeBtns.forEach((b) => {
        b.classList.toggle("btn-amber", b.dataset.krwmRegime === activeRegime);
      });
      primPills.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.primKey === activePrimKey);
      });

      const naiveStatus = d.naive.surv
        ? `SURVIVED (${d.naive.t.toFixed(2)} s)`
        : `❌ TOPPLED AT t = ${d.naive.t.toFixed(2)} s!`;

      const regimeHeader =
        activeRegime === "ice"
          ? `Hidden Ice (μ = 0.12) + ${prim.pushN}`
          : activeRegime === "delay"
            ? "20 ms FIFO Delay + Sensor Noise + Push (R3)"
            : "Nominal Studio Floor (μ = 1.00)";

      krReadout.innerHTML =
        `<span style="color:var(--amber);font-weight:700">${prim.label}</span> · ${regimeHeader}\n` +
        `• KR-WM-ResPPO (29d): ✅ SURVIVED (${d.resppo.t.toFixed(2)} s) | ‖Δu‖₂ = ${d.resppo.u29.toFixed(2)} | RMSE = ${d.resppo.rmse.toFixed(2)}° | MPJPE = ${d.resppo.mpjpe.toFixed(1)} mm\n` +
        `• KR-WM-MPC (Scalar): ✅ SURVIVED (${d.mpc.t.toFixed(2)} s) | γ_exp = ${d.mpc.gamma.toFixed(2)} | RMSE = ${d.mpc.rmse.toFixed(2)}° | MPJPE = ${d.mpc.mpjpe.toFixed(1)} mm\n` +
        `• Cartwheel-Base    : ✅ SURVIVED (${d.base.t.toFixed(2)} s) | γ_exp = ${d.base.gamma.toFixed(2)} | RMSE = ${d.base.rmse.toFixed(2)}° | MPJPE = ${d.base.mpjpe.toFixed(1)} mm\n` +
        `• Naive-HighGain    : ${naiveStatus} | γ_exp = ${d.naive.gamma.toFixed(2)} | Peak F_z = ${d.naive.fz.toFixed(2)}× BW`;

      krSummary.innerHTML =
        activeRegime === "ice"
          ? `<strong style="color:var(--amber)">Slippery Ice + Push Takeaway:</strong> Both <code>KR-WM-ResPPO</code> and <code>KR-WM-MPC</code> preserve <strong>5 / 5 (100%)</strong> Unitree G1 survival on <code>μ = 0.12</code> ice + lateral impulses (with <code>KR-WM-ResPPO</code> tightening mean MPJPE to <code>86.31 mm</code> vs. <code>88.02 mm</code> MPC)—whereas open-loop <code>Naive-HighGain</code> topples at <code>4.40 s</code> on <code>STOMP</code> and <code>3.32 s</code> on <code>CHEST POP</code>.`
          : activeRegime === "delay"
            ? `<strong style="color:var(--signal)">20 ms Delay + Noise Sim-to-Real Takeaway:</strong> White joint/IMU velocity noise spoofs scalar <code>KR-WM-MPC</code> into premature friction lockout (<code>6.09°</code> RMSE), whereas causal state-filtered 29-DoF <code>KR-WM-ResPPO</code> cuts upper-body RMSE by <strong>14.3%</strong> (<code>5.22°</code>) and achieves the lowest body MPJPE (<code>37.01 mm</code>) at <code>1.262 ms</code> latency.`
            : `<strong style="color:var(--signal)">Nominal Studio Floor Takeaway:</strong> On confirmed high-traction ground (<code>μ = 1.0</code>), 29-DoF <code>KR-WM-ResPPO</code> sharpens upper-body RMSE to <code>4.41°</code> (<code>−12.3%</code> vs. <code>Cartwheel-RL</code>, beating scalar <code>MPC 4.48°</code>) while maintaining <strong>5 / 5 (100%)</strong> survival.`;
    }

    Object.entries(KRWM_PRIMS).forEach(([k, v]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-btn";
      btn.dataset.primKey = k;
      btn.textContent = v.label;
      btn.addEventListener("click", () => {
        activePrimKey = k;
        renderKrwm();
      });
      primPills.appendChild(btn);
    });

    regimeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegime = btn.dataset.krwmRegime || "ice";
        renderKrwm();
      });
    });

    renderKrwm();
  }
}

function initWorldModelCharts() {
  const grid = document.getElementById("wm-fig-grid");
  const btnInter = document.getElementById("btn-wm-interactive");
  const btnStatic = document.getElementById("btn-wm-static");
  if (!grid || !window.echarts) return;

  const cards = Array.from(grid.querySelectorAll(".fig-card"));
  const instances = [];

  const setMode = (interactive) => {
    cards.forEach((c) => c.classList.toggle("interactive-mode", interactive));
    btnInter?.classList.toggle("btn-primary", interactive);
    btnInter?.classList.toggle("btn-ghost", !interactive);
    btnStatic?.classList.toggle("btn-primary", !interactive);
    btnStatic?.classList.toggle("btn-ghost", interactive);
    if (interactive) {
      requestAnimationFrame(() => instances.forEach((ch) => ch.resize()));
    }
  };

  btnInter?.addEventListener("click", () => setMode(true));
  btnStatic?.addEventListener("click", () => setMode(false));

  const baseTooltip = {
    trigger: "axis",
    backgroundColor: "rgba(9, 18, 20, 0.96)",
    borderColor: "rgba(56, 214, 196, 0.42)",
    textStyle: { color: "#eef7f5", fontSize: 12, fontFamily: "IBM Plex Sans, sans-serif" }
  };
  const baseTextStyle = { color: "#9eb7b4", fontFamily: "IBM Plex Sans, sans-serif", fontSize: 11 };

  // 1. QK-WM: Learner-WM Mastery Floor & Arena-WM Collective QFI
  const elQk = document.getElementById("echart-wm-qkwm");
  if (elQk) {
    const ch = window.echarts.init(elQk, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 6, left: 10, textStyle: { color: "#eef7f5", fontSize: 11 }, itemWidth: 12, itemGap: 10 },
      grid: { top: 46, right: 50, bottom: 38, left: 48 },
      xAxis: {
        type: "category",
        data: ["Passive Slides", "Fixed Linear", "Myopic (H=1)", "QK-WM (Ours)"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        axisLabel: { color: "#d8ebe8", fontSize: 10.5 }
      },
      yAxis: [
        {
          type: "value",
          name: "QISCIT Mastery (%)",
          min: 0,
          max: 100,
          nameLocation: "middle",
          nameGap: 36,
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Mean QFI (F_Q)",
          min: 0,
          max: 14,
          nameLocation: "middle",
          nameGap: 34,
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "Weakest-Concept Floor (%)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
          label: { show: true, position: "top", color: "#38d6c4", fontSize: 10, formatter: "{c}%" },
          data: [35.3, 56.0, 75.2, 75.0]
        },
        {
          name: "Mean Post-Mastery (%)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "rgba(167, 139, 250, 0.78)", borderRadius: [4, 4, 0, 0] },
          data: [65.8, 83.0, 88.0, 87.7]
        },
        {
          name: "Session QFI (F_Q)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.6, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [null, 2.0, 6.0, 11.0]
        }
      ]
    });
    instances.push(ch);
  }

  // 2. KR-WM-MPC: Slippery Ice (mu=0.12) + Push Survival Time & Nominal RMSE
  const elKr = document.getElementById("echart-wm-krwm");
  if (elKr) {
    const ch = window.echarts.init(elKr, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 6, left: 10, textStyle: { color: "#eef7f5", fontSize: 11 }, itemWidth: 12, itemGap: 10 },
      grid: { top: 46, right: 50, bottom: 38, left: 48 },
      xAxis: {
        type: "category",
        data: ["STOMP", "JAB", "ARM SWING", "CHEST POP", "KILL-OFF"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        axisLabel: { color: "#d8ebe8", fontSize: 10.5 }
      },
      yAxis: [
        {
          type: "value",
          name: "Ice+Push Survival (s)",
          min: 0,
          max: 5.5,
          nameLocation: "middle",
          nameGap: 36,
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Nominal RMSE (°)",
          min: 2.5,
          max: 6.5,
          nameLocation: "middle",
          nameGap: 36,
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "KR-WM-MPC Ice Survival (s)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
          data: [4.98, 4.98, 4.98, 4.98, 4.98]
        },
        {
          name: "Naive-HighGain Ice Survival (s)",
          type: "bar",
          barWidth: "24%",
          data: [
            { value: 4.38, itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] }, label: { show: true, position: "top", color: "#ff9a76", fontSize: 9.5, formatter: "FALL 4.38s" } },
            { value: 4.98, itemStyle: { color: "rgba(158,183,180,0.42)", borderRadius: [4, 4, 0, 0] } },
            { value: 4.98, itemStyle: { color: "rgba(158,183,180,0.42)", borderRadius: [4, 4, 0, 0] } },
            { value: 3.32, itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] }, label: { show: true, position: "top", color: "#ff9a76", fontSize: 9.5, formatter: "FALL 3.32s" } },
            { value: 4.98, itemStyle: { color: "rgba(158,183,180,0.42)", borderRadius: [4, 4, 0, 0] } }
          ]
        },
        {
          name: "KR-WM-MPC Nominal RMSE (°)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 7,
          lineStyle: { width: 2.5, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [4.51, 4.52, 3.51, 4.57, 5.29]
        }
      ]
    });
    instances.push(ch);
  }

  // 3. Cartwheel Control: Zero-Shot 29-DoF G1 MPJPE & Goal OOD Shift
  const elCw = document.getElementById("echart-wm-cartwheel");
  if (elCw) {
    const ch = window.echarts.init(elCw, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 6, left: 10, textStyle: { color: "#eef7f5", fontSize: 11 }, itemWidth: 12, itemGap: 10 },
      grid: { top: 46, right: 50, bottom: 40, left: 48 },
      xAxis: {
        type: "category",
        data: ["Walk", "Jazz", "STOMP", "JAB", "SWING", "POP", "KILL-OFF", "GRU→RL"],
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        axisLabel: { color: "#d8ebe8", fontSize: 10 }
      },
      yAxis: [
        {
          type: "value",
          name: "Body MPJPE (mm)",
          min: 0,
          max: 48,
          nameLocation: "middle",
          nameGap: 36,
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "OOD Shift (z)",
          min: 0,
          max: 1.8,
          nameLocation: "middle",
          nameGap: 34,
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "Root-Relative MPJPE (mm)",
          type: "bar",
          barWidth: "42%",
          data: [
            { value: 13.9, itemStyle: { color: "rgba(158,183,180,0.48)", borderRadius: [4, 4, 0, 0] } },
            { value: 14.7, itemStyle: { color: "rgba(158,183,180,0.48)", borderRadius: [4, 4, 0, 0] } },
            { value: 28.3, itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] } },
            { value: 34.6, itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] } },
            { value: 26.7, itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] } },
            { value: 30.5, itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] } },
            { value: 42.4, itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] } },
            { value: 15.0, itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] }, label: { show: true, position: "top", color: "#f4ae42", fontSize: 9.5, formatter: "15.0" } }
          ]
        },
        {
          name: "Latent Goal OOD Shift (r=0.88)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 7,
          lineStyle: { width: 2.3, color: "#f06a3b" },
          itemStyle: { color: "#f06a3b" },
          data: [0.42, 0.58, 1.12, 1.38, 1.05, 1.24, 1.56, 0.64]
        }
      ]
    });
    instances.push(ch);
  }

  // 4. Jev 1.14: 10-Use-Case 4-Horizon Advantage Gate Scores
  const elJev = document.getElementById("echart-wm-jev");
  if (elJev) {
    const ch = window.echarts.init(elJev, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: {
        ...baseTooltip,
        axisPointer: { type: "shadow" },
        formatter: (params) => {
          const p = params[0];
          return `<strong>${p.name}</strong><br/>Primary Gate Metric: <strong style="color:#38d6c4">${p.value}%</strong><br/><span style="color:#9eb7b4;font-size:11px">${p.data.detail}</span>`;
        }
      },
      grid: { top: 20, right: 44, bottom: 32, left: 132 },
      xAxis: {
        type: "value",
        min: 50,
        max: 105,
        axisLabel: { formatter: "{value}%" },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      yAxis: {
        type: "category",
        inverse: true,
        axisLabel: { color: "#d8ebe8", fontSize: 10 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "UC01 Trainability",
          "UC02 2Q Depth Cut",
          "UC03 Mid-Circuit",
          "UC04 Stage QUBO",
          "UC05 Autoresearch",
          "UC06 Box → QFI",
          "UC07 Battle Rubric",
          "UC08 RCT Guard",
          "UC09 KG Alignment",
          "UC10 Epistemic Gate"
        ]
      },
      series: [
        {
          type: "bar",
          barWidth: "58%",
          label: { show: true, position: "right", color: "#eef7f5", fontSize: 9.5, formatter: "{c}%" },
          data: [
            { value: 100.0, itemStyle: { color: "#38d6c4", borderRadius: [0, 4, 4, 0] }, detail: "110.2× higher 10q gradient variance retention vs. Haar random" },
            { value: 87.5, itemStyle: { color: "#f4ae42", borderRadius: [0, 4, 4, 0] }, detail: "64.6% 2Q gate cut & 1.78× noisy state fidelity retention" },
            { value: 87.5, itemStyle: { color: "#f4ae42", borderRadius: [0, 4, 4, 0] }, detail: "Dynamic hype-ancilla reuse saves qubits with verified branch parity" },
            { value: 100.0, itemStyle: { color: "#38d6c4", borderRadius: [0, 4, 4, 0] }, detail: "100% zero-collision warm-started Session stage QUBO" },
            { value: 100.0, itemStyle: { color: "#a78bfa", borderRadius: [0, 4, 4, 0] }, detail: "16-feature Jev Autoresearch lifts 4q VQC CV accuracy 77.5% → 100%" },
            { value: 100.0, itemStyle: { color: "#a78bfa", borderRadius: [0, 4, 4, 0] }, detail: "Multimodal stage Box localization → collective QFI F_Q = 3.33× SQL" },
            { value: 98.5, itemStyle: { color: "#38d6c4", borderRadius: [0, 4, 4, 0] }, detail: "r = +0.9854 alignment with deterministic Session judging rubric" },
            { value: 100.0, itemStyle: { color: "#2dd4bf", borderRadius: [0, 4, 4, 0] }, detail: "100% Companion Noul Bio-Woo abstention on QISCIT student inputs" },
            { value: 100.0, itemStyle: { color: "#2dd4bf", borderRadius: [0, 4, 4, 0] }, detail: "100% cross-domain ontology link consistency" },
            { value: 100.0, itemStyle: { color: "#2dd4bf", borderRadius: [0, 4, 4, 0] }, detail: "10/10 languages pass anti-hype & classical-floor disclosure" }
          ]
        }
      ]
    });
    instances.push(ch);
  }

  // 5. KR-WM-ResPPO: 5-Axis Sim-to-Real Upper-Body RMSE & Survival Comparison
  const elResPpo = document.getElementById("echart-wm-resppo");
  if (elResPpo) {
    const ch = window.echarts.init(elResPpo, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: {
        ...baseTooltip,
        axisPointer: { type: "shadow" }
      },
      legend: {
        top: 4,
        textStyle: { color: "#d8ebe8", fontSize: 10.5 },
        itemWidth: 12,
        itemHeight: 8
      },
      grid: { top: 38, right: 18, bottom: 44, left: 46 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.5, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "R1 Nominal\n(μ=1.0)",
          "R2 Ice+Push\n(μ=0.12)",
          "R3 20ms Delay\n+ Noise",
          "R4 +20% Mass\n+ 4.5° Slope",
          "R5 Unseen\n140 BPM"
        ]
      },
      yAxis: {
        type: "value",
        name: "Upper RMSE (°)",
        min: 3.5,
        max: 9.5,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Cartwheel-RL",
          type: "bar",
          itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] },
          data: [5.03, 8.85, 6.28, 6.44, 4.78]
        },
        {
          name: "KR-WM-MPC (Scalar)",
          type: "bar",
          itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] },
          data: [4.48, 8.85, 6.09, 6.00, 4.69]
        },
        {
          name: "KR-WM-ResPPO (29-DoF)",
          type: "bar",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [4.41, 8.66, 5.22, 5.20, 4.60]
        }
      ]
    });
    instances.push(ch);
  }

  // 6. KrumpFlow-CFM: 5-Stage Held-Out 80/20 SO(3) Ablation & Foot-Skate Rate
  const elKf = document.getElementById("echart-wm-krumpflow");
  if (elKf) {
    const ch = window.echarts.init(elKf, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 10 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 42, right: 44, bottom: 44, left: 44 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.2, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Direct\nQuat-GRU", "SO(3)\nTang-GRU", "SO(3)\n+Prior", "SO(3)\nRVQ-Prior", "KrumpFlow\nCFM (Ours)"]
      },
      yAxis: [
        {
          type: "value",
          name: "Held-Out Error (°)",
          min: 0,
          max: 24,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Skate (%)",
          min: 0,
          max: 20,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "1-Step Geodesic (°)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [16.80, 2.05, 2.01, 2.07, 2.20]
        },
        {
          name: "0.5s (15-Step) Drift (°)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] },
          data: [22.15, 18.79, 17.61, 17.31, 16.81]
        },
        {
          name: "Foot-Skate Rate (%)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 7,
          lineStyle: { width: 2.4, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [15.29, 16.57, 8.29, 6.64, 4.15]
        }
      ]
    });
    instances.push(ch);
  }

  // 7. Classical Ceiling: HiGHS MILP vs OpenJij & Cubic HUBO LP Gap Transition
  const elCeil = document.getElementById("echart-wm-ceiling");
  if (elCeil) {
    const ch = window.echarts.init(elCeil, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 10 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 42, right: 48, bottom: 42, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.5, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["D=2\n(QUBO)", "D=12\n(QUBO)", "D=20\n(Cast)", "D=32\n(Dense)", "Cubic\nα=0.75", "Cubic\nα=1.25"]
      },
      yAxis: [
        {
          type: "log",
          name: "Solve Time (ms)",
          min: 5,
          max: 10000,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "LP Gap (%)",
          min: 0,
          max: 80,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "HiGHS Exact MILP (ms)",
          type: "bar",
          barWidth: "25%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [9.11, 46.78, 97.92, 1621.59, 1894.0, 5230.7]
        },
        {
          name: "OpenJij Penalty-QUBO (ms)",
          type: "bar",
          barWidth: "25%",
          itemStyle: { color: "rgba(240,106,59,0.72)", borderRadius: [3, 3, 0, 0] },
          data: [1442.6, 2031.3, 3570.0, 6315.1, null, null]
        },
        {
          name: "Root LP Integrality Gap (%)",
          type: "line",
          yAxisIndex: 1,
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: { width: 2.5, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [0.0, 0.18, 0.0, 0.0, 36.47, 69.61]
        }
      ]
    });
    instances.push(ch);
  }

  // 8. Krump SwarmWorld: Falsifiable Bounded Collective Advantage vs. Best-of-48 Isolated Null
  const elSw = document.getElementById("echart-wm-swarmworld");
  if (elSw) {
    const ch = window.echarts.init(elSw, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.8 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 42, left: 46 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.5, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Full\nCulture", "No Comm\n(Silent)", "No Explicit\n(Pure Stig.)", "Best-of-48\nIsolated"]
      },
      yAxis: {
        type: "value",
        name: "Agent-Free Score",
        min: 0,
        max: 1.0,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Held-Out Resilience (1600t)",
          type: "bar",
          barWidth: "20%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [0.6551, 0.6790, 0.5409, 0.1800]
        },
        {
          name: "Biome Portfolio Coverage",
          type: "bar",
          barWidth: "20%",
          itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] },
          data: [0.8362, 0.8584, 0.7848, 0.2518]
        },
        {
          name: "DisCoPy 4Q Kraus Resilience",
          type: "bar",
          barWidth: "20%",
          itemStyle: { color: "#a78bfa", borderRadius: [3, 3, 0, 0] },
          data: [0.7759, 0.7538, 0.6059, 0.2517]
        },
        {
          name: "Single-Artifact Peak Q_max",
          type: "line",
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.5, type: "dashed", color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [0.8156, 0.8149, 0.7797, 0.7925]
        }
      ]
    });
    instances.push(ch);
  }

  // 9. Lane K323: KrumpFlow-CFM-v2 Horizon Drift & Split-Chain CBF-QP Multi-Hazard Suite
  const elCbf = document.getElementById("echart-wm-cbf");
  if (elCbf) {
    const ch = window.echarts.init(elCbf, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.8 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 48, bottom: 42, left: 48 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.3, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Cartwheel\nRL (7/8)", "Discrete\nReflex (7/8)", "Naive\n1.55× (8/8)", "CBF-QP\nOurs (8/8)"]
      },
      yAxis: [
        {
          type: "value",
          name: "S1..S8 MPJPE (mm)",
          min: 38,
          max: 54,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Survival (%)",
          min: 70,
          max: 105,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "S1..S8 Mean MPJPE (mm)",
          type: "bar",
          barWidth: "34%",
          data: [
            { value: 47.90, itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] } },
            { value: 49.43, itemStyle: { color: "rgba(240,106,59,0.72)", borderRadius: [3, 3, 0, 0] } },
            { value: 47.95, itemStyle: { color: "rgba(158,183,180,0.48)", borderRadius: [3, 3, 0, 0] } },
            { value: 44.99, itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] }, label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.5, formatter: "44.99 mm" } }
          ]
        },
        {
          name: "Multi-Hazard Survival (%)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.5, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [87.5, 87.5, 100.0, 100.0]
        }
      ]
    });
    instances.push(ch);
  }

  // 10. Lane K324: Dual World Models v2 (Conformal ACI Coverage & Kraus Mixed SLD-QFI)
  const elQkwm2 = document.getElementById("echart-wm-qkwm-v2");
  if (elQkwm2) {
    const ch = window.echarts.init(elQkwm2, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.6 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 48, bottom: 42, left: 48 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.2, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["M0 (0%\nShift)", "M1 (15%\nShift)", "M2 (30%\nShift)", "M3 (45%\nShift)"]
      },
      yAxis: [
        {
          type: "value",
          name: "Empirical Coverage (%)",
          min: 0,
          max: 100,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "Weakest Floor",
          min: 0.25,
          max: 0.85,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "Uncalibrated Bayesian (%)",
          type: "bar",
          barWidth: "22%",
          itemStyle: { color: "rgba(240,106,59,0.75)", borderRadius: [3, 3, 0, 0] },
          data: [73.33, 27.67, 8.67, 3.83]
        },
        {
          name: "Static Split Conformal (%)",
          type: "bar",
          barWidth: "22%",
          itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] },
          data: [89.83, 55.50, 26.67, 15.83]
        },
        {
          name: "Online ACI Conformal (%)",
          type: "bar",
          barWidth: "22%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [90.17, 89.50, 89.00, 88.67]
        },
        {
          name: "ACI-POMDP Floor",
          type: "line",
          yAxisIndex: 1,
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: { width: 2.4, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [0.768, 0.592, 0.461, 0.3734]
        }
      ]
    });
    instances.push(ch);
  }

  // 11. Lane K325: Live Moth Quantum API & Tessa Lattice Encoding (Positive Capabilities + Noise/Classical Ceilings)
  const elTessa = document.getElementById("echart-wm-tessa");
  if (elTessa) {
    const ch = window.echarts.init(elTessa, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.4 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 48, bottom: 44, left: 48 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.0, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["CatKS-36\n(2/slot)", "ACTA1 377aa\n(1/slot)", "CHRNA1 482aa\n(1/slot)", "MYH1 1582aa\n(2/slot Null)", "sfwht CX\nCut (0.72°)"]
      },
      yAxis: [
        {
          type: "value",
          name: "Recovery / CX Cut (%)",
          min: 60,
          max: 105,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "DD LogNeg (ebits)",
          min: 0,
          max: 0.36,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "1D Angle Quantization (%)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "rgba(240,106,59,0.78)", borderRadius: [3, 3, 0, 0] },
          data: [99.06, 77.98, 89.28, 82.68, 0]
        },
        {
          name: "Tessa Fibonacci / sfwht (%)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [100.0, 100.0, 100.0, 89.76, 89.54]
        },
        {
          name: "DD LogNeg (Pure=0 → +Duet)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.4, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [0.0, 0.0, 0.2962, 0.1515, 0.2384]
        }
      ]
    });
    instances.push(ch);
  }

  // 12. Lane K326: Pose2BMN / BMN2G1 Stave Compression, MPJPE & Mirzabekiantz Jerk Ablation
  const elBmnG1 = document.getElementById("echart-wm-bmn-g1");
  if (elBmnG1) {
    const ch = window.echarts.init(elBmnG1, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.4 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 48, bottom: 44, left: 48 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.0, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["BMN-Static\nMin-Jerk", "BMN-Tern.\nQuarter", "BMN-Tern.\n16th×LMA", "BMN-Ext5\n16th×LMA", "Closed-Loop\nG1+CBF"]
      },
      yAxis: [
        {
          type: "value",
          name: "MPJPE (mm)",
          min: 0,
          max: 68,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
        },
        {
          type: "value",
          name: "p99 Jerk (%)",
          min: 0,
          max: 125,
          nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "Held-Out / G1 MPJPE (mm)",
          type: "bar",
          barWidth: "32%",
          data: [
            { value: 44.42, itemStyle: { color: "rgba(240,106,59,0.78)", borderRadius: [3, 3, 0, 0] } },
            { value: 58.89, itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] } },
            { value: 40.23, itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] } },
            { value: 24.22, itemStyle: { color: "#2dd4bf", borderRadius: [3, 3, 0, 0] }, label: { show: true, position: "top", color: "#2dd4bf", fontSize: 9.5, formatter: "24.2 mm" } },
            { value: 29.79, itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] } }
          ]
        },
        {
          name: "p99 Ballistic Jerk Retention (%)",
          type: "line",
          yAxisIndex: 1,
          symbol: "circle",
          symbolSize: 8,
          lineStyle: { width: 2.5, color: "#f4ae42" },
          itemStyle: { color: "#f4ae42" },
          data: [15.23, 31.40, 109.73, 97.04, 100.0]
        }
      ]
    });
    instances.push(ch);
  }

  // 13. Lane K327: 5-Line Benesh Quantum Choreology Ensemble Sight-Readability vs 2^D-1 Ceiling
  const elBmnQk = document.getElementById("echart-wm-bmn-qk");
  if (elBmnQk) {
    const ch = window.echarts.init(elBmnQk, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.3 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 42, left: 56 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.2, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["D = 2\n(1 Duet)", "D = 4\n(2 Duets)", "D = 8\n(4 Duets)", "D = 12\n(6 Duets)", "D = 16\n(8 Duets)", "D = 20\n(Full Cast)"]
      },
      yAxis: {
        type: "log",
        name: "Glyphs / Bar (log)",
        min: 10,
        max: 2000000,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Pairwise Bell Duet Stave (Ours)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [14, 28, 56, 84, 112, 140]
        },
        {
          name: "Unentangled Solo Staves (6D)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#4e79a7", borderRadius: [3, 3, 0, 0] },
          data: [12, 24, 48, 72, 96, 120]
        },
        {
          name: "Generic Entangled Ceiling (2^D − 1)",
          type: "line",
          symbol: "diamond",
          symbolSize: 8,
          lineStyle: { width: 2.5, type: "dashed", color: "#f06a3b" },
          itemStyle: { color: "#f06a3b" },
          data: [3, 15, 255, 4095, 65535, 1048575]
        }
      ]
    });
    instances.push(ch);
  }

  // 14. Lane K328: Quantum Picturalism Trilogy — Local Bloch Mute (0 dB) vs 2Q Actias-2Q Separation
  const elQcm = document.getElementById("echart-wm-qcm");
  if (elQcm) {
    const ch = window.echarts.init(elQcm, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 42, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 9.2, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Φ+ / Φ−", "Φ+ / Ψ+", "Φ+ / Ψ−", "Φ− / Ψ+", "Φ− / Ψ−", "Ψ+ / Ψ−"]
      },
      yAxis: {
        type: "value",
        name: "Spectral Sep. (dB)",
        min: 0,
        max: 25,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "1Q Local Bloch Actias (r_A = 0 Mute Null)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]
        },
        {
          name: "2Q Correlator-Coupled Actias-2Q (<XX>,<YY>,<ZZ>)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [13.76, 20.80, 17.63, 20.86, 17.20, 15.29]
        }
      ]
    });
    instances.push(ch);
  }

  // 15. Lane K329: Live 156q IBM Heron r2 Physical Superconducting QPU Validation
  const elHeron = document.getElementById("echart-wm-heron-qpu");
  if (elHeron) {
    const ch = window.echarts.init(elHeron, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 44, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.8, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["CHSH/2√2", "C_Krump Tomo", "Concurrence", "if_else Relay", "xslow TLS", "1−MAE (Tessa)"]
      },
      yAxis: {
        type: "value",
        name: "Fidelity / Ratio",
        min: 0.85,
        max: 1.01,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Physical Heron r2 QPU (ibm_fez / ibm_kingston)",
          type: "bar",
          barWidth: "36%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [0.9801, 0.9736, 0.9508, 0.9605, 0.9868, 0.9782]
        }
      ]
    });
    instances.push(ch);
  }

  // 16. Lane K330: Google DeepMind Antigravity Provenance Curation & Citation Audit
  const elDmLit = document.getElementById("echart-wm-deepmind-lit");
  if (elDmLit) {
    const ch = window.echarts.init(elDmLit, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 44, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.8, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Tessa", "Q.Guitar", "QCM", "OBP", "SLC", "M3", "PEC", "QiP Book"]
      },
      yAxis: {
        type: "value",
        name: "Verified Records",
        min: 0,
        max: 7,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Provenance-Verified [0,1] Bounding-Box Records (0 Ungrounded)",
          type: "bar",
          barWidth: "42%",
          itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] },
          data: [6, 5, 5, 5, 5, 5, 5, 5]
        }
      ]
    });
    instances.push(ch);
  }

  // 17. Lane K331: KrumpRobot-v3 — KrumpAhead-CFM, 5-Group Gate, Contact-UAN 48V Sag & ALERT/VAPS
  const elKrV3 = document.getElementById("echart-wm-krumprobot-v3");
  if (elKrV3) {
    const ch = window.echarts.init(elKrV3, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 9.0 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 46, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.4, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["Sync F1 (%)\n↑ Higher", "Low-Act (%)\n↓ Freeze", "5-Grp DA (°)\n↓ Error", "Leg Trq (%)\n↓ Error", "ALERT Safe\n(% Collision-Free)"]
      },
      yAxis: {
        type: "value",
        name: "Metric (% or deg)",
        min: 0,
        max: 108,
        nameTextStyle: { color: "#9eb7b4", fontSize: 10 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Baseline (TeacherForced / Frozen / Nominal / Oblivious)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [39.99, 38.56, 11.14, 14.65, 66.7]
        },
        {
          name: "KrumpRobot-v3 (ListenAhead / 5-Group / Contact-UAN / ALERT)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [42.99, 8.0, 9.55, 13.9, 100.0]
        }
      ]
    });
    instances.push(ch);
  }

  // 18. Lane K332: Global Dance Quantum Advantage on Dual 156q IBM Heron r2 Processors
  const elDanceAdv = document.getElementById("echart-wm-dance-advantage");
  if (elDanceAdv) {
    const ch = window.echarts.init(elDanceAdv, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.8 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 48, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.2, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["4-Genre MP\n(48q/shot)", "151q 1-Star\n(Depth-3 GS)", "151q All-21\nSimul. Shot", "5-Hop Relay\n(d_2Q=2)", "13-Hex π/6\n(102q/106q)"]
      },
      yAxis: {
        type: "value",
        name: "Win / Fidelity / Loop (%)",
        min: 0,
        max: 102,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.8 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Classical NC⁰ / Gibbs Spoiler Ceiling",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [88.89, 75.0, 0.24, 25.4, 0.49]
        },
        {
          name: "ibm_kingston 156q QPU",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [96.34, 93.78, 24.98, 85.54, 49.77]
        },
        {
          name: "ibm_fez 156q QPU (Replication)",
          type: "bar",
          barWidth: "24%",
          itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] },
          data: [95.25, 95.78, 49.78, 89.2, 49.77]
        }
      ]
    });
    instances.push(ch);
  }

  // 19. Lane K333: Platonic-KRWM Zero-Pair Bilingual Unitree G1 & 5-Line Benesh Reasoning (arXiv:2611.41696v1)
  const elPlatonic = document.getElementById("echart-wm-platonic");
  if (elPlatonic) {
    const ch = window.echarts.init(elPlatonic, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.8 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 48, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.1, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: ["PVS State R@1\n(Bad → Imagine)", "TypiClust-10\n(n=10 Pairs)", "Thm 3(ii) Map\n(Rot → Ridge)", "Zero-Pair\nEN-10 → FR", "Counterfactual\nQA (/100)"]
      },
      yAxis: {
        type: "value",
        name: "Retrieval / Score (% or /100)",
        min: 0,
        max: 68,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.6 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Paired Fine-Tuned / Bad-View / Pure-Rotation Baseline",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [17.14, 24.33, 24.60, 23.97, 37.54]
        },
        {
          name: "Platonic-KRWM (0 Networks Trained on Pairs)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [31.71, 44.36, 30.00, 33.49, 56.81]
        }
      ]
    });
    instances.push(ch);
  }

  // 20. Lane K334: Quantinuum Platform v26.2 Multi-Stack Closure (0.00 HQC Nexus + Modal eu-west selene_sim)
  const elHeliosFt = document.getElementById("echart-wm-helios-guppyft");
  if (elHeliosFt) {
    const ch = window.echarts.init(elHeliosFt, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.6 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 50, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 8.0, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "137Ba+ Survival\n(L=12, 24 Rzz)",
          "QCCD Idling\nEcho (W=8)",
          "H2 / Helios RUS\n(1-Try → 6-Reset)",
          "[[8,6,2]] Iceberg\n(τ=50 → τ=5)",
          "[[4,2,2]] ToyK2\n(Raw → QED τ=20)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Fidelity / Survival (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.6 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Unmitigated / Single-Try / Loose-Threshold Baseline (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [22.50, 41.53, 61.33, 95.60, 89.88]
        },
        {
          name: "Platform v26.2 (3-Cycle Repump / DD / 6-Reset RUS / Tight QED %)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [82.50, 99.99, 99.71, 98.98, 96.67]
        }
      ]
    });
    instances.push(ch);
  }

  // 21. Lane K335: Three-Cryostat Certified Choreographic Randomness & Heavy-Hex [[4,2,2]] / [[6,4,2]] Logical QED Break-Even
  const elChanceQed = document.getElementById("echart-wm-chance-qed");
  if (elChanceQed) {
    const ch = window.echarts.init(elChanceQed, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.4 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 50, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.9, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "Raw CHSH Win\n(S / 2.828 %)",
          "Marrakesh [[4,2,2]]\n(L=16 Duet %)",
          "Kingston [[4,2,2]]\n(L=16 Duet %)",
          "Marrakesh [[6,4,2]]\n(L=16 Quartet %)",
          "Kingston [[6,4,2]]\n(L=16 Quartet %)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Raw Unmitigated Fidelity (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.4 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Classical Ceiling / Best Same-Patch Unencoded Physical Raw (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [70.71, 80.73, 89.97, 44.21, 61.57]
        },
        {
          name: "Heron r2 Quantum Raw CHSH / Zero-SWAP [[4,2,2]] & [[6,4,2]] QED Raw (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [94.42, 92.80, 96.97, 85.49, 92.37]
        }
      ]
    });
    instances.push(ch);
  }

  // 22. Lane K336: All-3-Cryostat 96q Choi-Bell Motif Learning, Folded-Hexagon Magic Sensing & Sequential Contextual Memory
  const elLearnMem = document.getElementById("echart-wm-learning-memory");
  if (elLearnMem) {
    const ch = window.echarts.init(elLearnMem, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.3 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 52, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.8, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "48-Dancer 1-Shot\nMode ID (%)",
          "50-Motif Accuracy\n1 − MAE (%)",
          "n=6 Hex Magic\n(ΔM₂ / 2.5 %)",
          "n=8 2-Hex Magic\n(ΔM₂ / 3.0 %)",
          "Seq Peres–Mermin\n6-Context Win (%)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Classical Ceiling vs. 3-Cryostat Raw (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.2 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Single-Copy No-Memory / Hölder / 2-Bit Automaton Ceiling (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [12.50, 44.00, 47.84, 53.16, 83.33]
        },
        {
          name: "3-Cryostat Heron r2 Raw Quantum-Memory & Contextual Mean (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [100.00, 100.00, 80.78, 90.91, 91.15]
        }
      ]
    });
    instances.push(ch);
  }

  // 23. Lane K337: Toward Physical AI Quantum Advantage (BMN2G1 Symbolic Firewall, 3-Cryostat Bell-MMG & 16q PySCF Cathode SQD)
  const elPhysAIQ = document.getElementById("echart-wm-physai-quantum");
  if (elPhysAIQ) {
    const ch = window.echarts.init(elPhysAIQ, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.3 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 52, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.8, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "Low-Level Torque\n5-Clip Survival (%)",
          "2×G1 Dyad Clash\nCollision-Free (%)",
          "48-Dimer Bell-MMG\nPhase Hit Rate (%)",
          "MuJoCo ALERT\nHRI Safe Pass (%)",
          "16q Cathode SQD\n1−|ΔV|/V_FCI (%)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Unshielded / Single-Copy vs. BMN2G1 + Heron r2 (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 9.0 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Cloud-QPU Torque / Unshielded / 1-Copy / Zero-Oracle SA (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [0.00, 88.89, 20.00, 50.00, 81.89]
        },
        {
          name: "Local 4.02 µs CBF-QP + BMN2G1 + 3-Cryostat Heron r2 (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [100.00, 100.00, 100.00, 100.00, 99.88]
        }
      ]
    });
    instances.push(ch);
  }

  // 24. Lane K338: Beyond-FCI 56q Dual-Materials SQD, [[6,4,2]] 4x Unitree G1 Ensemble & 3-Axis 4q Second-Order DFS Human OPM-MMG
  const elBeyondFci = document.getElementById("echart-wm-beyondfci-logical-physai");
  if (elBeyondFci) {
    const ch = window.echarts.init(elBeyondFci, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 52, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.7, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "[[6,4,2]] L=8\n4×G1 Clash-Free (%)",
          "3-Axis 4q DFS\nAxis ID Acc (%)",
          "3D Ortho ALERT\nSafe Pass (%)",
          "56q Fe₂NiB₂\nKt(88.5°C) Acc (%)",
          "Helios Flag DFS-4\nPost-Flag Keep (%)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Unshielded / 2q Bell / PT-MCMC vs. K338 (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 8.9 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Unencoded 4q / Gradient-Washed 2q Bell / 4-Rep PT-MCMC (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
          data: [83.33, 33.33, 0.00, 78.77, 48.44]
        },
        {
          name: "Lane K338: [[6,4,2]] QED + 3D 4q DFS + 56q Dual SQD + Helios FT (%)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [100.00, 100.00, 100.00, 99.73, 99.28]
        }
      ]
    });
    instances.push(ch);
  }

  // 25. Lane K339: TypeSafe Jev 1.14 -> 1.16 LTSafe 6-Lane Version Replication & Drift Attribution
  const elJev116 = document.getElementById("echart-wm-jev116-k339");
  if (elJev116) {
    const ch = window.echarts.init(elJev116, null, { renderer: "canvas" });
    ch.setOption({
      backgroundColor: "transparent",
      textStyle: baseTextStyle,
      tooltip: { ...baseTooltip, axisPointer: { type: "shadow" } },
      legend: { top: 4, textStyle: { color: "#d8ebe8", fontSize: 8.2 }, itemWidth: 11, itemHeight: 8 },
      grid: { top: 44, right: 20, bottom: 52, left: 52 },
      xAxis: {
        type: "category",
        axisLabel: { color: "#d8ebe8", fontSize: 7.7, interval: 0 },
        axisLine: { lineStyle: { color: "rgba(158,183,180,0.28)" } },
        data: [
          "K309 Suite\nChecks (%)",
          "K316 Roadmap\nUC01..10 (%)",
          "K317 QK-WM\nGate (%)",
          "K322 Swarm\nGates (%)",
          "K324 Dual WM\nJev+ACI (%)",
          "6-Lane Mean\n1−|Δp| (%)"
        ]
      },
      yAxis: {
        type: "value",
        name: "Same-Day Jev 1.14 vs. Pinned Jev 1.16 LTSafe (%)",
        min: 0,
        max: 105,
        nameTextStyle: { color: "#9eb7b4", fontSize: 8.9 },
        splitLine: { lineStyle: { color: "rgba(158,183,180,0.1)", type: "dashed" } }
      },
      series: [
        {
          name: "Same-Day jev-1.14.0 Control (Identical Inputs, %)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] },
          data: [90.0, 100.0, 100.0, 100.0, 100.0, 98.53]
        },
        {
          name: "Pinned jev-1.16.0 LTSafe (0 Model Regressions, %)",
          type: "bar",
          barWidth: "28%",
          itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
          data: [90.0, 100.0, 100.0, 100.0, 100.0, 93.11]
        }
      ]
    });
    instances.push(ch);
  }

  if (window.ResizeObserver && instances.length) {
    const ro = new ResizeObserver(() => instances.forEach((ch) => ch.resize()));
    ro.observe(grid);
  }
}

function initQPictActiasStudio() {
  const svg = document.getElementById("qpict-stave-svg");
  const readout = document.getElementById("qpict-readout");
  const stateSel = document.getElementById("qpict-state-select");
  const modeSel = document.getElementById("qpict-mode-select");
  const etaSlider = document.getElementById("qpict-eta-slider");
  const etaVal = document.getElementById("qpict-eta-val");
  const playBtn = document.getElementById("qpict-play-btn");
  const relayBtn = document.getElementById("qpict-relay-btn");
  if (!svg || !readout || !stateSel || !modeSel || !etaSlider) return;

  const STATES = {
    "HeronFez":      { label: "Physical 156q ibm_fez QPU (Job dc8bskcqtr3c73be2n30, S_M3=2.7722)", xx: 0.6818, yy: -0.6823, zz: 0.7006, kind: "bell" },
    "HeronKingston": { label: "Physical 156q ibm_kingston QPU (Job dc8busnm9nnc73d8qrvg, S_M3=2.7465)", xx: 0.6481, yy: -0.6949, zz: 0.6927, kind: "bell" },
    "Phi+":   { label: "Quantum Cup |Φ+⟩", xx:  1, yy: -1, zz:  1, kind: "bell" },
    "Phi-":   { label: "Quantum Bell |Φ−⟩", xx: -1, yy:  1, zz:  1, kind: "bell" },
    "Psi+":   { label: "Quantum Bell |Ψ+⟩", xx:  1, yy:  1, zz: -1, kind: "bell" },
    "Psi-":   { label: "Quantum Singlet |Ψ−⟩", xx: -1, yy: -1, zz: -1, kind: "bell" },
    "CZpp":   { label: "QCM H-Bridged CZ|++⟩", xx: 0, yy: 0, zz: 0, zx: 1, xz: 1, kind: "cz" },
    "OrdCup": { label: "Course Book Ordinary Cup", xx: 0, yy: 0, zz: 1, kind: "classical" }
  };

  let audioCtx = null;
  let lastCollapse = null;
  let lastRelay = { bZ: 0, bX: 0, gate: "I (Groove Hold)", branchKet: "|Φ+⟩" };

  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function makeBitCrusherCurve(bits) {
    const n = 4096;
    const curve = new Float32Array(n);
    const levels = Math.max(4, Math.pow(2, bits));
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / (n - 1) - 1;
      curve[i] = Math.round(x * levels) / levels;
    }
    return curve;
  }

  function playActiasPhrase(collapsedPost) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const st = STATES[stateSel.value] || STATES["Phi+"];
    const is2Q = modeSel.value === "2q";
    const eta = parseFloat(etaSlider.value || "1.0");
    const now = ctx.currentTime;
    const dur = 0.62;

    // Pre-measurement local Bloch vector is (0,0,0) across all entangled Bell/CZ states!
    let rx = 0, ry = 0, rz = 0;
    if (collapsedPost) {
      rx = collapsedPost.rx * eta;
      ry = collapsedPost.ry * eta;
      rz = collapsedPost.rz;
    }
    const cxx = is2Q ? (st.xx || 0) * eta : 0;
    const cyy = is2Q ? (st.yy || 0) * eta : 0;
    const czz = is2Q ? (st.zz || 0) : 0;

    const f0 = collapsedPost ? (collapsedPost.outBit ? 195.998 : 146.832) : 146.832;
    const p1 = 0.5 * (1 - rz);
    const op2Ratio = 2.0 + 1.45 * rx + 0.72 * cxx;
    const op2GainHz = f0 * (0.65 + 2.2 * p1 + 1.2 * Math.abs(rx) + (is2Q ? 1.35 * (1 - czz) : 0));
    const op3Ratio = 3.0 + 1.25 * ry + 0.95 * cyy;
    const op3GainHz = f0 * (0.35 + 1.7 * Math.abs(ry) + (is2Q ? 1.15 * (1 + cyy) * 0.5 : 0));

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    const shaper = ctx.createWaveShaper();
    const env = ctx.createGain();

    osc1.type = "sine";
    osc2.type = "sine";
    osc3.type = is2Q && czz < 0 ? "triangle" : "sine";
    osc1.frequency.setValueAtTime(f0, now);
    osc2.frequency.setValueAtTime(f0 * op2Ratio, now);
    osc3.frequency.setValueAtTime(f0 * op3Ratio, now);
    g2.gain.setValueAtTime(op2GainHz, now);
    g3.gain.setValueAtTime(op3GainHz, now);

    const bits = Math.max(4.5, 13.5 - 7.0 * p1 - (is2Q && czz < 0 ? 2.5 : 0));
    shaper.curve = makeBitCrusherCurve(bits);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    osc3.connect(g3);
    g3.connect(osc2.frequency);
    osc2.connect(g2);
    g2.connect(osc1.frequency);
    osc1.connect(shaper);
    shaper.connect(env);
    env.connect(ctx.destination);

    osc3.start(now);
    osc2.start(now);
    osc1.start(now);
    osc3.stop(now + dur);
    osc2.stop(now + dur);
    osc1.stop(now + dur);
  }

  function triggerStomp(basis) {
    const stKey = stateSel.value;
    const st = STATES[stKey] || STATES["Phi+"];
    const bA = Math.random() < 0.5 ? 0 : 1;
    let bB = bA;
    let partnerState = "";
    let lmaAction = "";
    let bmnGlyph = "";
    let rx = 0, ry = 0, rz = 0;

    if (stKey === "OrdCup") {
      if (basis === "Z") {
        bB = bA;
        partnerState = bB === 0 ? "|0⟩ (Classical Shared Coin = 0)" : "|1⟩ (Classical Shared Coin = 1)";
        lmaAction = bB === 0 ? "Glide (Light·Sustained·Direct)" : "Punch (Strong·Sudden·Direct)";
        bmnGlyph = bB === 0 ? "Line 5 Headtop • (LIVE)" : "Line 1 Floor • (BUCK)";
        rz = bB === 0 ? 1 : -1;
      } else {
        bB = Math.random() < 0.5 ? 0 : 1;
        partnerState = "50/50 Uncorrelated Noise ⊥ (Leg-Chop Erasure!)";
        lmaAction = "Mixed Classical Coin — Fails X/Y Entanglement Test!";
        bmnGlyph = "Line 3 Waist ? (⟨XX⟩ = ⟨YY⟩ = 0.00)";
      }
    } else if (stKey === "CZpp") {
      if (basis === "Z") {
        bB = bA;
        partnerState = bA === 0 ? "|+⟩ (H-Swapped Soft Effort!)" : "|−⟩ (H-Swapped Strong Effort!)";
        lmaAction = bA === 0 ? "Dab (Soft·Fast·Direct)" : "Press (Strong·Slow·Direct)";
        bmnGlyph = bA === 0 ? "Line 3 Waist | (Anterior +X)" : "Line 3 Waist — (Posterior −X)";
        rx = bA === 0 ? 1 : -1;
      } else {
        bB = bA;
        partnerState = bA === 0 ? "|0⟩ (H-Swapped Slow Tempo!)" : "|1⟩ (H-Swapped Fast Tempo!)";
        lmaAction = bA === 0 ? "Float (Light·Sustained·Indirect)" : "Slash (Strong·Sudden·Indirect)";
        bmnGlyph = bA === 0 ? "Line 5 Headtop • (LIVE)" : "Line 1 Floor • (BUCK)";
        rz = bA === 0 ? 1 : -1;
      }
    } else {
      if (basis === "Z") {
        bB = st.zz > 0 ? bA : 1 - bA;
        partnerState = bB === 0 ? "|0⟩ (LIVE +Z)" : "|1⟩ (BUCK −Z)";
        lmaAction = bB === 0 ? "Glide (Soft·Slow·Direct)" : "Punch (Strong·Fast·Direct)";
        bmnGlyph = bB === 0 ? "Line 5 Headtop •" : "Line 1 Floor •";
        rz = bB === 0 ? 1 : -1;
      } else if (basis === "X") {
        bB = st.xx > 0 ? bA : 1 - bA;
        partnerState = bB === 0 ? "|+⟩ (Anterior +X)" : "|−⟩ (Posterior −X)";
        lmaAction = bB === 0 ? "Dab (Light·Sudden·Direct)" : "Press (Strong·Sustained·Direct)";
        bmnGlyph = bB === 0 ? "Line 3 Waist |" : "Line 3 Waist —";
        rx = bB === 0 ? 1 : -1;
      } else {
        // Conjugate-transpose rule: <+i|_A |Phi+> = s2 |-i>_B (since <YY> = -1 on |Phi+>)
        bB = st.yy > 0 ? bA : 1 - bA;
        partnerState = bB === 0 ? "|+i⟩ (Left Coronal +Y)" : "|−i⟩ (Right Coronal −Y)";
        lmaAction = bB === 0 ? "Float (Light·Sustained·Indirect)" : "Wring (Strong·Sustained·Indirect)";
        bmnGlyph = bB === 0 ? "Line 3 Waist •L (Indirect Space)" : "Line 3 Waist •R (Indirect Space)";
        ry = bB === 0 ? 1 : -1;
      }
    }

    lastCollapse = { basis, bA, bB, outBit: bB, partnerState, lmaAction, bmnGlyph, rx, ry, rz };
    renderStudio();
    playActiasPhrase(lastCollapse);
  }

  function rollRelayLottery() {
    const bZ = Math.random() < 0.5 ? 0 : 1;
    const bX = Math.random() < 0.5 ? 0 : 1;
    const map = {
      "00": { gate: "I (Groove Hold — No Flip Needed)", branchKet: "|Φ+⟩" },
      "01": { gate: "JAB (Pauli-X Bit-Flip Recovery)", branchKet: "|Ψ+⟩" },
      "10": { gate: "CHEST POP (Pauli-Z Phase Recovery)", branchKet: "|Φ−⟩" },
      "11": { gate: "JAB ∘ CHEST POP ((Z·X)† = X·Z Recovery!)", branchKet: "|Ψ−⟩" }
    };
    const info = map[`${bZ}${bX}`];
    lastRelay = { bZ, bX, gate: info.gate, branchKet: info.branchKet };
    renderStudio();
    playActiasPhrase({ outBit: bX, rx: bX ? -0.6 : 0.6, ry: bZ ? -0.5 : 0.5, rz: bZ ? -0.4 : 0.4 });
  }

  function renderStudio() {
    const stKey = stateSel.value;
    const st = STATES[stKey] || STATES["Phi+"];
    const is2Q = modeSel.value === "2q";
    const eta = parseFloat(etaSlider.value || "1.0");
    if (etaVal) etaVal.textContent = eta.toFixed(2);

    const wireColor = stKey === "OrdCup" ? "#9eb7b4" : "#38d6c4";
    const bridgeDash = stKey === "OrdCup" ? 'stroke-dasharray="5,4"' : "";
    const colText = lastCollapse
      ? `STOMP(${lastCollapse.basis}) = ${lastCollapse.bA} → ${lastCollapse.bmnGlyph}`
      : "Pre-Measurement Superposition (Thick Quantum Wire)";

    let staveLines = "";
    for (let i = 0; i < 5; i++) {
      const y = 104 + i * 13;
      staveLines += `<line x1="88" y1="${y}" x2="520" y2="${y}" stroke="rgba(158,183,180,0.32)" stroke-width="1" />`;
    }

    svg.innerHTML =
      `<rect x="10" y="12" width="524" height="174" rx="8" fill="#102024" stroke="rgba(56,214,196,0.22)" />` +
      `<text x="22" y="32" fill="#38d6c4" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">Stave 1 · Quantum Guitar / Moth Actias ("BOB5" 3-Op FM)</text>` +
      `<line x1="88" y1="54" x2="520" y2="54" stroke="${wireColor}" stroke-width="${lastCollapse ? 2 : 4.5}" />` +
      `<circle cx="152" cy="54" r="9" fill="#10b981" stroke="#eef7f5" stroke-width="1.5" />` +
      `<text x="152" y="58" fill="#061417" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="middle">Z</text>` +
      `<line x1="152" y1="63" x2="210" y2="122" stroke="${wireColor}" stroke-width="3" ${bridgeDash} />` +
      (stKey === "CZpp"
        ? `<rect x="173" y="84" width="16" height="16" rx="3" fill="#f4ae42" /><text x="181" y="96" fill="#102024" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="middle">H</text>`
        : "") +
      `<circle cx="318" cy="54" r="10" fill="${lastCollapse ? "#f06a3b" : "#1e3a40"}" stroke="#f4ae42" stroke-width="1.6" />` +
      `<text x="318" y="58" fill="#eef7f5" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" text-anchor="middle">${lastCollapse ? lastCollapse.basis : "M"}</text>` +
      (lastCollapse
        ? `<path d="M 318 64 C 335 95, 360 105, 386 128" fill="none" stroke="#f4ae42" stroke-width="2" stroke-dasharray="4,3" />` +
          `<text x="396" y="96" fill="#f4ae42" font-family="JetBrains Mono, monospace" font-size="9.2">Bastard Spider Wire</text>`
        : "") +
      `<text x="22" y="94" fill="#f4ae42" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">Stave 2 · 5-Line Benesh + Laban Full-Bloch Krump Stave</text>` +
      staveLines +
      `<circle cx="210" cy="130" r="9" fill="#10b981" stroke="#eef7f5" stroke-width="1.5" />` +
      `<text x="210" y="134" fill="#061417" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="middle">Z</text>` +
      `<circle cx="392" cy="${lastCollapse ? (lastCollapse.rz > 0 ? 104 : lastCollapse.rz < 0 ? 156 : 130) : 130}" r="7" fill="#f4ae42" />` +
      `<text x="296" y="176" fill="#d8ebe8" font-family="JetBrains Mono, monospace" font-size="9.5" text-anchor="middle">${colText}</text>` +
      `<rect x="546" y="12" width="264" height="174" rx="8" fill="#102024" stroke="rgba(244,174,66,0.28)" />` +
      `<text x="558" y="32" fill="#f4ae42" font-family="JetBrains Mono, monospace" font-size="10.2" font-weight="700">3-Dancer Session Relay (Ch. 2.5)</text>` +
      `<text x="558" y="54" fill="#d8ebe8" font-family="JetBrains Mono, monospace" font-size="9.5">Lottery Outcome : (${lastRelay.bZ}, ${lastRelay.bX}) → ${lastRelay.branchKet}</text>` +
      `<text x="558" y="74" fill="#38d6c4" font-family="JetBrains Mono, monospace" font-size="9.2">Telephone Wire  : (Z^bZ X^bX)†</text>` +
      `<text x="558" y="94" fill="#eef7f5" font-family="JetBrains Mono, monospace" font-size="9.0">${lastRelay.gate.slice(0, 33)}</text>` +
      `<text x="558" y="120" fill="#9eb7b4" font-family="JetBrains Mono, monospace" font-size="9.0">• Maybe-Box Cap : 25.0% post-select</text>` +
      `<text x="558" y="138" fill="#10b981" font-family="JetBrains Mono, monospace" font-size="9.2" font-weight="700">• Sure-Diagram  : 100.0% (F = 1.0000)</text>` +
      `<text x="558" y="162" fill="#9eb7b4" font-family="JetBrains Mono, monospace" font-size="8.8">ZX Square-Pop: CX₁₂·CX₂₁·CX₁₂ = SWAP</text>`;

    const muteNote =
      !is2Q && st.kind !== "classical"
        ? "CANDID NULL ACTIVE: 1Q Local Bloch r_A = (0,0,0) (ρ_A = I₂/2 Quantum Noise) → 0.00 dB difference across all 4 Bell states!"
        : is2Q && st.kind === "bell"
          ? `2Q Correlator Coupling Active: (⟨XX⟩=${st.xx}, ⟨YY⟩=${st.yy}, ⟨ZZ⟩=${st.zz}) → 13.76–20.86 dB pairwise Bell separation`
          : stKey === "OrdCup"
            ? "Course Book Ordinary Cup: matches ⟨ZZ⟩ = +1, but ⟨XX⟩ = ⟨YY⟩ = 0 (fails complementary X/Y tests; S_CHSH ≤ 2.0)"
            : "QCM H-Bridged CZ|++⟩: Performer 1 Tempo Z-measurement swaps onto Performer 2 Effort X-eigenstate H|b⟩";

    readout.textContent =
      `State: ${st.label}  |  Q-vs-C Pedal η = ${eta.toFixed(2)}  |  Lean 4.35.0: 68/68 zero-sorry theorems\n` +
      `Audio: ${muteNote}\n` +
      (lastCollapse
        ? `Collapse: STOMP_${lastCollapse.basis} → outcome ${lastCollapse.bA} | Dancer B → ${lastCollapse.partnerState} | LMA (8-State): ${lastCollapse.lmaAction}`
        : `Collapse: Click ⚡ STOMP Z / X / Y above to trigger Bastard Spider Fusion & full-Bloch (4→8) Laban Space readout.`);
  }

  stateSel.addEventListener("change", () => {
    lastCollapse = null;
    renderStudio();
  });
  modeSel.addEventListener("change", () => renderStudio());
  etaSlider.addEventListener("input", () => renderStudio());
  if (playBtn) playBtn.addEventListener("click", () => playActiasPhrase(lastCollapse));
  if (relayBtn) relayBtn.addEventListener("click", () => rollRelayLottery());
  document.querySelectorAll("[data-qpict-stomp]").forEach((btn) => {
    btn.addEventListener("click", () => triggerStomp(btn.getAttribute("data-qpict-stomp") || "Z"));
  });

  renderStudio();
}

function initGlobalDanceAdvantageStudio() {
  const genreSel = document.getElementById("gda-genre-select");
  const cellSel = document.getElementById("gda-cell-select");
  const protoSlider = document.getElementById("gda-proto-slider");
  const protoVal = document.getElementById("gda-proto-val");
  const rollBtn = document.getElementById("gda-roll-btn");
  const readout = document.getElementById("gda-readout");
  if (!genreSel || !cellSel || !protoSlider || !readout) return;

  const GENRE_META = {
    BalletCorps: {
      name: "Classical Ballet · Corps de Ballet (Royal Ballet 5-Line BMN)",
      staveDesc: "s₀: Épaulé coronal facing | s₁: Line-4 Arabesque sagittal sign (| vs —)",
      kingM3: 96.50, kingRaw: 94.53, fezM3: 94.80, bestM3: 98.05
    },
    CunninghamChance: {
      name: "Contemporary · Cunningham Chance & Forsythe Improvisation",
      staveDesc: "s₀: Line-5 Headtop sagittal plane | s₁: Laban Direct/Indirect Space polarity",
      kingM3: 97.48, kingRaw: 95.33, fezM3: 95.82, bestM3: 97.65
    },
    BharatanatyamTihai: {
      name: "Bharatanatyam · Korvai–Tihai Triple Cadence Arithmetic",
      staveDesc: "s₀: Line-2 Araimandi stance | s₁: Mudra / Tatkar Sam accent parity",
      kingM3: 96.60, kingRaw: 94.83, fezM3: 95.66, bestM3: 97.40
    },
    KrumpSession: {
      name: "South Central LA Krump Session · Zero-Cue Call-Out Canon",
      staveDesc: "s₀: LIVE/BUCK vertical level (Z) | s₁: JAB/CHEST POP ballistic strike (X)",
      kingM3: 94.79, kingRaw: 92.38, fezM3: 94.72, bestM3: 97.61
    }
  };

  const CELL_MATRIX_KING = [
    [97.19, 96.84, 95.65],
    [97.48, 97.45, 96.03],
    [95.93, 95.51, 94.99]
  ];
  const CELL_MATRIX_FEZ = [
    [96.76, 96.01, 94.30],
    [96.24, 96.83, 95.15],
    [94.03, 94.76, 93.18]
  ];
  const PAULI_GRID = [
    ["I⊗Z", "Z⊗I", "Z⊗Z"],
    ["X⊗I", "I⊗X", "X⊗X"],
    ["−X⊗Z", "−Z⊗X", "Y⊗Y"]
  ];
  // Canonical optimal classical table: [[+1,+1,+1],[+1,+1,+1],[-1,-1,+1]] fails at (2,2)!
  const CLASSICAL_TABLE_A = [
    [+1, +1, +1],
    [+1, +1, +1],
    [-1, -1, +1]
  ];
  const CLASSICAL_TABLE_B = [
    [+1, +1, +1],
    [+1, +1, +1],
    [-1, -1, -1]
  ];

  function prototypeStats(pid) {
    if (pid <= 800) {
      return {
        gen: "Gen 1 (#1–800): Naive Grid-to-Heavy-Hex SWAP Routing (7–19 SWAPs)",
        mpPred: (64.4 + ((pid * 37) % 145) * 0.1).toFixed(2),
        loopSnr: "0.002",
        note: "FAILS 88.89% classical ceiling — 21–57 extra routing CZ gates decohere Bell pairs."
      };
    }
    if (pid <= 1950) {
      const p = (pid - 800) / 1150;
      return {
        gen: "Gen 2 (#801–1,950): Hub-Gate vs. Bridge-Readout Decoupled Subgraph Pruning",
        mpPred: (86.2 + 9.6 * p).toFixed(2),
        loopSnr: (3.0 + 9.2 * p).toFixed(2),
        note: "Decoupling unmeasured degree-3 hub CZ errors from bridge readout unlocks 13 hexagons (106q on ibm_fez vs 39q!)."
      };
    }
    if (pid <= 3150) {
      const p = (pid - 1950) / 1200;
      return {
        gen: "Gen 3 (#1,951–3,150): Kempe-Chain Kőnig Δ=3 Exact 3-Layer Zero-SWAP Coloring",
        mpPred: (96.2 + 0.9 * p).toFixed(2),
        loopSnr: (15.4 + 5.8 * p).toFixed(2),
        note: "Colors all 176 Heron r2 edges in exact 3 parallel CZ layers (0 SWAPs), packing K=21 isolated stars on 151q."
      };
    }
    if (pid <= 4250) {
      const p = (pid - 3150) / 1100;
      return {
        gen: "Gen 4 (#3,151–4,250): Post-Barrier 5–7 CZ Subsystem-Local MP + XY4 DD + Twirling",
        mpPred: (97.1 + 0.35 * p).toFixed(2),
        loopSnr: (21.5 + 3.4 * p).toFixed(2),
        note: "Zero gates cross Stage A {q0,q1} ↔ Stage B {q2,q3} after barrier(); XY4 suppresses spectator ZZ drift."
      };
    }
    const p = (pid - 4250) / 877;
    return {
      gen: pid === 5127
        ? "★ WINNER Prototype #5,127 (Gen 5 Pareto Optimum — Deployed to ibm_kingston & ibm_fez!)"
        : "Gen 5 (#4,251–5,127): Schedule-Invariant Parameter('theta') ISA + Marginal M3 + Clifford REM",
      mpPred: pid === 5127 ? "99.30" : (97.6 + 1.55 * p).toFixed(2),
      loopSnr: pid === 5127 ? "36.24" : (26.0 + 9.5 * p).toFixed(2),
      note: "Bit-identical native rz/sx/cz schedule across θ ∈ {0, π/10, π/6, π/4, π/2} -> 4×10⁻⁵ cross-cryostat match!"
    };
  }

  function renderGda(randomShotNote) {
    const g = GENRE_META[genreSel.value] || GENRE_META.KrumpSession;
    const [r, c] = (cellSel.value || "2,2").split(",").map(Number);
    const pid = parseInt(protoSlider.value || "5127", 10);
    if (protoVal) protoVal.textContent = `#${pid.toLocaleString()}`;
    const pStat = prototypeStats(pid);
    const qpuKingCell = CELL_MATRIX_KING[r][c];
    const qpuFezCell = CELL_MATRIX_FEZ[r][c];
    const clA = CLASSICAL_TABLE_A[r][c];
    const clB = CLASSICAL_TABLE_B[r][c];
    const clWin = clA === clB;

    readout.textContent =
      `Pillar : ${g.name}\n` +
      `Stave  : ${g.staveDesc}\n` +
      `Prompt : Row r=${r} (Stage A prod=+1) × Col c=${c} (Stage B prod=−1) → Motif ${PAULI_GRID[r][c]}\n` +
      `         • Optimal Classical Sheet-Music : Stage A=${clA > 0 ? "+1" : "−1"}, Stage B=${clB > 0 ? "+1" : "−1"} → ${clWin ? "AGREE (8/9 = 88.89% ceiling)" : "INEVITABLE PARITY CONTRADICTION (0% on obstruction cell!)"}` +
      `\n         • Live 156q Heron r2 QPU Win    : ibm_kingston = ${qpuKingCell.toFixed(2)}% M3 (genre ${g.kingM3.toFixed(2)}% M3, ${g.kingRaw.toFixed(2)}% raw) | ibm_fez = ${qpuFezCell.toFixed(2)}% M3\n` +
      `Dyson  : ${pStat.gen} | Twin MP=${pStat.mpPred}% | 13-Hex SNR=${pStat.loopSnr}σ\n` +
      `Lesson : ${randomShotNote || pStat.note}`;
  }

  genreSel.addEventListener("change", () => renderGda());
  cellSel.addEventListener("change", () => renderGda());
  protoSlider.addEventListener("input", () => renderGda());
  if (rollBtn) {
    rollBtn.addEventListener("click", () => {
      const r = Math.floor(Math.random() * 3);
      const c = Math.floor(Math.random() * 3);
      cellSel.value = `${r},${c}`;
      const qWin = Math.random() * 100 < CELL_MATRIX_KING[r][c];
      const cWin = CLASSICAL_TABLE_A[r][c] === CLASSICAL_TABLE_B[r][c];
      renderGda(
        `LIVE TRIAL (r=${r}, c=${c}, ${PAULI_GRID[r][c]}): Heron r2 Quantum Cue → ${qWin ? "✓ SYNCHRONIZED (+1)" : "✗ Noise flip"} | Best Classical Lookup → ${cWin ? "✓ Matched" : "✗ PARITY CRASH (Stage A=+1 vs Stage B=−1)!"}`
      );
    });
  }
  renderGda();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigationUX();
  initPreprintAndModals();
  initBlochSphere();
  initLkqMapper();
  initBeneshSightReader();
  initDiscopyStepper();
  initQPictActiasStudio();
  initGlobalDanceAdvantageStudio();
  initKrumpRobotTimeline();
  initWorldModels();
  initWorldModelCharts();
  initBenchmarkCharts();
  initKnowledgeGraph();
  initBibtexAndCopy();
});
