/* All visible English copy. Source: CONTENT.md.
   Inline markup: **bold**, *accent word* (only for big headline text). */
window.SITE_CONTENT = {
  meta: {
    lang: "en",
    title: "Robin Gibson · ML engineer, ETH Zurich",
    description:
      "ETH Zurich computer scientist who builds machine learning that works in the real world, from medical imaging research to cloud systems."
  },

  ui: {
    skipLink: "Skip to content",
    navLabel: "Main",
    homeLabel: "Robin Gibson, back to top",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    readMore: "Problem, approach",
    problem: "Problem",
    whatIDid: "What I did",
    result: "Result",
    imagePending: "Diagram coming soon"
  },

  /* Shown only in the browser's dev-tools console. */
  console: {
    greeting: "Hi, engineer 👋",
    lines: [
      "Thanks for looking under the hood.",
      "This site is plain HTML, CSS and vanilla JS: no framework, no build step.",
      "Source: https://github.com/RobGibsoon/RobGibsoon.github.io",
      "Say hi: https://linkedin.com/in/robin-gibson-281719226"
    ]
  },

  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ],

  links: {
    cv: { label: "Download CV", href: "assets/Robin_CV.pdf" },
    linkedin: { label: "LinkedIn", href: "https://linkedin.com/in/robin-gibson-281719226" },
    github: { label: "GitHub", href: "https://github.com/RobGibsoon" },
    email: { label: "Email me" }
  },

  /* Email: two base64 parts, assembled in js/main.js on first interaction.
     TODO: fill in. Empty = the "Email me" link stays hidden. */
  email: { user: "", domain: "" },

  hero: {
    eyebrow: "MSc Computer Science, ETH Zurich",
    name: "Robin Gibson",
    headline: "I build machine learning that works in the *real world*.",
    subline:
      "ETH Zurich computer scientist. From medical imaging research to cloud systems that hold their latency budget.",
    status: "Open to ML / AI engineering roles from January 2027 · Zurich",
    photoAlt: "Portrait of Robin Gibson"
  },

  highlights: {
    heading: "Highlights",
    items: [
      { big: "MSc ETH Zurich", small: "Computer Science, Major Machine Intelligence Minor Data Management." },
      { big: "1.5 years", small: "Part-time full-stack engineering alongside studies" },
      { big: "1st place", small: "University of Bern Software Engineering Contest" }
    ]
  },

  about: {
    heading: "Why tech",
    /* TODO: section hidden in index.html until Robin writes his own "why tech" (max 80 words). */
    lead: "I got into computer science because building things that work is fun. That part hasn't changed. The stakes have.",
    body: "I started with web platforms and graph classifiers in Bern, then moved into machine learning at ETH, much of it for medicine."
  },

  featured: {
    heading: "Featured work",
    intro: "Three projects. Problem, what I did, what it changed.",
    projects: [
      {
        slug: "pediatric-echo-synthesis",
        title: "Synthetic heart ultrasounds for children",
        label: "MSc thesis · ETH Zurich · Feb – Aug 2026 · Solo",
        hook: "I taught a video-generation model to synthesise children's heart ultrasounds. It made AI heart-function estimates better on the cases it handled worst.",
        problem: "Paediatric heart-ultrasound datasets are small, and some heart-function ranges barely appear in them. Models trained on that data estimate those patients poorly. Earlier work claimed synthetic data “matches real”, but it judged that with a pooled metric that hid weak performance on rare cases.",
        did: "I adapted the EchoFlow latent flow-matching framework to children: I added age conditioning and fine-tuned it on paediatric data. Then I designed a fairer test, error averaged across six heart-function bins (Macro-MAE) with paired bootstrap testing, and checked whether the synthetic videos helped a downstream model.",
        result: "Adding synthetic videos to the real training data cut Macro-MAE from **7.40 to 6.78**, a statistically significant gain, without hurting overall accuracy.",
        stat: { big: "7.40 → 6.78", small: "Macro-MAE on rare heart-function cases" },
        tags: ["PyTorch", "Video generation", "Flow matching", "Medical imaging", "Python"],
        image: "assets/img/projects/pediatric-echo-synthesis-wide.webp",
        imageAlt: "Diagram of the synthesis pipeline and the distribution of heart-function values in the training data.",
        link: null
      },
      {
        slug: "surgical-vqa-dataset-pipeline",
        title: "From surgeons' narration to AI training data",
        label: "Semester project · ETH Zurich & Balgrist University Hospital · Sep – Oct 2025 · Solo",
        hook: "A pipeline that turns narrated surgery videos into timestamped, translated and enriched text, the raw material for a surgical question-answering AI.",
        problem: "Surgical experts are scarce and overloaded, but students depend on them to learn procedures. An AI that answers questions about surgical video could help, but training one needs video-text datasets that don't exist yet for this kind of surgery.",
        did: "Supervised by researchers at Balgrist and ETH, I built a four-stage Python pipeline: synchronisation, speech recognition, German→English translation, and text enrichment. I estimated what it would cost to scale, ran an evaluation scored by a surgeon at every stage, and presented the findings to both groups.",
        result: "In a first expert evaluation (15 segments), transcription scored **3.67 / 4** for correctness. OPUS-MT beat NLLB on preserving meaning (**3.53 vs 3.07** out of 4). This is an exploratory result that fixed the pipeline design, not a production benchmark.",
        stat: null, /* the sketch already shows 3.67 / 4 */
        tags: ["Python", "Medical NLP"],
        image: "assets/img/projects/surgical-vqa-dataset-pipeline.webp",
        imageAlt: "Hand-drawn sketch of the pipeline: narrated surgery video goes through sync, transcription, German-to-English translation and enrichment into a structured text dataset. Transcription was rated 3.67 out of 4 by an expert; OPUS beat NLLB 3.53 to 3.07.",
        link: null
      },
      {
        slug: "cloud-scheduling-policy",
        title: "Sharing a cloud cluster without breaking latency",
        label: "Course project · ETH Zurich, Cloud Computing Architecture · Feb – May 2025 · Team of 3",
        hook: "A Kubernetes scheduling policy that runs a latency-critical cache next to batch jobs on the same cluster and keeps its latency promise.",
        problem: "To save money, clusters run latency-sensitive services and batch jobs on the same machines. Batch jobs can starve the service of CPU and blow its latency budget.",
        did: "I owned the scheduling policy: which jobs run on which nodes and cores, next to the cache, and why. I measured its latency-SLO compliance and runtime on Google Cloud, then iterated on the allocation.",
        result: "Seven batch jobs ran alongside the cache with **0% SLO violations** (p95 latency never over 1 ms). My iterations cut total completion time **by 20%, from 207 s to 166 s** (mean of 3 runs each).",
        stat: { big: "−20%", small: "Batch completion time, 0% latency-SLO violations" },
        tags: ["Kubernetes", "Google Cloud", "Docker", "Benchmarking", "Python"],
        image: null,
        imageAlt: "",
        link: null
      }
    ]
  },

  more: {
    heading: "More projects",
    intro: "Course work, theses and team builds.",
    projects: [
      {
        slug: "fp8-llm-training-throughput",
        title: "FP8 training on a supercomputer",
        label: "Course project · ETH Zurich, Large-Scale AI Engineering · May 2026 · Team of 4",
        hook: "Does FP8 actually make LLM training faster? Yes, but only for big enough models.",
        problem: "LLM training is billed by the GPU-hour. FP8 promises up to 2× the speed of BF16 in theory, but nobody on the team knew at which model sizes that holds, or whether it costs quality.",
        did: "I owned the FP8 track. I implemented and ran Megatron-LM experiments for GPT models from 125M to 8B parameters on 4–32 NVIDIA GH200 GPUs on CSCS's Alps, and co-wrote the FP8 analysis.",
        result: "**+41% throughput** over BF16 at 8B parameters, and lower validation loss within a fixed 2.5-hour budget (**2.08 vs 2.22**). No gain below ~3B, where quantisation overhead eats the speedup.",
        tags: ["PyTorch", "Megatron-LM", "FP8 / mixed precision", "Distributed training", "GPU performance"],
        link: { label: "Code on GitHub", href: "https://github.com/RobGibsoon/lsaie-ss26-gipfelsturm" }
      },
      {
        slug: "graph-topological-embeddings",
        title: "Classifying molecules with topological embeddings",
        label: "BSc thesis · University of Bern · Feb – Jun 2023 · Solo",
        hook: "Turning molecule graphs into compact feature vectors: as accurate as graph-distance methods, at a fraction of the compute.",
        problem: "Classifying graphs directly is accurate but slow. Turning them into feature vectors is fast but usually loses structure.",
        did: "I designed an embedding from 17 descriptors (14 topological, 3 label-based). I benchmarked it against graph-edit-distance and graph-convolutional-network baselines across 8 chemical datasets, 3 classifiers and 2 feature-selection methods.",
        result: "With k-NN and SVM, it matched or significantly beat the graph-distance reference (e.g. **97.4% vs 86.8%** on MUTAG) and computed embeddings up to **~278× faster** on the largest dataset. Paired with a neural-network classifier, it underperformed.",
        tags: ["Graph learning", "Feature engineering", "k-NN / SVM", "Python", "Statistical testing"],
        link: null
      },
      {
        slug: "tweet-sentiment-bertweet",
        title: "Tweet sentiment with BERTweet",
        label: "Course project · ETH Zurich, Computational Intelligence Lab · Spring 2024 · Team of 4",
        hook: "Classifying 2.5M tweets as positive or negative, and testing whether more languages or sarcasm detection push accuracy further.",
        problem: "A course Kaggle competition: a balanced set of 2.5M tweets, ranked on leaderboard accuracy.",
        did: "I built the baselines (bag-of-words, GloVe, CNN), co-built the BERTweet model with a teammate, and designed a multilingual ensemble that translated tweets to French and German.",
        result: "BERTweet reached **90.02% on the Kaggle leaderboard**. A teammate's sarcasm-aware model nudged it to 90.12% (Kaggle). My multilingual ensemble scored 88.80%, below baseline. More data isn't always better data.",
        tags: ["Python", "PyTorch", "Transformers", "BERTweet", "NLP"],
        link: null
      },
      {
        slug: "algot-assertions",
        title: "Assertions for a visual programming language",
        label: "Course project · ETH Zurich, Automated Software Testing · Apr – May 2024 · Team of 2",
        hook: "Runtime assertions for Algot, a visual programming language, with instant, readable error feedback.",
        problem: "Algot programs are graphs, and there was no way to check program state while they ran. That made testing and debugging hard.",
        did: "We designed the feature together. I implemented it in Algot.",
        result: "A working assertion block that halts execution and shows an AssertionError pop-up naming the failed condition and its inputs.",
        tags: ["Language design", "Debugging tools", "Visual programming"],
        link: { label: "About Algot", href: "https://algot.org/" }
      },
      {
        slug: "campus-marketplace-platform",
        title: "Campus marketplace & Q&A platform",
        label: "Course project · University of Bern, Intro to Software Engineering · 2021 · Team of 6",
        hook: "A full-stack web app that combines a student Q&A board with photo posts and an online shop. It won first place.",
        problem: "A team course project, judged by a jury of internal and external experts against every other team in the course.",
        did: "I worked across the full stack, owned the shop and checkout section, and contributed to Q&A and posting.",
        result: "**1st place** in the Software Engineering Contest. The jury called it a “robust and complete web application”. Prize: CHF 1,200 and a personal recommendation letter from Prof. Dr. Oscar Nierstrasz.",
        tags: ["Angular", "TypeScript", "HTML / CSS"],
        link: null
      }
    ]
  },

  experience: {
    heading: "Experience",
    // intro: "Shipping software since 2022.",
    groups: [
      {
        label: "Work",
        items: [
          {
            role: "Full-Stack Software Engineer",
            org: "Meier Planungsdienste GmbH",
            dates: "Jun 2023 – Nov 2024",
            note: "Part-time alongside studies",
            desc: "Built backend and frontend features for a construction-site data platform: authentication, database schemas, audit logging and status notifications.",
            tags: ["Python", "SQL", "TypeScript", "React"]
          },
          {
            role: "Software Engineering Intern",
            org: "BSI Business Systems Integration AG",
            dates: "Jun – Sep 2022",
            note: "",
            desc: "Worked on a CRM migration for a major automotive client in an agile team.",
            tags: ["Java", "PostgreSQL", "Git", "Jira"]
          }
        ]
      },
      {
        label: "Education",
        items: [
          {
            role: "MSc Computer Science",
            org: "ETH Zurich",
            dates: "2023 – 2026",
            note: "",
            desc: "Major in Machine Intelligence, minor in Data Management. Thesis: synthetic paediatric heart ultrasound.",
            tags: []
          },
          {
            role: "BSc Computer Science",
            org: "University of Bern",
            dates: "2020 – 2023",
            note: "",
            desc: "Minors in Mathematics and Neuroscience. Thesis: topological graph embeddings.",
            tags: []
          },
          {
            role: "Swiss Matura, Economics and Law",
            org: "Kantonsschule Zug",
            dates: "2013 – 2019",
            note: "",
            desc: "",
            tags: []
          }
        ]
      }
    ]
  },

  skills: {
    heading: "Toolbox",
    groups: [
      { label: "Machine learning", items: ["PyTorch", "Hugging Face", "scikit-learn", "NumPy", "Pandas", "LLM pipelines", "Weights and Biases", "Evaluation design"] },
      { label: "Programming languages", items: ["Python", "SQL", "TypeScript / JavaScript", "Java", "C++", "Bash"] },
      { label: "Web & tools", items: ["React", "HTML / CSS", "Git", "Linux", "Jira"] },
      { label: "Spoken languages", items: ["English (native)", "German / Swiss German (native)", "French (B2)"] }
    ],
    /* Tools used in one project, not claimed as everyday skills. Each links to its project card. */
    usedIn: {
      label: "Used in projects",
      entries: [
        { items: ["Kubernetes", "Google Cloud", "Docker"], project: "Cloud scheduling", href: "#cloud-scheduling-policy" },
        { items: ["GPU clusters (CSCS Alps)", "Megatron-LM", "Distributed training"], project: "FP8 training", href: "#fp8-llm-training-throughput" }
      ]
    }
  },

  contact: {
    heading: "Let's talk.",
    smallPrint: "© 2026 Robin Gibson"
  }
};
