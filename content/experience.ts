import type { PContent, ScoreCard, Badge } from "./projects";

export interface Experience {
  slug: string;
  stageLabel: string;
  sceneType: "sky" | "cave";
  org: string;
  title: string;
  dates: string;
  summary: string;
  bullets: string[];
  scoreLabel: string;
  detailEyebrow: string;
  detailH1: string;
  detailH1Acc: string;
  tagline: string;
  datesFull: string;
  badges: Badge[];
  sections: { num: string; title: string; content: PContent[] }[];
  footerMeta: string;
  backHash: string;
  breadcrumb: { world: string; cur: string };
}

export const experiences: Experience[] = [
  {
    slug: "geospatial-ra",
    stageLabel: "STAGE 2-1",
    sceneType: "sky",
    org: "SAN JOSÉ STATE UNIVERSITY · SCHOOL OF PLANNING",
    title: "Geospatial Data Engineering — Research Assistant",
    dates: "OCT 2025 → PRESENT",
    summary:
      "Building reproducible geospatial datasets and cleaning pipelines for transportation planning research.",
    bullets: [
      "Designed validation pass that reached 94% accuracy on 140,399 records",
      "Automated ingestion + dedup across 50+ source feeds",
      "Owns the spatial-join + reverse-geocoding stack",
    ],
    scoreLabel: "×1.4M",
    detailEyebrow: "STAGE 2-1 · RESEARCH ASSISTANT",
    detailH1: "Geospatial Data\n",
    detailH1Acc: "Engineering",
    tagline:
      "Research Assistant to Prof. Marcel Moran in SJSU's School of Planning, Policy & Environmental Studies. Building national-scale geospatial datasets for transportation research — second author on the resulting paper.",
    datesFull: "OCT 2025 → PRESENT · SJSU · SAN JOSE, CA",
    badges: [
      { label: "SJSU · SPPE", color: "green" },
      { label: "Prof. Marcel Moran", color: "red" },
      { label: "2nd Author", color: "blue" },
    ],
    sections: [
      {
        num: "01",
        title: "What I Did",
        content: [
          {
            type: "p",
            html: "I joined the lab to solve a specific problem: a national study on drive-thru-induced traffic patterns needed a dataset that didn't exist. The lab had the research questions, the modeling expertise, and the publication pipeline — but no clean POI data at the scale and accuracy the paper required. That became my work.",
          },
          {
            type: "p",
            html: "Day-to-day, I own the full data pipeline — from initial OpenStreetMap queries, through tag reconciliation and spatial deduplication, into the validation harness that audits random-sampled records against ground truth. I meet weekly with Prof. Moran to triage edge cases (border counties, chain-brand inconsistencies, tagging drift), prioritize the next week's filter tuning, and review validation-sample results. The dataset now spans <strong>3,000+ US counties</strong>, holds <strong>140,399 validated records</strong>, and has directly shaped two sections of our working paper.",
          },
          {
            type: "p",
            html: "I also built the internal tooling the lab uses to audit records: a lightweight browser-based labeler that lets research collaborators click through candidate locations without touching Python. That tool turned a roughly three-week validation cycle into three days and is now standard in the lab's workflow.",
          },
        ],
      },
      {
        num: "02",
        title: "Impact",
        content: [
          {
            type: "scoreboard",
            cards: [
              { value: "140,399", label: "RECORDS\nPRODUCED" },
              { value: "94%", label: "VALIDATION\nACCURACY", valueColor: "green" },
              { value: "+40%", label: "PRECISION\nIMPROVEMENT", valueColor: "red" },
              { value: "3,000+", label: "US COUNTIES\nCOVERED" },
              { value: "2ND", label: "AUTHOR ON\nRESEARCH PAPER", valueColor: "green" },
              { value: "−85%", label: "VALIDATION\nCYCLE TIME" },
            ] as ScoreCard[],
          },
          {
            type: "callout",
            label: "► OUTCOME",
            text: "A publication-grade dataset, a validation harness the lab reuses, and co-authorship on the paper it supports.",
          },
        ],
      },
      {
        num: "03",
        title: "Technologies Used",
        content: [
          {
            type: "p",
            html: '<div class="pu-grid"><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">Python 3.11</div></div><div class="pu-card green"><div class="pu-dot"></div><div class="pu-t">OSMnx</div></div><div class="pu-card blue"><div class="pu-dot"></div><div class="pu-t">GeoPandas</div></div><div class="pu-card red"><div class="pu-dot"></div><div class="pu-t">PostGIS</div></div><div class="pu-card green"><div class="pu-dot"></div><div class="pu-t">DuckDB</div></div><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">Shapely</div></div><div class="pu-card blue"><div class="pu-dot"></div><div class="pu-t">OpenStreetMap</div></div><div class="pu-card red"><div class="pu-dot"></div><div class="pu-t">R-tree Index</div></div><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">Jupyter</div></div></div>',
          },
        ],
      },
      {
        num: "04",
        title: "Key Takeaways",
        content: [
          {
            type: "takes",
            items: [
              {
                num: "01",
                title: "► RESEARCH DATA WORK IS REAL ENGINEERING",
                body: "Building a dataset to publication standards — reproducible, versioned, validated — uses the same rigor as shipping a backend service. The difference is peer reviewers instead of oncall.",
              },
              {
                num: "02",
                title: "► TOOLS COMPOUND",
                body: "The browser-based labeler was two days of work and unlocked weeks of downstream productivity. Internal tooling is almost always underinvested.",
              },
              {
                num: "03",
                title: "► ADVISORS ARE PROCESS, NOT JUST DIRECTION",
                body: "Weekly triages with Prof. Moran taught me how research problems get framed, narrowed, and turned into tractable engineering subproblems. That skill transfers.",
              },
              {
                num: "04",
                title: "► OWN A FULL VERTICAL",
                body: "From raw OSM query all the way to the figure in the paper — owning the full slice let me see exactly how engineering choices shaped research findings. I'll want that end-to-end ownership in future roles.",
              },
            ],
          },
        ],
      },
    ],
    footerMeta: "STAGE 2-1 · SJSU 2025",
    backHash: "experience",
    breadcrumb: { world: "WORLD 2", cur: "STAGE 2-1 · GEO RA" },
  },
  {
    slug: "nlp-ra",
    stageLabel: "STAGE 2-2",
    sceneType: "cave",
    org: "SAN JOSÉ STATE UNIVERSITY · MARKETING & BUSINESS ANALYTICS",
    title: "NLP & Text Mining — Research Assistant",
    dates: "NOV 2025 → JAN 2026",
    summary:
      "Topic modeling, sentiment, and embedding pipelines on consumer-review corpora for marketing analytics research.",
    bullets: [
      "Wired BERTopic + sentence-transformers stack into the lab's notebook env",
      "Built reusable preprocessing pipeline used across three studies",
      "Documented evaluation harness for downstream researchers",
    ],
    scoreLabel: "×980K",
    detailEyebrow: "STAGE 2-2 · RESEARCH ASSISTANT",
    detailH1: "NLP & Large-Scale\n",
    detailH1Acc: "Text Mining",
    tagline:
      "Research Assistant to Dr. Mithila Guha in the SJSU Department of Marketing & Business Analytics. Built the department's topic-modeling and sentiment pipeline over a 165,770-row corpus spanning 2020–2025.",
    datesFull: "NOV 2025 → JAN 2026 · SJSU · SAN JOSE, CA",
    badges: [
      { label: "SJSU · Marketing & BA", color: "green" },
      { label: "Dr. Mithila Guha", color: "red" },
      { label: "165,770 Rows", color: "blue" },
    ],
    sections: [
      {
        num: "01",
        title: "What I Did",
        content: [
          {
            type: "p",
            html: "The lab was sitting on a <strong>165,770-row</strong> corpus of consumer reviews spanning 2020 to 2025 — five years of text that nobody had the tooling to mine at scale. Prior workflow: manual coding in Excel, weeks per study, inconsistent across researchers. My mandate was to replace that with a reproducible NLP pipeline the department could run for any new study.",
          },
          {
            type: "p",
            html: "I designed and shipped a three-stage pipeline: (1) preprocessing — deduplication, language filtering, normalized tokenization, configurable stop-word sets; (2) topic modeling via BERTopic over sentence-transformer embeddings, with cluster-size and coherence-score tuning baked into the run config; (3) document- and aspect-level sentiment via a fine-tuned RoBERTa head, with per-topic sentiment rollups that surface emerging themes over time.",
          },
          {
            type: "p",
            html: "Everything ships as reusable notebooks plus a small CLI. A new researcher can point the CLI at a CSV, specify a date column, and get back topic assignments, sentiment labels, and a trend report — end-to-end — in under an hour. The previous workflow took roughly six weeks. On the internal benchmark corpus it now completes in <strong>about three days</strong>, including human review of topic labels.",
          },
        ],
      },
      {
        num: "02",
        title: "Impact",
        content: [
          {
            type: "scoreboard",
            cards: [
              { value: "165,770", label: "ROW\nCORPUS" },
              { value: "6→3", label: "WEEKS → DAYS\nPIPELINE", valueColor: "green" },
              { value: "5 YRS", label: "TEMPORAL\nCOVERAGE", valueColor: "red" },
              { value: "3", label: "DOWNSTREAM\nSTUDIES" },
              { value: "1", label: "REUSABLE\nCLI SHIPPED", valueColor: "green" },
              { value: "∞", label: "SPREADSHEETS\nDELETED" },
            ] as ScoreCard[],
          },
          {
            type: "callout",
            label: "► OUTCOME",
            text: "The department's first standardized NLP pipeline — now the default entry point for any text-mining study the lab takes on.",
          },
        ],
      },
      {
        num: "03",
        title: "Technologies Used",
        content: [
          {
            type: "p",
            html: '<div class="pu-grid"><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">Python 3.11</div></div><div class="pu-card red"><div class="pu-dot"></div><div class="pu-t">BERTopic</div></div><div class="pu-card blue"><div class="pu-dot"></div><div class="pu-t">sentence-transformers</div></div><div class="pu-card green"><div class="pu-dot"></div><div class="pu-t">RoBERTa</div></div><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">HuggingFace</div></div><div class="pu-card blue"><div class="pu-dot"></div><div class="pu-t">UMAP + HDBSCAN</div></div><div class="pu-card red"><div class="pu-dot"></div><div class="pu-t">spaCy</div></div><div class="pu-card"><div class="pu-dot"></div><div class="pu-t">pandas</div></div><div class="pu-card green"><div class="pu-dot"></div><div class="pu-t">Typer CLI</div></div></div>',
          },
        ],
      },
      {
        num: "04",
        title: "Key Takeaways",
        content: [
          {
            type: "takes",
            items: [
              {
                num: "01",
                title: "► PIPELINES ARE FORCE MULTIPLIERS",
                body: "A one-hour repeatable pipeline changes the kinds of questions a lab can ask. The researchers didn't just do the same studies faster — they ran studies they wouldn't have attempted before.",
              },
              {
                num: "02",
                title: "► DOMAIN EXPERTS BEAT HYPERPARAMETERS",
                body: "Default BERTopic clusters were statistically coherent and practically useless. The lift came from bringing the domain experts in to label topics and re-seed stop-words — a step no auto-tuner replaces.",
              },
              {
                num: "03",
                title: "► CLIS BEAT NOTEBOOKS FOR HANDOFF",
                body: "Researchers don't want to edit a notebook cell. A two-flag CLI gets adoption; a beautifully-commented notebook collects dust.",
              },
              {
                num: "04",
                title: "► WRITING CROSSES DISCIPLINES",
                body: "A marketing-analytics lab communicates very differently than an engineering one. Learning to frame model output in terms of research hypotheses — not F1 scores — is a skill I'll keep.",
              },
            ],
          },
        ],
      },
    ],
    footerMeta: "STAGE 2-2 · SJSU 2025–2026",
    backHash: "experience",
    breadcrumb: { world: "WORLD 2", cur: "STAGE 2-2 · NLP RA" },
  },
];
