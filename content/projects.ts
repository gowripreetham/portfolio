export interface ProjectStat {
  value: string;
  label: string;
}

export interface Badge {
  label: string;
  color?: "red" | "green" | "blue" | "default";
}

export interface FlowNode {
  label: string;
  variant?: "hi" | "re" | "default";
}

export type FlowItem = FlowNode | { arrow: true };

export interface ScoreCard {
  value: string;
  label: string;
  valueColor?: "red" | "green" | "default";
}

export interface Take {
  num: string;
  title: string;
  body: string;
}

export interface Callout {
  label: string;
  text: string;
}

export interface PSection {
  num: string;
  title: string;
  content: PContent[];
}

export type PContent =
  | { type: "p"; html: string }
  | { type: "h3"; text: string }
  | { type: "flow"; nodes: FlowItem[] }
  | { type: "scoreboard"; cards: ScoreCard[] }
  | { type: "callout"; label: string; text: string }
  | { type: "takes"; items: Take[] };

export interface Project {
  slug: string;
  cartLabel: string;
  cartSub: string;
  screenType: "rag" | "bench" | "geo";
  title: string;
  description: string;
  cardStats: ProjectStat[];
  tags: string[];
  detailEyebrow: string;
  detailH1: string;
  detailH1Acc?: string;
  detailH1AccSuffix?: string;
  tagline: string;
  badges: Badge[];
  githubUrl: string;
  sections: PSection[];
  footerMeta: string;
  backHash: string;
  breadcrumb: { world: string; cur: string };
}

export const projects: Project[] = [
  {
    slug: "rag-system",
    cartLabel: "CART 01",
    cartSub: "RETRIEVAL ENGINE",
    screenType: "rag",
    title: "Production RAG System",
    description:
      "End-to-end retrieval-augmented generation pipeline with reranking, query expansion, and offline RAGAS evaluation. Took accuracy from 6.5 to 8.8/10 across the eval set.",
    cardStats: [
      { value: "6.5→8.8", label: "Accuracy" },
      { value: "0.95", label: "Faithfulness" },
      { value: "+35%", label: "Recall@5" },
    ],
    tags: ["Python", "ChromaDB", "RAGAS", "Cross-Encoder"],
    detailEyebrow: "CART 01 · RETRIEVAL ENGINE",
    detailH1: "Production-Level ",
    detailH1Acc: "RAG",
    detailH1AccSuffix: " System",
    tagline:
      "A from-scratch retrieval-augmented generation pipeline that took answer accuracy from 6.5 to 8.8 out of 10 — built without LangChain, evaluated with RAGAS over six tuning rounds.",
    badges: [
      { label: "Python 3.11", color: "default" },
      { label: "ChromaDB", color: "red" },
      { label: "BM25 + Semantic", color: "green" },
      { label: "Cross-Encoder", color: "blue" },
      { label: "GPT-5-nano", color: "default" },
      { label: "RAGAS", color: "green" },
      { label: "unstructured.io", color: "default" },
    ],
    githubUrl:
      "https://github.com/gowripreetham/Production_Level_RAG_System",
    sections: [
      {
        num: "01",
        title: "The Problem",
        content: [
          {
            type: "p",
            html: 'Off-the-shelf RAG stacks make good demos and terrible products. Naive cosine-similarity retrieval scores tokens that look related but frequently miss the clause that actually answers the question, and the generator happily hallucinates around the gap. For an internal knowledge assistant over a ~400-page technical PDF corpus, a baseline vanilla-embedding pipeline landed at <strong>6.5/10</strong> on human-rated answer accuracy — usable as a toy, not deployable.',
          },
          {
            type: "p",
            html: "The goal: get to something I'd trust to put in front of a non-expert user. That meant faithfulness above 0.9, context precision above 0.95, and a reproducible evaluation harness so every change could be justified with numbers.",
          },
        ],
      },
      {
        num: "02",
        title: "How I Built It",
        content: [
          { type: "h3", text: "► Architecture" },
          {
            type: "flow",
            nodes: [
              { label: "PDF" },
              { arrow: true },
              { label: "chunk_by_title" },
              { arrow: true },
              { label: "ChromaDB", variant: "hi" },
              { arrow: true },
              { label: "BM25 + Semantic" },
              { arrow: true },
              { label: "RRF" },
              { arrow: true },
              { label: "Cross-Encoder", variant: "re" },
              { arrow: true },
              { label: "GPT-5-nano", variant: "hi" },
            ],
          },
          { type: "h3", text: "► Ingestion & Chunking" },
          {
            type: "p",
            html: "I deliberately skipped LangChain. The wrapper tax — untyped dict-passing, opaque retrievers, abstractions that break when you need to inspect a single call — wasn't worth it for a pipeline I wanted to tune aggressively. Ingestion runs through <code>unstructured.io</code>'s <code>chunk_by_title</code>, which preserves document hierarchy instead of slicing mid-section. That single choice lifted retrieval quality more than any downstream tuning did, because chunks stopped ending mid-thought.",
          },
          { type: "h3", text: "► Hybrid Retrieval + RRF" },
          {
            type: "p",
            html: "Dense retrieval (ChromaDB with a sentence-transformers embedder) and sparse retrieval (BM25 over the same chunk set) run in parallel. Their ranked lists are fused with <strong>Reciprocal Rank Fusion</strong> — no score calibration required, just rank positions. BM25 catches exact-term lookups the embedder blurs; dense catches paraphrases BM25 can't. Neither alone beat the hybrid on any of my six eval rounds.",
          },
          { type: "h3", text: "► Cross-Encoder Reranking" },
          {
            type: "p",
            html: "After RRF, the top 25 candidates pass through a cross-encoder reranker (<code>ms-marco-MiniLM</code>). Bi-encoders are fast but shallow; a cross-encoder jointly attends over query and passage and produces a far sharper relevance signal. This is where <strong>Context Precision jumped from 0.82 to 0.97</strong>.",
          },
          { type: "h3", text: "► Generation & Guardrails" },
          {
            type: "p",
            html: "The generator is GPT-5-nano with a strict system prompt: cite only from provided context, refuse when context is insufficient, and return structured JSON with <code>answer</code>, <code>citations</code>, and <code>confidence</code>. Confidence is cross-checked against cross-encoder score at serve time — mismatch flags the answer for human review.",
          },
          { type: "h3", text: "► Evaluation" },
          {
            type: "p",
            html: "Six rounds of RAGAS evaluation on a held-out 120-question golden set. Each round tuned exactly one variable (chunk size, top-k, fusion-k, reranker model, temperature, prompt). Round-by-round deltas live in the repo's eval notebook.",
          },
        ],
      },
      {
        num: "03",
        title: "Key Results",
        content: [
          {
            type: "scoreboard",
            cards: [
              { value: "6.5 → 8.8", label: "ANSWER\nACCURACY /10", valueColor: "red" },
              { value: "0.95", label: "RAGAS\nFAITHFULNESS" },
              { value: "0.97", label: "CONTEXT\nPRECISION" },
              { value: "6", label: "EVAL\nROUNDS", valueColor: "green" },
              { value: "+35%", label: "RECALL @ 5" },
              { value: "0", label: "LANGCHAIN\nDEPS", valueColor: "green" },
            ],
          },
          {
            type: "callout",
            label: "► BOTTOM LINE",
            text: "A 35% lift in Recall@5 and a 0.13 gain on Faithfulness — the difference between a demo and something I'd hand to a user.",
          },
        ],
      },
      {
        num: "04",
        title: "What I Learned",
        content: [
          {
            type: "takes",
            items: [
              {
                num: "01",
                title: "► CHUNKING IS THE WHOLE GAME",
                body: "Before reranking, before hybrid fusion, before any fancy prompt — if your chunks are bad, your system is bad. <code>chunk_by_title</code> over a naive 512-token split gave me a bigger quality lift than every downstream tweak combined.",
              },
              {
                num: "02",
                title: "► HYBRID BEATS HERO",
                body: "No single retriever I tested was best on every query class. BM25 crushed exact-lookup; dense crushed paraphrase. RRF is a one-line fusion that gets you the best of both without calibrating score distributions.",
              },
              {
                num: "03",
                title: "► FRAMEWORKS HIDE BUGS",
                body: "Skipping LangChain forced me to write every retriever, every prompt, every evaluator myself. I could point at the exact function where a regression lived. Worth the keystrokes.",
              },
              {
                num: "04",
                title: "► MEASURE BEFORE YOU TUNE",
                body: "Six RAGAS rounds each isolated one variable. Without a golden eval set I'd have been guessing. The eval harness was half the engineering effort — and the reason the improvements were real, not imagined.",
              },
            ],
          },
        ],
      },
    ],
    footerMeta: "CART 01 · 2025",
    backHash: "projects",
    breadcrumb: { world: "WORLD 3", cur: "CART 01 · RAG" },
  },
  {
    slug: "local-ai-assistant",
    cartLabel: "CART 02",
    cartSub: "LOCAL LLM BENCH",
    screenType: "bench",
    title: "Local AI Assistant",
    description:
      "Privacy-first assistant running 6 open-weight LLMs on consumer hardware. Benchmarked 911 inference runs to find the reliability/throughput sweet spot.",
    cardStats: [
      { value: "911", label: "Runs" },
      { value: "6", label: "Models" },
      { value: "100%", label: "Gemma 3 OK" },
    ],
    tags: ["Ollama", "Gemma 3", "Llama", "FastAPI"],
    detailEyebrow: "CART 02 · LOCAL LLM BENCH",
    detailH1: "Local AI ",
    detailH1Acc: "Assistant",
    detailH1AccSuffix: "\nLLM Benchmark Study",
    tagline:
      "A privacy-first assistant running six open-weight LLMs on consumer hardware — plus a 911-run reproducible benchmark that settled which quantization actually wins on reliability and throughput.",
    badges: [
      { label: "Ollama", color: "default" },
      { label: "Gemma 3", color: "red" },
      { label: "Llama 3", color: "green" },
      { label: "Phi-4 mini", color: "blue" },
      { label: "FastAPI", color: "default" },
      { label: "Q4 / Q8", color: "green" },
      { label: "Pydantic", color: "default" },
    ],
    githubUrl: "https://github.com/gowripreetham/local-ai-assistant",
    sections: [
      {
        num: "01",
        title: "The Problem",
        content: [
          {
            type: "p",
            html: "Every \"run an LLM locally\" tutorial stops after the first token streams. None tell you whether the model you just downloaded can produce reliable structured JSON, or what you give up by dropping from Q8 to Q4 quantization. I wanted to build an assistant that respected privacy (no data leaves the box) and do it with eyes open — knowing exactly which model, which quant, which temperature, was the right pick.",
          },
          {
            type: "p",
            html: "So the project became two things welded together: a working assistant, and the benchmark that justified every choice in it.",
          },
        ],
      },
      {
        num: "02",
        title: "How I Built It",
        content: [
          { type: "h3", text: "► Phase 1 — Speed Benchmark" },
          {
            type: "p",
            html: "First pass was pure throughput: tokens/sec across six models at Q4 and Q8 quantization, run on the same hardware, same prompt set, same cold-start protocol. Result: <strong>Q4 ran 67% faster than Q8</strong> on average, at a cost I hadn't measured yet. This is the data most tutorials stop at — and where most people make their model choice. It's also not enough.",
          },
          { type: "h3", text: "► Phase 2 — Structured Output Reliability" },
          {
            type: "p",
            html: "Phase 2 asked the real question: <em>does it actually work?</em> Each model got 100 identical prompts requiring a strict JSON schema (Pydantic-validated). At temperature 0: <strong>Phi-4 mini produced valid structured output 0% of the time</strong> — consistently broke the schema on nested fields. <strong>Gemma 3 hit 100%.</strong> Same prompt, same temperature, same hardware. The \"fastest\" model from Phase 1 was unusable for the actual task.",
          },
          {
            type: "callout",
            label: "► THE LESSON",
            text: "Speed benchmarks without reliability benchmarks are a trap. Phi-4 mini was 22% faster than Gemma 3 and 100% useless for structured output.",
          },
          { type: "h3", text: "► Phase 3 — Advanced 50-Prompt Benchmark" },
          {
            type: "p",
            html: "Final phase: 50 prompts spanning summarization, extraction, classification, and tool-call formatting. Each prompt ran 3× per model per quantization — <strong>911 total inference runs</strong>. Every run logged: latency, token count, schema-validity, semantic correctness. The repo ships the raw CSV — reproducibility was the whole point.",
          },
          { type: "h3", text: "► The Assistant" },
          {
            type: "p",
            html: "The assistant layer is a FastAPI server that routes requests to the locally-selected model via Ollama, applies schema validation at the boundary, and retries with a stricter system prompt on first schema failure. Gemma 3 at Q4 is the default — the data says so.",
          },
        ],
      },
      {
        num: "03",
        title: "Key Results",
        content: [
          {
            type: "scoreboard",
            cards: [
              { value: "911", label: "INFERENCE\nRUNS" },
              { value: "6", label: "MODELS\nBENCHMARKED", valueColor: "green" },
              { value: "100%", label: "GEMMA 3\nSCHEMA-VALID" },
              { value: "0%", label: "PHI-4 MINI\n@ TEMP 0", valueColor: "red" },
              { value: "+67%", label: "Q4 VS Q8\nTHROUGHPUT" },
              { value: "3", label: "BENCHMARK\nPHASES", valueColor: "green" },
            ],
          },
        ],
      },
      {
        num: "04",
        title: "What I Learned",
        content: [
          {
            type: "takes",
            items: [
              {
                num: "01",
                title: "► BENCHMARKS LIE BY OMISSION",
                body: "The most-cited local-LLM benchmarks report tokens/sec and stop. That's one dimension of a five-dimensional problem. Reliability, schema adherence, and consistency across repeated runs matter more for anything non-toy.",
              },
              {
                num: "02",
                title: "► QUANTIZATION TRADEOFFS ARE REAL BUT SMALL",
                body: "Q4 was 67% faster than Q8 and its schema-validity dropped by <2% on Gemma 3. Take the speed. On Phi-4 mini neither quant was usable — the model, not the quant, was the problem.",
              },
              {
                num: "03",
                title: "► TEMP 0 ≠ DETERMINISTIC",
                body: "Even at temperature 0, repeated runs of the same prompt on the same model drifted. Kernel scheduling, token-sampling edge cases. Anyone claiming \"deterministic inference\" hasn't run it 900 times.",
              },
              {
                num: "04",
                title: "► SHIP THE RAW DATA",
                body: "The benchmark is only as good as its reproducibility. Publishing the full CSV, prompts, and harness was more work than running the tests. It's also the only reason anyone should trust the numbers.",
              },
            ],
          },
        ],
      },
    ],
    footerMeta: "CART 02 · 2025",
    backHash: "projects",
    breadcrumb: { world: "WORLD 3", cur: "CART 02 · LOCAL LLM" },
  },
  {
    slug: "geospatial-dataset",
    cartLabel: "CART 03",
    cartSub: "GEO PIPELINE",
    screenType: "geo",
    title: "Geospatial Drive-Thru Dataset",
    description:
      "140,399-record dataset of US drive-thru locations with multi-source reconciliation, address normalization, and a 94%-accurate validation harness.",
    cardStats: [
      { value: "140K", label: "Records" },
      { value: "94%", label: "Validated" },
      { value: "50+", label: "Sources" },
    ],
    tags: ["OSMnx", "GeoPandas", "PostGIS", "DuckDB"],
    detailEyebrow: "CART 03 · GEO PIPELINE",
    detailH1: "Geospatial ",
    detailH1Acc: "Drive-Thru",
    detailH1AccSuffix: " Dataset",
    tagline:
      "A 140,399-record national dataset of US drive-thru locations, validated at 94% accuracy across 3,000+ counties — built to support peer-reviewed transportation research at SJSU.",
    badges: [
      { label: "Python", color: "default" },
      { label: "OSMnx", color: "green" },
      { label: "GeoPandas", color: "blue" },
      { label: "OpenStreetMap", color: "red" },
      { label: "PostGIS", color: "default" },
      { label: "DuckDB", color: "green" },
    ],
    githubUrl: "https://github.com/gowripreetham",
    sections: [
      {
        num: "01",
        title: "The Problem",
        content: [
          {
            type: "p",
            html: "There's no clean, national-scale dataset of US drive-thru locations — and transportation-planning research that wants to study drive-thru-induced congestion, idling emissions, or land-use patterns needs one. Commercial POI datasets are either paywalled, stale, or tagged so inconsistently that a \"drive-thru\" in one vendor's feed is a \"fast-food restaurant\" in another's. My job on this RA project was to build the dataset that didn't exist, at national scale, at publication-grade accuracy.",
          },
          {
            type: "p",
            html: "Coverage target: all 50 states, 3,000+ counties. Validation target: ≥90% accuracy on a manually-audited sample. Outputs feed a working paper with Prof. Marcel Moran, on which I'm listed as second author.",
          },
        ],
      },
      {
        num: "02",
        title: "How I Built It",
        content: [
          { type: "h3", text: "► Source Selection & Reconciliation" },
          {
            type: "p",
            html: "Primary source: OpenStreetMap, queried through OSMnx with custom tag filters. OSM is noisy but open and reasonably recent. The reconciliation layer pulls candidate locations across three tag categories (<code>amenity=fast_food</code> with <code>drive_through=yes</code>, <code>shop=car</code> variants, and a chain-brand allowlist), then deduplicates by spatial proximity + name fuzzy-match. Conflicts resolved by majority vote across tag categories — no single source is trusted alone.",
          },
          { type: "h3", text: "► Pipeline Architecture" },
          {
            type: "flow",
            nodes: [
              { label: "OSM Query" },
              { arrow: true },
              { label: "Tag Filter" },
              { arrow: true },
              { label: "Spatial Dedup", variant: "hi" },
              { arrow: true },
              { label: "Fuzzy Match" },
              { arrow: true },
              { label: "Validation", variant: "re" },
              { arrow: true },
              { label: "Publication CSV", variant: "hi" },
            ],
          },
          {
            type: "p",
            html: "Runs as a DuckDB-backed pipeline — county-partitioned, embarrassingly parallel, ~90 minutes for a full national refresh on a laptop. Each run is deterministic given a pinned OSM snapshot, which matters for research reproducibility.",
          },
          { type: "h3", text: "► Validation Harness" },
          {
            type: "p",
            html: "The interesting engineering was the validation layer. Random-sampled 500 records per state (stratified), manually audited against street-view and business-registration data. Built a tiny labeling tool in HTML/JS so my advisor could audit without installing anything. Disagreements were adjudicated and fed back into tag-filter tuning. After three tuning rounds the sample-validated accuracy landed at <strong>94%</strong> — well above the 90% target — with <strong>86% field completeness</strong> across address, hours, and brand metadata.",
          },
          { type: "h3", text: "► Precision Lift" },
          {
            type: "p",
            html: "The biggest gain came from adding a reverse-geocoding sanity check: any record whose OSM centroid didn't resolve to a parcel tagged as commercial or mixed-use got flagged for manual review. That single filter produced a <strong>~40% precision improvement</strong> over the baseline tag-only pass, mostly by killing residential-address false positives from bad OSM edits.",
          },
        ],
      },
      {
        num: "03",
        title: "Key Results",
        content: [
          {
            type: "scoreboard",
            cards: [
              { value: "140,399", label: "VALIDATED\nRECORDS" },
              { value: "94%", label: "SAMPLE\nACCURACY", valueColor: "green" },
              { value: "86%", label: "FIELD\nCOMPLETENESS" },
              { value: "3,000+", label: "US COUNTIES\nCOVERED", valueColor: "red" },
              { value: "+40%", label: "PRECISION\nLIFT" },
              { value: "2ND", label: "AUTHOR ON\nPAPER", valueColor: "green" },
            ],
          },
        ],
      },
      {
        num: "04",
        title: "What I Learned",
        content: [
          {
            type: "takes",
            items: [
              {
                num: "01",
                title: "► OSM IS A DATA SOURCE, NOT A DATASET",
                body: "Raw OSM is messy, inconsistent, and locally-biased. But with the right tag reconciliation and a sanity-check filter, it beats paid POI feeds for academic work — and it's reproducible, which paid feeds generally aren't.",
              },
              {
                num: "02",
                title: "► BUILD THE LABELING TOOL",
                body: "A 100-line HTML tool for manual audit turned a three-week validation cycle into a three-day one. Never ask your advisor to audit CSV rows in a spreadsheet when a 2-button UI can replace it.",
              },
              {
                num: "03",
                title: "► REPRODUCIBILITY IS A FEATURE",
                body: "Pinning the OSM snapshot, versioning the tag filters, shipping the validation script alongside the data — these aren't academic pieties. They're the reason peer reviewers could replicate our numbers.",
              },
              {
                num: "04",
                title: "► SPATIAL PROBLEMS WANT SPATIAL TOOLS",
                body: "Trying to dedup POIs in pandas was a nightmare. Switching to GeoPandas with a proper R-tree spatial index collapsed a 45-minute dedup pass into <2 minutes. Use the right primitive.",
              },
            ],
          },
        ],
      },
    ],
    footerMeta: "CART 03 · 2025",
    backHash: "projects",
    breadcrumb: { world: "WORLD 3", cur: "CART 03 · GEO" },
  },
];
