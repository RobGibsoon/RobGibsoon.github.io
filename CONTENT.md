# Site copy (draft v2)

Source of truth for all visible text. Gets ported 1:1 into `content/en.js`.
Facts come from the CV and project notes only. Open items are marked `TODO:`.
Rule for numbers: every figure below appears in the CV or the notes. Nothing is rounded up.

---

## 1. Hero

- **Name:** Robin Gibson
- **Eyebrow:** MSc Computer Science, ETH Zurich
- **Headline (positioning):** I build machine learning that works in the real world.
- **Subline:** ETH Zurich computer scientist. From medical imaging research to cloud systems that hold their latency budget.
- **Buttons:**
  - Download CV → `assets/Robin_CV.pdf`
  - LinkedIn → `https://linkedin.com/in/robin-gibson-281719226`
  - GitHub → `https://github.com/RobGibsoon`
- **Email link text:** Email me *(address assembled in JS, never written here)*
- **Status line (small, under buttons):** Open to ML / AI engineering roles from January 2027 · Zurich

> Note: CLAUDE.md's positioning says "production-grade cloud systems". Your cloud work was a course project on a real GKE cluster, and your production experience is the Meier full-stack job. I softened it to "cloud systems that hold their latency budget" so nobody can catch an overclaim in an interview. Change it back if you disagree.

---

## 2. Highlights strip

| Big | Small |
|---|---|
| **MSc ETH Zurich** | Computer Science, Machine Intelligence major. Completed 2026. |
| **+41%** | LLM training throughput with FP8 at 8B parameters, on the Alps supercomputer |
| **1.5 years** | Part-time full-stack engineering alongside studies |
| **1st place** | University of Bern Software Engineering Contest |

Alternative for slot 2, if you'd rather lead with the thesis: **7.40 → 6.78** · error on rare heart-function cases, cut with synthetic ultrasound data.

---

## 3. About

**Heading:** Why tech

**DRAFT. Please rewrite it in your own words** (69 words):

> I got into computer science because building things that work is fun. That part hasn't changed. The stakes have. I started with web platforms and graph classifiers in Bern, then moved into machine learning at ETH, much of it for medicine. There I learned that a model can look good on average and still fail the patients it sees least. I want to build ML that holds up there.

TODO: you confirm or replace this. Everything past "fun" is my inference from your CV, not something you said.

---

## 4. Featured projects

**Section heading:** Featured work
**Intro:** Three projects. Problem, what I did, what it changed.

### 4.1 Synthetic heart ultrasounds for children

- **Slug:** `pediatric-echo-synthesis`
- **Label:** MSc thesis · ETH Zurich · Feb – Aug 2026 · Solo
- **Hook:** I taught a video-generation model to synthesise children's heart ultrasounds. It made AI heart-function estimates better on the cases it handled worst.
- **Problem:** Paediatric heart-ultrasound datasets are small, and some heart-function ranges barely appear in them. Models trained on that data estimate those patients poorly. Earlier work claimed synthetic data "matches real", but it judged that with a pooled metric that hid weak performance on rare cases.
- **What I did:** I adapted the EchoFlow latent flow-matching framework to children: I added age conditioning and fine-tuned it on paediatric data. Then I designed a fairer test, error averaged across six heart-function bins (Macro-MAE) with paired bootstrap testing, and checked whether the synthetic videos helped a downstream model.
- **Result:** Adding synthetic videos to the real training data cut Macro-MAE from **7.40 to 6.78**, a statistically significant gain, without hurting overall accuracy.
- **Sticker (on image):** 7.40 → 6.78 · Macro-MAE on rare heart-function cases
- **Tags:** PyTorch · Video generation · Flow matching · Medical imaging · Python
- **Link:** none (no public repo)
- **Image:** `_source/images/MSc/MSc Overview.png` → convert to `assets/img/projects/pediatric-echo-synthesis.webp`
  - Alt text: "Diagram of the synthesis pipeline and the distribution of heart-function values in the training data."
  - `echocardiogram.png` (found online) is **not used**. We don't know its licence, and a real echo next to "no clinical images" sends a mixed message. The overview diagram is enough. If you want an echo-style visual, a hand-drawn sketch in the diagram style is the safe option.

### 4.2 From surgeons' narration to AI training data

- **Slug:** `surgical-vqa-dataset-pipeline`
- **Label:** Semester project · ETH Zurich & Balgrist University Hospital · Sep – Oct 2025 · Solo
- **Hook:** A pipeline that turns narrated surgery videos into timestamped, translated and enriched text, the raw material for a surgical question-answering AI.
- **Problem:** Surgical experts are scarce and overloaded, but students depend on them to learn procedures. An AI that answers questions about surgical video could help, but training one needs video-text datasets that don't exist yet for this kind of surgery.
- **What I did:** Supervised by researchers at Balgrist and ETH, I built a four-stage Python pipeline: synchronisation, speech recognition, German→English translation, and text enrichment. I estimated what it would cost to scale, ran an evaluation scored by a surgeon at every stage, and presented the findings to both groups.
- **Result:** In a first expert evaluation (15 segments), transcription scored **3.67 / 4** for correctness. OPUS-MT beat NLLB on preserving meaning (**3.53 vs 3.07** out of 4). This is an exploratory result that fixed the pipeline design, not a production benchmark.
- **Tags:** Python · WhisperX · OPUS-MT / NLLB · MedGemma · Medical NLP
- **Link:** none
- **Image:** `_source/images/sketches/surgical-vqa-dataset-pipeline.png` → `assets/img/projects/surgical-vqa-dataset-pipeline.webp` (+ `-wide`). No sticker: the sketch already shows 3.67 / 4.
- TODO: scaling-cost figure. Your answer was cut off ("The scaling cost is …"). Left out of the result line until you add it.

### 4.3 Sharing a cloud cluster without breaking latency

- **Slug:** `cloud-scheduling-policy`
- **Label:** Course project · ETH Zurich, Cloud Computing Architecture · Feb – May 2025 · Team of 3
- **Hook:** A Kubernetes scheduling policy that runs a latency-critical cache next to batch jobs on the same cluster and keeps its latency promise.
- **Problem:** To save money, clusters run latency-sensitive services and batch jobs on the same machines. Batch jobs can starve the service of CPU and blow its latency budget.
- **What I did:** I owned the scheduling policy: which jobs run on which nodes and cores, next to the cache, and why. I measured its latency-SLO compliance and runtime on Google Cloud, then iterated on the allocation.
- **Result:** Seven batch jobs ran alongside the cache with **0% SLO violations** (p95 latency never over 1 ms). My iterations cut total completion time **by 20%, from 207 s to 166 s** (mean of 3 runs each).
- **Sticker (on image):** −20% · Batch completion time, 0% latency-SLO violations
- **Tags:** Kubernetes · Google Cloud · Docker · Linux cgroups / taskset · Benchmarking
- **Link:** none
- **Image:** simple sketch of the node/job allocation concept. Placeholder until then.

> The ChatGPT comparison (an allocation that took over 5 minutes) is left out on purpose. Per your notes it's an anecdote, not a benchmark. Easy to add as a footnote if you want it.

---

## 5. More projects

**Section heading:** More projects
**Intro:** Course work, theses and team builds.

Each card: title · label · hook · 1–2 lines of what I did / result · tags · link.

### 5.1 FP8 training on a supercomputer
- **Slug:** `fp8-llm-training-throughput`
- **Label:** Course project · ETH Zurich, Large-Scale AI Engineering · May 2026 · Team of 4
- **Hook:** Does FP8 actually make LLM training faster? Yes, but only for big enough models.
- **Problem:** LLM training is billed by the GPU-hour. FP8 promises up to 2× the speed of BF16 in theory, but nobody on the team knew at which model sizes that holds, or whether it costs quality.
- **What I did:** I owned the FP8 track. I implemented and ran Megatron-LM experiments for GPT models from 125M to 8B parameters on 4–32 NVIDIA GH200 GPUs on CSCS's Alps, and co-wrote the FP8 analysis.
- **Result:** **+41% throughput** over BF16 at 8B parameters, and lower validation loss within a fixed 2.5-hour budget (**2.08 vs 2.22**). No gain below ~3B, where quantisation overhead eats the speedup.
- **Tags:** PyTorch · Megatron-LM · FP8 / mixed precision · Distributed training · GPU performance
- **Link:** GitHub → `https://github.com/RobGibsoon/lsaie-ss26-gipfelsturm`

> Note: your notes' hook says FP8 "cuts training cost by up to 41%". That's not the same claim. +41% throughput means about 29% less GPU time for the same work. I used the throughput number, which is what you measured.

### 5.2 Classifying molecules with topological embeddings
- **Slug:** `graph-topological-embeddings`
- **Label:** BSc thesis · University of Bern · Feb – Jun 2023 · Solo
- **Hook:** Turning molecule graphs into compact feature vectors: as accurate as graph-distance methods, at a fraction of the compute.
- **Problem:** Classifying graphs directly is accurate but slow. Turning them into feature vectors is fast but usually loses structure.
- **What I did:** I designed an embedding from 17 descriptors (14 topological, 3 label-based). I benchmarked it against graph-edit-distance and graph-convolutional-network baselines across 8 chemical datasets, 3 classifiers and 2 feature-selection methods.
- **Result:** With k-NN and SVM, it matched or significantly beat the graph-distance reference (e.g. **97.4% vs 86.8%** on MUTAG) and computed embeddings up to **~278× faster** on the largest dataset. Paired with a neural-network classifier, it underperformed.
- **Tags:** Graph learning · Feature engineering · k-NN / SVM · Python · Statistical testing
- **Link:** none

### 5.3 Tweet sentiment with BERTweet
- **Slug:** `tweet-sentiment-bertweet`
- **Label:** Course project · ETH Zurich, Computational Intelligence Lab · Spring 2024 · Team of 4
- **Hook:** Classifying 2.5M tweets as positive or negative, and testing whether more languages or sarcasm detection push accuracy further.
- **Problem:** A course Kaggle competition: a balanced set of 2.5M tweets, ranked on leaderboard accuracy.
- **What I did:** I built the baselines (bag-of-words, GloVe, CNN), co-built the BERTweet model with a teammate, and designed a multilingual ensemble that translated tweets to French and German.
- **Result:** BERTweet reached **90.02% on the Kaggle leaderboard**. A teammate's sarcasm-aware model nudged it to 90.12% (Kaggle). My multilingual ensemble scored 88.80%, below baseline. More data isn't always better data.
- **Tags:** Python · PyTorch · Transformers · BERTweet · NLP
- **Link:** none

> Consistency note: the CV quotes 90.5% (validation split). The site quotes Kaggle throughout and says so. A recruiter comparing the two will see different numbers. Consider adding "(validation)" to the CV line.

### 5.4 Assertions for a visual programming language
- **Slug:** `algot-assertions`
- **Label:** Course project · ETH Zurich, Automated Software Testing · Apr – May 2024 · Team of 2
- **Hook:** Runtime assertions for Algot, a visual programming language, with instant, readable error feedback.
- **Problem:** Algot programs are graphs, and there was no way to check program state while they ran. That made testing and debugging hard.
- **What I did:** We designed the feature together. I implemented it in Algot.
- **Result:** A working assertion block that halts execution and shows an AssertionError pop-up naming the failed condition and its inputs.
- **Tags:** Language design · Debugging tools · Visual programming
- **Link:** About Algot → `https://algot.org/` *(link text makes clear it's the language's site, not my code)*

### 5.5 Campus marketplace & Q&A platform
- **Slug:** `campus-marketplace-platform`
- **Label:** Course project · University of Bern, Intro to Software Engineering · 2021 · Team of 6
- **Hook:** A full-stack web app that combines a student Q&A board with photo posts and an online shop. It won first place.
- **Problem:** A team course project, judged by a jury of internal and external experts against every other team in the course.
- **What I did:** I worked across the full stack, owned the shop and checkout section, and contributed to Q&A and posting.
- **Result:** **1st place** in the Software Engineering Contest. The jury called it a "robust and complete web application". Prize: CHF 1,200 and a personal recommendation letter from Prof. Dr. Oscar Nierstrasz.
- **Tags:** Angular · TypeScript · Express · HTML / CSS
- **Link:** none

---

## 6. Experience

**Section heading:** Experience
**Intro:** Shipping software since 2022.

Timeline, newest first. Work and education as two tracks, or one list with a small type tag (layout decision later).

**Work**
- **Full-Stack Software Engineer**, Meier Planungsdienste GmbH · Jun 2023 – Nov 2024 · Part-time alongside studies
  Built backend and frontend features for a construction-site data platform: authentication, database schemas, audit logging and status notifications. *Python · SQL · TypeScript · React*

- **Software Engineering Intern**, BSI Business Systems Integration AG · Jun – Sep 2022
  Worked on a CRM migration for a major automotive client in an agile team. *Java · PostgreSQL · Git · Jira*

**Education**
- **MSc Computer Science**, ETH Zurich · 2023 – 2026
  Major in Machine Intelligence, minor in Data Management. Thesis: synthetic paediatric heart ultrasound.- **BSc Computer Science**, University of Bern · 2020 – 2023
  Minors in Mathematics and Neuroscience. Thesis: topological graph embeddings.
- **Swiss Matura, Economics and Law**, Kantonsschule Zug · 2013 – 2019 *(optional: drop it if the timeline feels long)*

---

## 7. Skills

**Section heading:** Toolbox

- **Machine learning:** PyTorch, Hugging Face, scikit-learn, NumPy, Pandas, LLM pipelines, Weights and Biases, evaluation design
- **Programming languages:** Python, SQL, TypeScript / JavaScript, Java, C++, Bash
- **Web & tools:** React, HTML / CSS, Git, Linux, Jira
- **Spoken languages:** English and German / Swiss German (native), French (B2)
- **Used in projects** (exposure, not claimed as everyday skills; each links to its project card):
  - Kubernetes, Google Cloud, Docker → Cloud scheduling
  - GPU clusters (CSCS Alps), Megatron-LM, distributed training → FP8 training

---

## 8. Contact footer

- **Heading:** Let's talk.
- **Links:** Email me · LinkedIn · GitHub · Download CV
- **Small print:** © 2026 Robin Gibson

---

