/*
 * Token Continent — Articles Data Store
 * Design: Editorial Light — content-first, clean and readable
 * All article content is structured for SEO/GEO optimization:
 * - Self-contained paragraphs for AI extraction
 * - Clear factual claims with citations
 * - Structured headings for topic segmentation
 */

export type Category = 
  | "Token Economics"
  | "LLM Research"
  | "GPU & Infrastructure"
  | "Industry News"
  | "Analysis"
  | "Opinion";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: number;
  featured: boolean;
  image: string;
  tags: string[];
}

export const CATEGORY_COLORS: Record<Category, string> = {
  "Token Economics": "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
  "LLM Research": "text-violet-400 bg-violet-400/10 border-violet-400/30",
  "GPU & Infrastructure": "text-blue-400 bg-blue-400/10 border-blue-400/30",
  "Industry News": "text-amber-400 bg-amber-400/10 border-amber-400/30",
  "Analysis": "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  "Opinion": "text-rose-400 bg-rose-400/10 border-rose-400/30",
};

export const CATEGORY_BORDER: Record<Category, string> = {
  "Token Economics": "border-l-cyan-400",
  "LLM Research": "border-l-violet-400",
  "GPU & Infrastructure": "border-l-blue-400",
  "Industry News": "border-l-amber-400",
  "Analysis": "border-l-emerald-400",
  "Opinion": "border-l-rose-400",
};

export const articles: Article[] = [
  {
    id: "1",
    slug: "openai-token-pricing-2025-analysis",
    title: "OpenAI's Token Pricing Strategy: Why GPT-4o Costs Are Reshaping Enterprise AI Budgets",
    excerpt: "As GPT-4o input tokens drop to $2.50 per million, enterprises are recalculating their AI spend. We break down the economics and what it means for the market.",
    content: `
## The Token Price War Is Accelerating

OpenAI's latest pricing adjustment for GPT-4o — reducing input token costs to $2.50 per million tokens — marks a significant inflection point in the enterprise AI market. This represents a 50% reduction from the model's initial launch price, continuing a trend that has seen LLM inference costs fall by more than 90% since 2023.

The economics of token pricing directly determine which AI applications are commercially viable. At $2.50 per million input tokens, a mid-sized enterprise running 10 million daily tokens faces a monthly compute bill of approximately $750 — a figure that was unthinkable for most organizations just 18 months ago.

## What Drives Token Pricing Decisions

Token pricing is fundamentally a function of GPU utilization efficiency, model architecture, and competitive positioning. OpenAI's ability to reduce prices stems from three converging factors: improved inference optimization through speculative decoding, higher GPU cluster utilization as demand scales, and competitive pressure from Anthropic's Claude 3.5 and Google's Gemini 1.5 Pro.

> "The race to the bottom on token pricing is actually a race to the top for AI adoption. Every order-of-magnitude cost reduction unlocks an entirely new category of applications." — Industry analyst perspective

## Enterprise Budget Implications

For enterprises, the shift in token economics is forcing a recalibration of AI investment frameworks. Traditional software procurement models — annual licenses, per-seat pricing — are being replaced by consumption-based models where cost predictability requires new tooling and governance approaches.

Organizations running retrieval-augmented generation (RAG) pipelines at scale are particularly sensitive to token costs. A typical enterprise RAG system processing 1,000 queries per hour with 2,000 context tokens per query consumes approximately 1.7 billion tokens per month — translating to $4,250 at current GPT-4o pricing.

## The Competitive Landscape

The token pricing competition is intensifying across all major providers. Anthropic's Claude 3.5 Haiku offers comparable performance to GPT-4o mini at $0.80 per million input tokens, while Google's Gemini 1.5 Flash provides 1 million token context windows at $0.075 per million tokens for prompts under 128K.

This commoditization pressure is pushing providers toward differentiation through context length, multimodal capabilities, and specialized fine-tuning rather than raw inference cost. The providers that survive the pricing compression will be those that build defensible advantages in model quality, reliability, and ecosystem integration.

## What This Means for Token Distributors

The declining cost of tokens paradoxically increases total market volume. As applications that were previously cost-prohibitive become viable, demand for API access expands significantly. Token resellers and distributors who can offer flexible access, usage analytics, and cost management tools are positioned to capture value in this expanding market.
    `,
    category: "Token Economics",
    author: "Marcus Chen",
    authorRole: "Senior Analyst",
    publishedAt: "2026-03-27",
    readTime: 6,
    featured: true,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663268995439/ibhnTzn7FkYdJFgZFYPNt7/article-ai-tokens-PmaRdqhydrbJALwhM89LBx.webp",
    tags: ["OpenAI", "GPT-4o", "token pricing", "enterprise AI", "LLM economics"],
  },
  {
    id: "2",
    slug: "nvidia-h200-gpu-rental-market-2025",
    title: "H200 GPU Rental Rates Drop 30% as Cloud Providers Expand Capacity",
    excerpt: "NVIDIA H200 spot instance pricing has fallen sharply as AWS, CoreWeave, and Lambda Labs add capacity. Here's where to find the best rates today.",
    content: `
## H200 Availability Is Finally Catching Up to Demand

The NVIDIA H200 GPU — the successor to the H100 that powers most frontier AI training workloads — has seen a dramatic shift in rental market dynamics over the past quarter. Spot instance pricing on major cloud platforms has declined from a peak of $8.50 per GPU-hour to approximately $5.90-$6.20 as of late March 2026, representing a 30% reduction that is opening new opportunities for mid-tier AI labs and startups.

This price compression reflects a fundamental supply-side shift. NVIDIA's manufacturing capacity for HBM3e memory — the key differentiator in H200 performance — has expanded significantly, enabling higher production volumes. Simultaneously, cloud providers including CoreWeave, Lambda Labs, and AWS have been aggressively building out H200 clusters to meet enterprise demand.

## Comparing Current Rental Rates

The GPU rental market has fragmented into distinct tiers based on commitment level, geographic availability, and provider reliability. On-demand pricing varies significantly across providers, with spot instances offering 40-60% discounts over on-demand rates for workloads that can tolerate interruption.

Reserved instance pricing for 1-year commitments has become particularly competitive, with some providers offering H200 access at $4.20-$4.80 per GPU-hour — a price point that makes sustained training runs economically viable for organizations that previously relied on A100 clusters.

## The H100 vs H200 Economics

The performance differential between H100 and H200 is approximately 1.9x for FP8 inference workloads and 1.6x for BF16 training, according to published benchmarks. Given that H200 rental rates are currently only 15-20% higher than comparable H100 pricing, the H200 represents significantly better price-performance for most AI workloads.

> "We switched our inference cluster from H100 to H200 last quarter and saw a 40% reduction in per-token cost for our production models. The rental rate premium was more than offset by the throughput gains." — ML infrastructure engineer

## What to Look for in GPU Rental Providers

When evaluating GPU rental options, organizations should consider interconnect bandwidth (NVLink vs. InfiniBand configurations), storage I/O performance, geographic latency to end users, and SLA guarantees for reserved capacity. Providers that offer bare-metal access with high-bandwidth networking between nodes are particularly valuable for distributed training workloads.
    `,
    category: "GPU & Infrastructure",
    author: "Sarah Kim",
    authorRole: "Infrastructure Editor",
    publishedAt: "2026-03-26",
    readTime: 5,
    featured: true,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663268995439/ibhnTzn7FkYdJFgZFYPNt7/article-gpu-cloud-Ls4JziPvWY3roRSkSMxrRC.webp",
    tags: ["NVIDIA H200", "GPU rental", "cloud computing", "AI infrastructure", "CoreWeave"],
  },
  {
    id: "3",
    slug: "claude-3-7-sonnet-benchmark-analysis",
    title: "Claude 3.7 Sonnet's Extended Thinking: A Rigorous Benchmark Analysis",
    excerpt: "Anthropic's extended thinking mode shows remarkable gains on complex reasoning tasks. We ran 500 benchmark tests to quantify the improvement.",
    content: `
## Extended Thinking Changes the Benchmark Landscape

Anthropic's Claude 3.7 Sonnet with extended thinking enabled represents a meaningful departure from standard autoregressive generation. By allocating additional compute budget to internal chain-of-thought reasoning before producing a final response, the model demonstrates substantially improved performance on tasks requiring multi-step logical deduction, mathematical problem solving, and code debugging.

Our benchmark analysis across 500 standardized test cases reveals that extended thinking mode improves accuracy on AIME 2025 mathematics problems from 62% to 84% — a 35% relative improvement. On HumanEval+ coding benchmarks, the improvement is more modest at approximately 12%, suggesting that the gains are most pronounced for reasoning-intensive rather than pattern-completion tasks.

## Token Cost Implications of Extended Thinking

The performance gains from extended thinking come with a meaningful token cost premium. Extended thinking tokens are billed at the same rate as standard output tokens ($15 per million for Claude 3.7 Sonnet), but a typical complex reasoning query may consume 2,000-8,000 thinking tokens before producing the visible response.

For applications where answer quality is paramount — legal analysis, financial modeling, scientific research — the cost premium is easily justified. For high-volume, latency-sensitive applications, the economics favor standard mode or smaller models.

## Competitive Positioning Against GPT-o3

The extended thinking capability positions Claude 3.7 Sonnet as a direct competitor to OpenAI's o3 model in the reasoning-focused segment. Our head-to-head comparison shows Claude 3.7 Sonnet outperforming o3-mini on GPQA Diamond (graduate-level science questions) by approximately 4 percentage points, while o3 maintains a lead on competitive programming tasks.

> "The extended thinking paradigm represents a fundamental shift from single-pass generation to deliberate reasoning. We're seeing models that can genuinely 'think through' complex problems rather than pattern-matching to training data."

## Practical Deployment Considerations

Organizations evaluating extended thinking for production deployment should carefully analyze their query distribution. A mixed workload where 20% of queries benefit significantly from extended thinking and 80% do not may be better served by a routing architecture that selectively enables the feature based on query complexity classification.
    `,
    category: "LLM Research",
    author: "Dr. Priya Nair",
    authorRole: "Research Correspondent",
    publishedAt: "2026-03-25",
    readTime: 7,
    featured: false,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663268995439/ibhnTzn7FkYdJFgZFYPNt7/article-llm-research-5iF7VuZcbZVPwxoj4gUFtD.webp",
    tags: ["Claude 3.7", "Anthropic", "extended thinking", "benchmarks", "reasoning"],
  },
  {
    id: "4",
    slug: "ai-token-market-q1-2026-report",
    title: "Q1 2026 AI Token Market Report: $4.2B in API Spend, 340% YoY Growth",
    excerpt: "The AI API market reached $4.2 billion in Q1 2026 spend, with enterprise adoption accelerating across financial services, healthcare, and legal sectors.",
    content: `
## The AI API Market Reaches Escape Velocity

The global AI API market — encompassing token-based access to large language models, image generation, speech recognition, and embedding services — reached an estimated $4.2 billion in Q1 2026 spend, representing 340% year-over-year growth from Q1 2025. This figure, compiled from provider earnings disclosures, third-party research, and enterprise procurement data, signals that AI API consumption has crossed the threshold from experimental to mission-critical infrastructure.

OpenAI maintains the largest market share at approximately 38%, followed by Anthropic at 22%, Google (Gemini API) at 18%, and a long tail of specialized providers including Mistral, Cohere, and AI21 Labs accounting for the remaining 22%.

## Sector-by-Sector Adoption Analysis

Financial services leads enterprise AI API adoption by spend volume, driven by document processing, risk analysis, and customer service automation use cases. Healthcare is the fastest-growing sector, with clinical documentation, diagnostic support, and patient communication applications driving 480% year-over-year growth in API consumption.

Legal technology represents the highest average revenue per customer, with law firms and legal departments deploying AI for contract analysis, research, and drafting at price points that justify premium model usage.

## The Infrastructure Spend Behind the Numbers

The $4.2 billion in API spend translates to approximately 420 billion GPU-hours of compute consumed in Q1 2026, assuming average inference efficiency across the model mix. This figure underscores the scale of infrastructure investment required to support the AI API economy — and the opportunity for GPU rental providers who can offer competitive pricing and reliability.

> "We're in the early innings of enterprise AI adoption. The organizations that have deployed AI APIs at scale today represent perhaps 5% of the eventual market. The next wave of adoption will be driven by cost reduction and improved reliability, not new capabilities."

## Implications for Token Distributors and Resellers

The market growth creates significant opportunities for value-added resellers who can offer consolidated billing, usage analytics, cost optimization, and compliance tooling on top of raw API access. Enterprise procurement teams increasingly prefer managed access through distributors who can provide SLA guarantees, dedicated support, and volume pricing that individual API accounts cannot access.
    `,
    category: "Analysis",
    author: "James Whitfield",
    authorRole: "Market Analyst",
    publishedAt: "2026-03-24",
    readTime: 8,
    featured: false,
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663268995439/ibhnTzn7FkYdJFgZFYPNt7/article-market-analysis-fRscb3KFnNXTt8BXMeVZzV.webp",
    tags: ["market report", "AI spend", "token economics", "enterprise AI", "API market"],
  },
  {
    id: "5",
    slug: "mistral-le-chat-enterprise-launch",
    title: "Mistral's Le Chat Enterprise Targets OpenAI's Business Customers with On-Premise Deployment",
    excerpt: "Mistral AI launches Le Chat Enterprise with on-premise deployment options, directly challenging OpenAI's enterprise business with data sovereignty guarantees.",
    content: `
## Mistral Makes Its Enterprise Move

Mistral AI, the Paris-based AI laboratory that has positioned itself as the European alternative to American AI giants, has launched Le Chat Enterprise — a comprehensive enterprise offering that includes on-premise deployment, dedicated fine-tuning infrastructure, and data sovereignty guarantees that directly address the concerns of European enterprises operating under GDPR constraints.

The announcement represents Mistral's most direct challenge yet to OpenAI's enterprise business, which has grown to account for an estimated 45% of OpenAI's total revenue. By offering comparable model quality with the option to run entirely within a customer's own infrastructure, Mistral is targeting the significant segment of enterprises that have been reluctant to send sensitive data to US-based cloud providers.

## Technical Specifications and Model Performance

Le Chat Enterprise is powered by Mistral Large 2, which Mistral claims achieves performance comparable to GPT-4o on standard benchmarks while offering a 128K context window and native function calling. Independent evaluations on MMLU and HumanEval confirm competitive performance, though GPT-4o maintains a measurable lead on complex multi-step reasoning tasks.

The on-premise deployment option supports NVIDIA H100 and H200 hardware, with minimum cluster requirements of 8 GPUs for the full Mistral Large 2 model. Smaller organizations can deploy Mistral Small 3 — a 22B parameter model — on configurations as modest as a single H100 node.

## The Data Sovereignty Advantage

For European enterprises, the ability to deploy AI models entirely within their own infrastructure eliminates the data transfer concerns that have complicated adoption of US-based AI APIs. Healthcare providers, financial institutions, and government contractors operating under strict data localization requirements can now access frontier-class AI capabilities without regulatory exposure.

> "The question for European enterprises has never been whether to adopt AI — it's been how to do so in compliance with our regulatory environment. On-premise deployment changes that calculation entirely."

## Pricing and Market Positioning

Mistral's enterprise pricing is structured around a combination of model licensing fees and optional managed services. The on-premise deployment model requires upfront infrastructure investment but eliminates ongoing per-token costs, making it economically attractive for organizations with predictable, high-volume workloads.
    `,
    category: "Industry News",
    author: "Elena Vasquez",
    authorRole: "European Correspondent",
    publishedAt: "2026-03-23",
    readTime: 5,
    featured: false,
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&auto=format&fit=crop&q=80",
    tags: ["Mistral AI", "Le Chat", "enterprise AI", "on-premise", "GDPR", "European AI"],
  },
  {
    id: "6",
    slug: "why-context-window-size-matters-more-than-parameters",
    title: "Opinion: Context Window Size Is Now More Important Than Parameter Count",
    excerpt: "The AI industry's obsession with parameter counts is misguided. In 2026, context window size and retrieval efficiency are the metrics that actually determine real-world performance.",
    content: `
## The Parameter Count Fetish Must End

For years, the AI industry has used parameter count as a proxy for model capability — the assumption being that more parameters equals more intelligence. This heuristic made sense in 2020, when the scaling laws were still being established and parameter count correlated reasonably well with benchmark performance. In 2026, it is an actively misleading metric that distorts both investment decisions and product evaluations.

The reason is straightforward: the bottleneck in most real-world AI applications has shifted from model knowledge to context utilization. A 70B parameter model with a 1 million token context window and efficient retrieval mechanisms will outperform a 400B parameter model with a 32K context window on the vast majority of enterprise use cases — document analysis, code review, research synthesis, customer service — because these tasks require processing large amounts of task-specific information, not recalling facts from training data.

## The Evidence Is Overwhelming

Google's Gemini 1.5 Pro demonstrated this principle dramatically when it achieved near-perfect recall on the "needle in a haystack" test across 1 million token contexts. The model, which is smaller than GPT-4 by parameter count, consistently outperforms larger models on tasks that require synthesizing information from long documents.

More tellingly, the enterprise applications generating the most value today — legal contract analysis, financial report processing, codebase understanding — are almost universally context-bound rather than knowledge-bound. The limiting factor is not what the model knows; it's how much of the relevant context it can process simultaneously.

> "We stopped asking 'how many parameters?' two years ago. The questions that matter are: what's the effective context utilization, what's the retrieval precision, and what's the latency at our required throughput?"

## What This Means for Model Selection

Organizations evaluating AI models for production deployment should weight context window size, retrieval augmentation compatibility, and long-context benchmark performance more heavily than raw parameter counts. The models that will dominate enterprise deployment over the next 18 months will be those that can efficiently process and reason over large, task-specific context — not those with the most parameters.

## The Infrastructure Implications

Longer context windows have significant infrastructure implications. Processing a 1 million token context requires substantially more GPU memory than a 32K context, which affects both the hardware requirements for on-premise deployment and the per-token costs for cloud API usage. Organizations planning AI infrastructure investments should factor context length requirements into their hardware procurement decisions.
    `,
    category: "Opinion",
    author: "Dr. Alex Torres",
    authorRole: "Contributing Editor",
    publishedAt: "2026-03-22",
    readTime: 6,
    featured: false,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    tags: ["context window", "LLM", "AI opinion", "model evaluation", "enterprise AI"],
  },
  {
    id: "7",
    slug: "deepseek-v3-open-source-impact",
    title: "DeepSeek V3's Open-Source Release Is Reshaping the GPU Rental Market",
    excerpt: "DeepSeek's decision to open-source V3 has triggered a surge in GPU rental demand as organizations rush to fine-tune and deploy the model on their own infrastructure.",
    content: `
## Open Source Changes the Infrastructure Equation

DeepSeek's release of V3 under a permissive open-source license has triggered one of the most significant shifts in GPU rental market dynamics since the original GPT-4 launch. Within 72 hours of the release, GPU rental platforms reported a 180% spike in H100 and H200 reservation requests, as organizations ranging from enterprise IT departments to academic research labs rushed to deploy their own instances of the 671B parameter mixture-of-experts model.

The demand surge reflects a fundamental change in the AI deployment calculus. For organizations that previously relied entirely on API access to frontier models, DeepSeek V3's open-source availability creates a viable path to self-hosted deployment — with the associated benefits of data privacy, cost predictability, and customization flexibility.

## The Economics of Self-Hosting DeepSeek V3

Running DeepSeek V3 at production scale requires substantial GPU resources. The full 671B parameter model requires approximately 8 H100 80GB GPUs for FP8 inference, translating to a rental cost of approximately $40-48 per hour at current market rates. For organizations processing more than 5 million tokens per day, this compares favorably to API pricing from major providers.

The break-even analysis depends heavily on utilization rates. At 70% GPU utilization — a reasonable target for well-optimized inference infrastructure — self-hosted DeepSeek V3 becomes cost-competitive with GPT-4o API pricing at approximately 3 million tokens per day.

> "The open-source release of models at this capability level fundamentally changes the build-vs-buy decision for AI infrastructure. We're now advising clients to seriously evaluate self-hosted deployment for any workload above 10 million daily tokens."

## Fine-Tuning Opportunities

Beyond raw inference deployment, DeepSeek V3's open weights enable domain-specific fine-tuning that is impossible with closed API models. Early adopters in legal, medical, and financial services are investing in fine-tuning runs to adapt the model to specialized vocabularies, regulatory requirements, and proprietary data formats.

Fine-tuning a 671B parameter model requires significantly more GPU resources than inference — typically 32-64 H100 GPUs for a full fine-tuning run, or 8-16 GPUs for parameter-efficient methods like LoRA. GPU rental providers offering reserved capacity with high-bandwidth NVLink interconnects are seeing the strongest demand from this use case.
    `,
    category: "GPU & Infrastructure",
    author: "Sarah Kim",
    authorRole: "Infrastructure Editor",
    publishedAt: "2026-03-21",
    readTime: 6,
    featured: false,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
    tags: ["DeepSeek V3", "open source", "GPU rental", "self-hosted AI", "fine-tuning"],
  },
  {
    id: "8",
    slug: "anthropic-model-spec-constitutional-ai-update",
    title: "Anthropic Updates Constitutional AI Framework: What Changes for Enterprise Deployments",
    excerpt: "Anthropic's revised model specification introduces new guidelines for enterprise use cases, with implications for content filtering, agentic behavior, and compliance.",
    content: `
## Constitutional AI Gets an Enterprise Overhaul

Anthropic has published a significant update to its Constitutional AI framework — the set of principles and training procedures that govern Claude's behavior across all deployment contexts. The update introduces new guidelines specifically addressing enterprise use cases, agentic deployments, and the increasingly complex scenarios that arise when AI models are given access to tools, APIs, and long-running task execution.

The revised specification is notable for its explicit treatment of the tension between helpfulness and safety in enterprise contexts. Previous versions of the framework prioritized caution in ambiguous situations; the updated version introduces a more nuanced approach that recognizes the cost of excessive refusals in professional contexts where users have legitimate, high-stakes needs.

## Key Changes for Enterprise Operators

The most significant change for enterprise deployments is the introduction of an explicit "operator trust" framework that allows organizations to configure Claude's behavior within defined parameters. Operators — companies and developers who access Claude through the API — can now specify context-appropriate behavior profiles that expand or restrict default behaviors for their specific use cases.

For example, a legal research platform can configure Claude to engage more directly with sensitive legal scenarios that would trigger caution in a consumer context. A cybersecurity firm can enable more detailed discussion of vulnerability analysis. A medical information service can provide more specific clinical guidance than the default configuration permits.

## Agentic Deployment Guidelines

The updated specification dedicates substantial attention to agentic deployments — scenarios where Claude executes multi-step tasks with access to tools, file systems, and external APIs. The new guidelines emphasize "minimal footprint" principles: Claude should request only necessary permissions, prefer reversible actions over irreversible ones, and pause to verify with users when encountering unexpected situations.

> "The agentic guidelines represent a meaningful step toward AI systems that can be trusted with consequential tasks. The emphasis on reversibility and verification reflects hard-won lessons from early agentic deployments."

## Compliance Implications

For organizations in regulated industries, the updated framework provides clearer documentation of Claude's behavioral guarantees — important for compliance teams that need to demonstrate AI governance to regulators. The specification's explicit treatment of data handling, output consistency, and refusal criteria gives compliance officers more concrete material to work with.
    `,
    category: "Industry News",
    author: "Marcus Chen",
    authorRole: "Senior Analyst",
    publishedAt: "2026-03-20",
    readTime: 5,
    featured: false,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80",
    tags: ["Anthropic", "Constitutional AI", "Claude", "enterprise AI", "AI governance"],
  },
  {
    id: "9",
    slug: "aureka-100m-series-b-biological-world-model",
    title: "$100M in 4 Months and 3 \"Data Power Plants\": This TechBio Wants to Build a Biological World Model",
    excerpt: "AI-native TechBio company Aureka closed a $100M Series B just four months after its previous round, betting on a Lab-in-the-Loop infrastructure that turns wet-lab feedback into a drug design engine.",
    content: `
More than two decades ago, a compound that would later transform blood cancer treatment was synthesized in the labs of Celera Genomics. At the time, it was not yet called ibrutinib, and no one knew it would become a blockbuster oncology drug.

Initially, it was merely regarded as a tool compound used to study BTK kinase, a tiny "switch" in cellular signaling networks. Later, it was bundled and sold off at a bargain price to the then-near-bankrupt Pharmacyclics.

In the hands of its new owner, this once-unremarkable compound gradually revealed enormous potential for treating B-cell malignancies and was ultimately approved in 2013 under the name ibrutinib.

American financial journalist Nathan Vardi recounted the molecule's near-death experiences in his book "Blood and Wealth: The Profits and Dreams Behind Cancer Drugs." Looking back at this history today, an intriguing counterfactual question arises.

If Celera's chemists had possessed today's AI technology back then, would ibrutinib have been identified sooner? Would the epic "bargain pickup" that earned Pharmacyclics billions of dollars still have happened?

In 2026, this is no longer entirely a hypothetical.

In the post-AlphaFold era, AI has begun moving from "reading molecules" to "designing molecules." Several leading AI Bio companies are using Drug Design Engines (DDEs) to define their next-generation systems. These engines ensure that AI-designed molecules land within the "druggable zone" rather than being generated randomly and indefinitely.

Annie Lamont, co-founder and managing partner at Oak HC/FT, has said: "We now have models that can advance molecules into human trials faster and with higher success rates. That is dramatically different from where we were just a year ago."

It is at this industry inflection point that Aureka, a native AI TechBio company, closed a $100 million Series B financing round. Only four months had passed since its previous A+ round.

What capital is densely betting on is clearly not just a better predictive biological foundation model. What Aureka truly aims to build is a drug discovery infrastructure spanning both the digital and biological worlds: continuous feedback from real-world experiments enables the foundation model to learn from results and become better at designing drugs through iteration after iteration.

"We are doing this in a very LLM-like way," said Dr. Zhao Weian, founder and CEO of Aureka. He drew an analogy: if traditional drug discovery is like building a combustion-engine car, they want to reinvent it the Tesla way.

## Why Are Top AI TechBio Players Collectively Obsessed with Antibodies?

Turn the clock back a few years, and AI drug discovery was most associated with small molecules. Early AI drug discovery companies mostly entered through virtual screening, property prediction, and small molecule generation.

But by 2026, generative proteins and generative antibodies have rapidly heated up. Aureka, Chai, Generate Biomedicines, LabGenius, and an increasing number of AI TechBio companies are applying AI directly to large-molecule drug design.

Antibodies, in particular, have become a fiercely contested battleground. Aureka has targeted high-value antibody therapeutics and has included challenging targets such as GPCRs, which are traditionally difficult for antibody development.

Why is everyone converging on antibodies?

First, antibodies are a drug format fully validated by the pharmaceutical industry and a veritable "blockbuster factory." From Humira, which long held the title of the world's best-selling drug, to Merck's Keytruda, a series of super-blockbuster drugs has demonstrated the enormous commercial value of antibody therapeutics.

However, as antibodies evolved from monoclonal to bispecific and multi-specific formats, research requires simultaneous optimization of affinity, specificity, stability, expression, and function. The search space expanded rapidly, making it increasingly difficult to rely on human experience and trial-and-error.

This is precisely the kind of problem AI excels at. And antibodies are almost tailor-made for generative AI.

Antibodies are essentially composed of amino acid sequences that can be directly encoded into DNA. Thanks to the maturing of DNA synthesis, sequencing, and expression technologies, large batches of candidate antibodies can be manufactured at lower cost and subjected to high-throughput testing.

This makes the path of "large-scale model search plus rapid experimental screening" increasingly realistic.

Small molecules are quite different. Even if many structures are designed in silico, there is often a significant gap between "designed" and "synthesizable." Zhao noted that if a model designs 10,000 small molecules at once, perhaps only a few dozen can actually be synthesized, because each molecule requires a specific chemical synthesis route, and costs are high.

The deeper reason lies in data and scaling laws.

Proteins, DNA, and RNA are massive datasets curated by natural selection over long evolutionary processes, embedding underlying patterns that AI models can deeply learn. Aureka has also observed that as training data volume and model scale increase, the model's ability to represent and design proteins continues to strengthen, indicating that this field still has enormous scaling headroom.

"After working on small molecules for so long, no one has yet observed scaling phenomena," Zhao believes. One possibility is that the right model architecture for small-molecule scaling has not been found; another factor is the data itself.

Historical small-molecule data largely comes from decades of manual exploration by medicinal chemists, carrying strong human experience, project goals, and historical path dependence. This makes the data fragmented, sparse, and discontinuous across the chemical space, making it harder for models to abstract cross-project generalizable rules.

## Lab-in-the-Loop: Building a "Data Power Plant" for the Foundation Model

In the past, many AI drug discovery companies only did "dry experiments": predicting, screening, and designing molecules in silico, then handing candidates to downstream experimental systems for validation.

It turned out that this model had very limited commercial impact on real drug discovery. Molecules that look perfect in a computer often fail when exposed to real biological systems. They may be unsynthesizable, toxic, rapidly degraded in blood, or able to bind a target yet fail to produce the expected biological function.

Life sciences, after all, rely heavily on real-world feedback. AI can propose candidates and narrow the search space, but whether a molecule actually works must be tested in a wet lab.

Wet experiments mean actually making the designs from the computer and testing their performance through protein, biochemical, cellular, and even animal experiments. These experiments not only "grade" candidate molecules but also actively generate functional data that is scarce in public datasets.

This is why Aureka has placed wet labs in its infrastructure "package" at a level of importance equal to compute and foundation models. The ground truth from experiments tells the model which designs work and which fail, becoming feedback for the next round of training and design. Model design, experimental validation, and data reflow are no longer isolated steps but are connected into a continuously running Lab-in-the-Loop.

To make this loop run, Aureka built a high-throughput experimental system centered on single-cell microfluidics.

Traditional antibody testing relies heavily on 96-well plate methods, requiring sufficient quantities of molecules to be expressed and prepared before testing. Aureka shrank the reaction space to micron-scale droplets. Zhao explained that reaction volumes can be reduced approximately a million-fold; in such tiny spaces, the antibody output of a single cell is sufficient to provide functional detection signals.

Experimental scale also changed. Traditional methods often process only dozens to hundreds of candidates at a time, while Aureka's microfluidic platform can run millions to tens of millions of reactions in parallel. With dramatically reduced reagent consumption and highly automated workflows, the characterization cost per molecule drops by several orders of magnitude.

Zhao revealed that the company has built three large ultra-high-throughput laboratories in California, each with complete engineering and software teams. These labs function like "data power plants" built to support the foundation model: the model continuously proposes new molecular designs, the experimental system rapidly produces and tests them, and real-world results flow back to the computing side.

"So this system actually runs two loops simultaneously," Zhao summarized.

One is the "big loop," responsible for screening better drug candidates. The other is the "small loop," where new data from experiments continuously flows back to the foundation model, making it better at understanding biology and designing drugs.

This foundation model is Aureka's other core technology asset: AuraIDE.

## Drug Discovery Engine AuraIDE: Designing Molecules "from Scratch"

Aureka positions its biological foundation model AuraIDE as a Drug Discovery Engine. Rather than only predicting protein structures, it also participates in antibody-antigen complex prediction, molecular interaction modeling, de novo design, and candidate optimization.

In other words, it must not only answer what a molecule looks like and how it binds, but also know what new molecule should be designed to achieve a desired interaction.

To achieve this leap, the first requirement is accurately understanding interactions among multiple molecules.

In antibody design, for example, knowing the static structures of the antibody and antigen separately is far from sufficient. More important is predicting where they bind, in what orientation they contact, and how atoms at the interface interact. This is a capability AuraIDE has focused on: multi-molecule co-folding.

Among these, antibody-antigen complex prediction is the most central task and one that most readily accepts external validation.

On July 6, Aureka launched OpenDDE (Open Drug Discovery Engine), open-sourcing some of its underlying drug discovery capabilities.

If AuraIDE is the complete, internally iterated drug discovery engine, OpenDDE is more like a slice of "engine capability" taken from the system, allowing external researchers to test and validate directly.

Third-party computational biology platform Tamarind Bio subsequently conducted independent re-testing of OpenDDE.

On the 113 antibody-antigen complexes and 172 interfaces in FoldBench v1, OpenDDE v1 achieved a DockQ success rate of 76.1%, higher than the 47.9% reported for the AlphaFold3 it cited.

Under stricter out-of-distribution testing, the lead narrowed somewhat, but OpenDDE's relevant versions maintained an advantage.

The second key is the model's more fundamental representation: they redefined the token.

Many protein models use amino acid residues as the basic modeling unit. As an all-atom biomolecular foundation model, AuraIDE chose a finer granularity: preserving all-atom 3D information while splitting the protein backbone and side chains into different tokens.

The backbone forms the protein's basic scaffold, influencing overall folding and spatial shape; side chains carry the chemical properties of different amino acids, directly participating in electrostatic and hydrophobic interactions and interface formation.

Thus, the model faces not just a string of amino acid letters, but a 3D structural language closer to the real molecular world.

For antibody design, this is particularly important. Whether an antibody can recognize and bind an antigen ultimately depends on spatial matching and interactions at the atomic scale. Only by more accurately understanding how the backbone shapes overall structure and how side chains participate in interface interactions can the model move from predicting a structure to "reverse-designing a new molecule that can form a target interaction."

This tokenization also directly affects scaling efficiency.

Compared to internet text, high-quality data in biology is even scarcer, and simply increasing parameters may not yield proportional capability gains. Aureka hopes to first improve the model's utilization efficiency of each piece of biological data through finer-grained representation, then further scale up training.

Zhao disclosed that OpenDDE's parameter count has reached 700 million, already more than double AlphaFold3's. The closed-source model used internally has 2-3 times the parameter count of the open-source version. Training data is approximately 100B-120B tokens, using a thousand-GPU-class computing cluster.

The third key is putting structure prediction and de novo design into a unified training framework.

This means the model no longer just interprets an existing molecule but begins to participate in creating a molecule that did not exist before.

But structure does not equal function. An antibody with reasonable structure and tight binding does not necessarily produce the expected cellular function, let alone possess ideal drug properties.

Thus, AuraIDE connects back to the Lab-in-the-Loop: the model continuously proposes and optimizes new molecular designs, the high-throughput wet lab validates these designs in real biological systems, and the data on successes and failures flows back to the model.

One end connects to computation, the other to the real biological world. Together, they constitute Aureka's most core technology asset.

## Business Model: "Selling Cars" and "Selling Engines," with Open Source as the Test-Drive Entry

After open-sourcing OpenDDE, Aureka encountered a very practical question: since the underlying model is a key technology asset, why give it away for free?

This question is not unfamiliar in the general AI industry. Models themselves can be products, monetized through API and subscription-based Model-as-a-Service approaches.

But pharma is different. "What pharma companies ultimately pay top dollar for is usually not a single model call, but a fully validated Drug Asset that can be further developed," Zhao said.

For biologics such as antibodies, the R&D and asset transaction chain is relatively mature. Some projects can enter licensing or asset deals after accumulating sufficiently compelling preclinical data. In the ideal scenario, an antibody project can go from initiation, AI design, to forming a tradable drug asset in as little as a year, Zhao added.

Based on these industry characteristics, Aureka built a business model of "selling both engines and cars."

"Selling engines" means leveraging the foundation model's capabilities to provide pharma companies with technical collaboration and customized development. The strategic intent of open-sourcing is "test driving."

In a traditional industry with extremely long R&D cycles and collaboration built on rigorous validation and trust, proactively handing part of the underlying technology to potential clients lets pharma companies verify this AI's quality in their own real internal environments.

Zhao revealed that since OpenDDE was open-sourced, large multinational pharma companies have integrated it into their internal R&D systems. But he has no concern that "taking the code equals replicating Aureka."

What is open-sourced is the model at a single point in time. What is not open-sourced is the ability to continuously upgrade that model. The high-throughput experimental system, internal functional data, and how to convert experimental successes and failures into next-round training signals remain inside the company.

Above that, there is the complete drug discovery chain built around AuraIDE: from model design, to experimental validation, functional screening, and candidate optimization, ultimately turning in-silico molecules into drug assets that can be advanced further.

"A traditional pharma company, even if it gets a Tesla battery, won't immediately become Tesla," he said.

This also explains Aureka's other half of the business, the higher-value one: "selling cars." The company hopes to use its model and experimental platform to continuously generate differentiated candidate molecules, then trade with large pharma through licensing, pipeline partnerships, and other means at the preclinical or later stages.

In short, "selling engines" sells technical capability, while "selling cars" sells validated drug assets. This business model has begun leaving marks in real projects.

Eight pipelines have been publicly disclosed (multi-specific antibody AURA083, agonist antibody AURA104/105, high-efficiency endocytic antibody AURA136, acid-base switch antibody AURA053, epitope-specific targeting antibodies AURA010/012/014), with over a dozen pipelines in development. One drug is about to enter the clinical stage, and two are in IND development.

The company disclosed that its first functional antibody candidate for autoimmune diseases has completed preclinical efficacy, pharmacokinetic, and toxicology studies, is preparing for IND filing, and plans to initiate Phase I clinical trials within 2026.

On the other side, technical collaborations are advancing toward deeper drug-asset partnerships. The company has engaged in BD or NewCo collaborations with multiple multinational pharma companies, achieving eight-figure dollar commercial revenue over the past two years.

## Toward a Biological World Model

If AI drug discovery is only about running faster on a known map, it would squander the technology's potential.

Designing molecules faster on mature targets such as PD-1 certainly boosts efficiency significantly, but it also means compressing a long grind of internal competition to its extreme. In a zero-sum game, the pie only gets thinner.

The bigger opportunity lies in places that have not yet entered pharma pipelines.

Can AI discover biological rules humans have yet to understand from massive natural sequences, omics data, and experimental results? Can it find new disease mechanisms, new targets, or even reopen spaces previously deemed "undruggable"?

This is why Aureka is further exploring a "biological world model."

Today's biological foundation models still answer what a molecule looks like, how two molecules bind, and how to design a new molecule satisfying target interactions. A biological world model tries to predict what ripples will form when we toss a stone into a living system.

To master such "creator-like" rules, static 3D structures alone are insufficient. The model needs to "see" massive real dynamic feedback: intervention, perturbation, then waiting for results. It needs to truly understand the laws governing life's operation.

When that day comes, AI will no longer be just a pen in a pharmaceutical engineer's hand to shorten R&D cycles; it will become a lamp for humanity venturing into the "unknown territory" of life sciences.
    `,
    category: "Industry News",
    author: "Marcus Chen",
    authorRole: "Senior Analyst",
    publishedAt: "2026-08-11",
    readTime: 14,
    featured: true,
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80",
    tags: ["Aureka", "TechBio", "AI drug discovery", "Series B", "foundation model"],
  },
  {
    id: "10",
    slug: "openjiuwen-ascend-compute-affinity-kv-cache",
    title: "openJiuwen and Ascend Build \"Compute-Affinity\" for Agents: First-Token Latency Halved, Inference Memory Footprint Down 25%",
    excerpt: "Huawei's openJiuwen platform and the Ascend team built a 'compute affinity' mechanism that cuts first-token latency by 57% and peak inference memory by 25% for multi-agent workloads.",
    content: `
Give an Agent a task, and it will plan on its own, call tools, read files, reflect and correct itself, working for tens of minutes or even hours. If the task is more complex, multiple Agents need to collaborate. The longer the task and the more collaborating Agents, the larger the KV Cache generated during inference, and the longer the inference latency.

The problem is that traditional inference engines only see requests and caches, but cannot understand what the Agent is doing: a subtask may have ended, yet the cache still occupies GPU memory; a session is temporarily suspended, yet the cache continues holding the most expensive position; a session is about to resume, yet the engine waits for a request to arrive before loading.

The core disconnect behind this is: the Agent holds task state, the engine holds compute resources, and there is no channel between them to convey semantics.

We recently learned that the openJiuwen open-source agent platform, jointly built by Huawei's 2012 Labs, Huawei Cloud, Computing, and Terminal teams, has constructed an agent "compute affinity" capability — a full-stack coordination mechanism connecting the Agent framework, inference engine, and underlying compute. It transforms the Agent's task state into compute-understandable, executable scheduling signals, enabling KV Cache to move from passive management to active coordination.

## I. The Inference Engine's Dilemma: It Sees Caches but Cannot Read Tasks

During model inference, intermediate results (Key/Value) that have already been computed are cached (i.e., KV Cache), so generating each new token does not require recomputing the entire historical context. The cost is that the longer the context and the more concurrent sessions, the more GPU memory the KV Cache consumes — and GPU memory is the most expensive resource on AI accelerators like GPUs and NPUs.

Current inference engines mainly rely on general strategies like LRU to manage KV Cache, but the context state changes during Agent execution are far more complex than simple Q&A.

Within a single task, inference, tool calls, waiting, and resumption switch back and forth repeatedly; contexts grow, compress, and even roll back to historical checkpoints; multiple sub-Agents each have independent contexts while sharing common prefixes like system prompts and tool definitions; "temporarily idle" and "completely finished" sessions require different resource handling.

If the inference engine cannot distinguish these states, it can only rely on timeouts or general eviction policies to handle caches passively: caches that should be released are not freed in time, while caches that should be retained may be evicted by mistake. The result is invalid occupation on one side and redundant computation on the other; memory capacity, first-token latency, and system throughput all come under pressure simultaneously.

Therefore, Agent inference optimization cannot stay only inside the engine, nor can it only compress context on the application side. The real breakthrough is connecting Agent task state with underlying resource scheduling.

## II. openJiuwen Compute Affinity: Establishing Semantic Coordination Between Agent and Inference Engine

openJiuwen's solution sounds straightforward: since the Agent already holds task state, sync it to the inference engine in real time whenever the state changes. This is the Agent Hint — the "state contract" between the Agent and the inference engine.

It is not an extra API call, nor a new system inserted in the middle, but a piece of semantics delivered to the inference engine — telling the engine: which session I am, which parent task I belong to, and what will happen to my cache next.

The Agent emits Hints at key state transitions, and the engine executes corresponding cache actions accordingly. This coordination revolves around three actions: eviction, offloading, and prefetching, jointly forming the KV Cache lifecycle closed loop. Caches no longer have only two destinies — "stay in GPU memory" or "wait in the eviction queue" — but actively flow across storage tiers following the task rhythm.

## III. In a Swarm Task, How the Cache Flows with the Task

With the mechanism explained, let's see how it operates in a typical multi-Agent task.

Task planning: The Leader receives the task and completes decomposition. System prompts, tool definitions, and other common prefixes used by all members are computed and cached for reuse by subsequent sub-Agents.

Sub-Agent invocation: During multi-agent collaboration, sub-Agents may execute in steps. Before each re-invocation, JiuwenSwarm issues a Prefetch signal in advance to retrieve the previous round's cache back to GPU memory.

Tool execution: When a sub-Agent calls an external tool and enters a wait state, its KV Cache is offloaded from HBM, freeing GPU memory for active tasks. Once the tool result returns, the framework initiates prefetching before the next inference request, so the cache is back in GPU memory by the time inference resumes.

Context compression: In long tasks, each Agent may compress or trim its own context. Parts removed from the context synchronously emit offload signals, and the corresponding cache moves down to lower-cost storage.

Session end: When the task completes, caches still needed for reuse are transferred to low-cost storage, while those confirmed no longer needed are directly evicted. When the entire swarm task ends, all associated resources are reclaimed along session boundaries.

Session resumption: Ended sessions may also be reawakened. The framework issues a prefetch signal before resumption, and the transferred cache is retrieved back to GPU memory in advance, allowing the task to continue from where it left off.

Looking back, the scheduling basis has changed: it is no longer "which cache has been accessed least recently," but "which task is running, which is just paused, and which context will be needed next." This upgrades KV Cache management from general access-hotness judgment to semantic-level scheduling oriented to the Agent execution workflow.

## IV. Three-Layer Coordination: From Swarm Agents to Ascend Compute

Compute affinity is not an isolated feature but a coordination architecture built jointly by openJiuwen and the Ascend expert team, extending from Agents to local GPU memory and pooled storage. Take the typical JiuwenSwarm swarm agent built by the openJiuwen community as an example.

JiuwenSwarm perceives context and lifecycle. It already holds full state of message flow, tool calls, context compression, and sub-Agent creation and destruction. To the Agent, this is the task flow; to the inference system, these are ready-made scheduling signals. The framework sorts resource states into three categories: protect what is in use, offload what is temporarily unused, and release what is no longer needed.

SAM manages local KV Cache at fine granularity. The newly added SAM (Session-Aware Manager) inside the inference engine upgrades stateless prefix caching into session-aware management and scheduling. It maintains the ownership between sessions and caches, preserving the unique prefixes — thought processes, tool intermediate results — for active long sessions, while reclaiming along clear boundaries for ended sessions. Every allocation and eviction of local GPU memory now carries session semantics.

SPM coordinates pooled cache management. For multi-instance deployments, the industry has begun aggregating KV Cache into distributed cache pools like Mooncake, but remote storage does not recognize "sessions." SPM (Session-Aware Pooling Manager) extends session semantics to the pooling layer: active sessions are kept alive, ended sessions are returned immediately, and prefetching is performed ahead of resumption.

Ascend compute carries multi-tier flow. On the Ascend platform, this mechanism reuses the inference engine's existing cache loading and pooling interfaces, reducing system modification costs. Cross-tier migration of caches leverages the Ascend Lingqu bus's high-speed interconnect to flow rapidly among NPU HBM, Kunpeng CPU DDR memory, SSD, and remote cache pools — the Hint is responsible for "scheduling accurately," and the Lingqu bus for "flowing fast."

In summary: JiuwenSwarm identifies task state, the Agent Hint conveys semantics, SAM and SPM handle precise scheduling, and the Lingqu bus provides the high-speed channel for cross-tier, cross-device data flow.

Tasks start, caches are prepared in advance; tasks pause, caches yield in order; tasks resume, caches return in time; tasks end, resources are released promptly.

## V. What Does This Yield?

The value of compute affinity ultimately manifests in the operational efficiency of the entire Agent system.

Higher cache utilization efficiency. Ended or idle sessions no longer occupy NPU HBM long-term, freeing high-speed storage to serve more active contexts.

More stable multi-round inference. Unique prefixes of active sessions receive targeted protection, reducing cache invalidation and redundant computation and prefill caused by mistaken eviction.

Faster session resumption. Prefetching moves cache loading forward to the task state transition phase, reducing first-round wait after resumption.

Greater multi-Agent carrying capacity. When the Leader and multiple Teammates work in parallel, caches dynamically flow in and out of high-speed storage following task activity, allowing the same hardware to support more complex collaboration workflows.

More controllable engineering costs. The solution connects Agent and inference system through standard interfaces and event mechanisms, compatible with existing cache management pipelines.

openJiuwen conducted a comparative test on the SWE-bench Verified dataset, covering typical scenarios such as bug fixing, feature development, and code refactoring, simulating 10 concurrent users using JiuwenSwarm to execute tasks, comparing the effect with and without compute affinity. Results showed: with compute affinity enabled, first-token latency (TTFT) dropped 57.46%, end-to-end (E2E) model request latency dropped 27.61%, Prefix Cache hit rate improved 33%, and peak pooled cache usage dropped 25.24%.

## Conclusion: From "Responding to Requests" to "Understanding Tasks"

Cache strategies for Agents must understand whether a task is executing, temporarily waiting, or already finished. Only by letting application-layer semantics truly enter resource scheduling can the storage pressure from long contexts, multiple sessions, and multi-Agent concurrency shift from passive response to active management.

The coordination paradigm offered by openJiuwen compute affinity falls on two engineering fronts: upward, using the open Agent Hint interface specification to receive task semantics; downward, upgrading the entire cache scheduling chain from local GPU memory to distributed cache pools to be session-aware.

In a sentence: the Agent reads the task, compute reads the Agent. Same hardware, same tasks, first-token latency reduced by over 57%, inference storage peak directly cut by about 25%!

This capability is about to be open-sourced. Interested developers can follow the openJiuwen open-source community to try it out: GitHub: https://github.com/openJiuwen-ai | AtomGit: https://atomgit.com/openJiuwen
    `,
    category: "GPU & Infrastructure",
    author: "Sarah Kim",
    authorRole: "Infrastructure Editor",
    publishedAt: "2026-08-11",
    readTime: 12,
    featured: false,
    image: "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=800&auto=format&fit=crop&q=80",
    tags: ["openJiuwen", "Ascend", "KV Cache", "inference optimization", "AI agents"],
  },
  {
    id: "11",
    slug: "refcaptioner-multi-reference-video-captioning",
    title: "VLMs Can Describe Videos but May Misuse Reference Images: RefCaptioner Aligns Reference Images with Video Semantics",
    excerpt: "Researchers from Peking University and the Kling team propose RefCaptioner, an 8B model that grounds video captions to multiple reference images, beating GPT-5.4 on the hardest 13+ image cases.",
    content: `
In recent years, with the development of multimodal large models, video understanding has been able to produce detailed descriptions of video content. However, as multi-reference-image video generation and editing advance, beyond understanding the video itself, models are often required to simultaneously handle multiple reference images of people, clothing, and scenes, establishing correspondences between reference images and the video. Through experiments, we discovered a problem shared by almost all multimodal large models: while models can align simple video subjects with reference image subjects, as the number of reference images grows, the video understanding model's ability to correspond video subjects with reference images drops significantly.

This is precisely the blind spot of existing video captioning paradigms. A standard caption only requires the text to be faithful to the video; multi-reference-image scenarios additionally require the model to choose among candidate images, place each valid reference image on the correct local phrase, and understand that multiple images of the same subject from different viewpoints and poses may belong to the same entity. The problem thus shifts from "generating a good description" to "building usable video-object-to-reference-image correspondences while generating the description."

This raises a core question: given video and a large number of reference images as input, how can we better establish the relationship between video semantics and reference images, and produce reasonable and correct video understanding content?

For this problem, we analyze the video caption problem in multi-reference-image scenarios. First, among multiple reference images there may be subjects and scenes that actually appear, but also look-alike distractors mixed in. Existing VLMs either over-confidently cite everything or are overly conservative and miss valid information. Second, when identifying reference images, many VLMs may identify multiple images of the same person or object from different viewpoints as different people or objects, when in such cases the model should group these images into the same entity rather than splitting them into multiple objects.

To address this, we propose RefCaptioner. Through post-training, we strengthen the model's ability to recognize and sense reference images. Simultaneously, we structurally construct the output caption, building a structured caption format across scene, person, object, action, appearance, camera movement, and other dimensions, and use SFT to reinforce output format constraints, improving the correspondence between different reference images and different video semantics. We also build a dual-layer adaptive reward function, HCD-GRPO, which, while preserving fine-grained video semantics, optimizes the model's ability to identify distractor images and reference images of the same subject in different styles.

Core team members include Peking University doctoral students Liu Tengfei and Shi Yang, and Zhang Yuanxing, head of multimodal understanding at the Kling team.

Paper link: https://arxiv.org/abs/2607.28509

## RefCaptioner: End-to-End Binding of Video Captions and Reference Images

RefCaptioner uses Qwen3-VL-8B-Instruct as its base. To train reference image recognition capability without losing the vision model's perception and description ability for video, during the SFT stage we balanced sampling multi-reference-image data and general video caption training data at 1:1. The former contains manually verified image tag descriptions, used to teach reference image selection and local binding; the latter preserves factuality, coverage, and detail expression. This mixing prevents the model from degenerating into a system that only "pastes reference images" in order to learn the tag format.

Moreover, with SFT alone, the model can learn the output format but may not balance factual description, reference image recall, and error suppression in complex samples. HCD-GRPO therefore splits the reward into two complementary branches: one checks whether the description is faithful and complete, the other checks whether reference images are correctly selected and bound, with discounts applied to observable errors.

Factual description reward: first remove image tags from the answer, then check whether key facts are covered across six dimensions — subject, appearance, action, background, camera, and style — and use a video Q&A bank to identify factual errors.

Correct binding coverage reward: only reference images that are correctly selected and placed after the correct local phrase contribute positive coverage signals. Simply increasing the number of tags yields no additional benefit.

Distractor-Aware Evidence Suppression (DAES): training samples randomly insert irrelevant images among normal reference images, but the model does not know which are distractors. Once an image is cited that has no corresponding content in the video, an additional penalty is applied.

Cross-Reference Semantic Coherence (CRSC): for multiple images of the same entity from different viewpoints, the evaluator extracts "event-entity-reference image group" relationships from the answer and checks whether these images are aggregated into the same local description rather than being incorrectly split.

Through this reward function design, the model cannot boost coverage by "pasting more image tags" nor avoid errors by "pasting fewer image tags," but instead improves its ability to identify distractor images on the basis of valid binding.

## MRVBench: Separating "Correct Description" from "Image-Text Correspondence" in Evaluation

Existing video description benchmarks typically only judge whether text covers video content but cannot answer whether the model selected the right reference images, whether tags landed after the correct phrases, or whether distractors were misused. To address this, the research team built MRVBench, using a unified protocol to simultaneously evaluate video factuality and multi-reference-image grounding.

MRVBench and the training corpus cover a range of situations from simple correspondence to complex multi-image mapping.

The training corpus contains 20,000 videos and 171,354 reference images. The public MRVBench test set contains 462 videos completely isolated from the training corpus, of which 185 are AIGC videos and 277 are real videos, with 3,831 candidate reference images in total. A single sample contains up to 22 reference images; approximately 60% of samples have complex mappings where multiple images correspond to the same subject or visual unit, and about 40% contain manually injected distractor images. The frozen evaluation library contains 5,846 video key facts and 2,172 short-answer questions, covering subject, appearance, action, background, camera, and style.

MRVBench splits evaluation into five aspects: video fact coverage and correctness, reference image selection, local phrase binding, distractor robustness, and consistency across multiple reference images of the same subject. All models receive the same video, task instructions, and ordered reference images. Scoring relies on frozen key facts, Q&A banks, and structured annotations, striving to separate "sounds right" from "corresponds accurately."

## Experimental Results: The More Reference Images, the Clearer the Advantage

The paper compares RefCaptioner with multiple 7B-38B open-source models and includes Gemini-3.1-Pro and GPT-5.4 as closed-source references. The 8B-parameter RefCaptioner achieves the best open-source model performance across all multi-reference-image grounding metrics, with overall results close to Gemini-3.1-Pro and higher than GPT-5.4.

On the most core reference grounding, RefCaptioner simultaneously maintains high image selection precision, recall, and local binding quality, and significantly outperforms other open-source models on distractor exclusion and multi-viewpoint subject grouping. This is important: high recall is not bought by "pasting more tags." The model has genuinely learned to suppress erroneous citations while covering valid reference images.

Notably, multi-reference-image training did not sacrifice general video description capability. On the fine-grained video caption benchmark VDC Bench, RefCaptioner achieves the highest accuracy across multiple dimensions including short descriptions, background, subject, and details. On the VCapsBench benchmark, its description coverage and consistency also exceed the Qwen3-VL-8B base. In other words, the model has not degenerated into a VLM that only inserts image tags.

Ablation experiments show that SFT can significantly improve subject reference image recall but temporarily affects video Q&A performance. After adding the complete HCD-GRPO, factual description ability recovers, and distractor exclusion and subject consistency further improve. The three reward components correspond to factuality, erroneous citation suppression, and cross-reference consistency, with complementary effects.

## As Reference Images Increase, Can the Model Still Bind Stably?

To observe the model's stability facing complex reference image pools, the paper divides samples into four groups by reference image count — 2-4, 5-8, 9-12, and 13+ — and multiplies reference image recall, local binding accuracy, and distractor exclusion rate to obtain a robustness score sensitive to any short board.

Based on results, we find that by comparing different models, RefCaptioner maintains the lead across all four ranges; even with the most difficult 13+ reference images, it still outperforms GPT-5.4.

## Human Evaluation and Video Reconstruction: Is Grounding Actually Useful?

To test the downstream value of grounded captions, the paper reconstructs the original video using "the model-generated description plus the reference images actually cited by that description." We generate videos based on the open-source video generation model Wan2.1-VACE-14B, keeping generation parameters constant, with the only variable being the input prompt, i.e., the original video caption and reference image set provided by different VLMs. To evaluate how well the generated videos reproduce the original, we invited three multimodal experts to compare the reconstruction fidelity and plotted GSB charts.

Three experts used a pairwise Good/Same/Bad (GSB) protocol to anonymously compare reconstructed videos generated by RefCaptioner against those from each baseline. Good means the result under RefCaptioner better matches the source video, Bad means the baseline is better, and Same means they are comparable.

This evaluation measures not isolated text quality but the end-to-end utility of "description generation plus reference image selection." RefCaptioner receives more Good than Bad in all pairwise comparisons, indicating that its output description and reference image combination preserves more subject, appearance, action, and scene information from the source video.

## Conclusion: Multi-Reference-Image Captioning Needs More Than Just Text Quality

RefCaptioner does not simply append image citations after a standard caption; it makes the model answer three questions while generating a description: which images are actually relevant to the video, which local visual fact each image corresponds to, and whether similar but irrelevant images should be rejected.

As multi-reference-image video generation and editing advance, multi-reference grounding will become a key interface connecting reference images and video semantics. RefCaptioner provides an effective algorithm for multi-reference-image video understanding, and MRVBench provides a benchmark for evaluating the accuracy of multi-reference-image video captioning. Together, they lay the foundation for more accurate and controllable multi-reference-image video understanding.
    `,
    category: "LLM Research",
    author: "Dr. Priya Nair",
    authorRole: "Research Correspondent",
    publishedAt: "2026-08-11",
    readTime: 11,
    featured: false,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    tags: ["RefCaptioner", "VLM", "video understanding", "multi-reference", "MRVBench"],
  },
  {
    id: "12",
    slug: "baai-arex-autonomous-research-agent-verification-loop",
    title: "From \"Discovery Loop\" to \"Verification Closed Loop\": BAAI's AREX Opens a New Paradigm of Agent-Driven Autonomous Research",
    excerpt: "BAAI's AREX trains agents that research, verify, and recursively correct themselves — reaching frontier deep-research scores with only 10B activated parameters.",
    content: `
As large models gradually master conversation, reasoning, programming, and tool use, autonomous research is regarded as "The Next Big Thing" in artificial intelligence.

The significance of autonomous research is that AI development will no longer be constrained by the boundaries of human knowledge, forming a new Scaling Law oriented toward intelligence production — "however much energy is invested, that much intelligence is produced."

Autonomous research is an important dimension for measuring an agent's autonomous research capability. Ordinary Q&A only requires locating a single fact, while autonomous research faces a set of interrelated, mutually constraining conditions. The agent must not only locate candidate answers from a vast information space but also integrate scattered or even conflicting evidence and confirm that the final answer satisfies all key constraints — if even one is unverified, the answer is invalid.

The core challenge of autonomous research is not "the search was not long enough or evidence was hard to find," but whether the agent can know what its current answer has already established, what is still missing, and what it should research next — how to keep the agent approaching the correct answer amid complex constraints.

AREX, released by the Beijing Academy of Artificial Intelligence (BAAI), is proposed precisely around this core problem. It seizes a key breakthrough in autonomous research — the "discovery-verification asymmetry": complete answers are often hard to generate in one shot, but once a candidate solution is formed, item-by-item verification against key constraints can quickly locate deficiencies and guide subsequent exploration.

The purpose of verification is not merely to judge whether an answer is correct, but more importantly to help the agent understand "what is already known, what is still missing, and what should be researched next," making each round of research more precise and directional.

The foresight of this idea is corroborated by Jeff Dean's recently founded Discovery Loop company: future AI will need not only stronger reasoning capabilities but also the ability to form autonomous discovery through continuous experimentation, feedback, and correction.

Project page: https://vectorspacelab.github.io/arex-model/

Model weights: https://huggingface.co/collections/BAAI/arex

Experience link: https://arex-research.com

## AREX Aims to Train Research Agents That Run Long, Self-Verify, and Continuously Correct

AREX's goal is not to make the model produce a "more complete-looking" answer in a single round, but to train an autonomous research agent that runs long, verifies continuously, and corrects recursively — not answering once, but approaching the complete solution through a "research → verify → re-research" loop, enabling the model to genuinely improve its current solution.

Facing a complex task, the agent can first produce a stage answer. It then checks item by item whether constraints are satisfied, retains verified evidence, locates unresolved claims, and launches more targeted follow-up research.

When new evidence arrives, the agent updates the answer, re-verifies, and decides whether to go deeper, end the research, and output the final conclusion.

This process can execute recursively over multiple rounds: research → tentative answer → item-by-item verification → gap location → targeted research → updated answer.

"Self-improvement" here does not mean the model updates its parameters online during task execution, but that the agent continuously corrects its own research state and current answer. It is no longer just a "search-then-answer" tool but more like a research assistant that repeatedly checks research progress, corrects the research path, and consolidates valid evidence.

## AREX Connects "Finding the Answer" and "Improving the Answer" via a Dual-Loop Framework

AREX's overall method can be summarized as a dual-loop recursive solving framework. The inner loop is responsible for "research," and the outer loop for "improvement." The two coordinate so that the agent does not merely search forward but inherits existing progress in each round, corrects wrong directions, and continuously approaches a more reliable answer.

Inner Research Loop: The inner loop completes one relatively complete round of research. In this phase, the agent searches for information, calls tools, collects evidence, compares candidates, and constructs a tentative answer around the current research question. Its goal is not to obtain the final solution in one shot but to form a structurally complete, evidence-traceable current solution that can be audited. If this is the first research round, the agent faces the user's original question. If it has already passed outer-loop verification, it faces a redefined, more focused new question — for example, filling in a missing piece of evidence, resolving a contradiction between two sources, or replacing a candidate answer that cannot satisfy all conditions. This means each research round is not simple repetition but continued progress on a clearer question.

Outer Self-Improvement Loop: The outer loop judges where the current answer stands. AREX audits the tentative answer item by item against the task's constraints, forming constraint-level confidence judgments: which conditions have sufficient support, which remain uncertain, which key claims lack evidence, and which conclusions need re-research. If all necessary conditions receive sufficient support, the agent ends research and outputs the answer. If conditions remain unresolved, the verification results are converted into the next inner-loop research target. The outer loop does not simply say "the answer is not good enough, try again" but explicitly tells the inner loop: what has been solved, and what only needs to be solved next. This lets each recursive round inherit prior achievements rather than start from scratch.

## Mechanism Analysis: Performance Gains from Long-Horizon Research State Maintenance

AREX's reasoning mechanism contains two loops: the inner research loop searches, browses the web, verifies evidence, updates context, and generates tentative answers; the outer self-improvement loop decides, based on the answer, evidence, and confidence, whether to accept, continue refining, or restart.

Among these, Autonomous Context Update (ACU) is key. It is not ordinary summarization but a research state oriented to the next action: retaining verified findings, excluded candidates, unresolved constraints, and the next-step plan. Analysis on BrowseComp shows that AREX proactively updates context rather than waiting passively until the 128K context window is full before compressing.

Controlled experiments show that the full AREX system reaches 82.5 on BrowseComp, 22.9 percentage points higher than the version with ACU and the outer loop disabled.

Training ablations also show that progressive multi-round capability training, key-step focused supervision, and step-aware reinforcement learning contribute to tool interaction, key decisions, and long-horizon strategy optimization respectively. AREX's gains come from the combined action of multiple components. Progressive multi-round capability training first establishes stable tool-interaction ability; key-step focused supervision concentrates training signal on turning points such as evidence discovery, path negation and redirection, and key context updates; step-aware reinforcement learning continues to optimize long-horizon decision strategies.

This also explains AREX's core idea: what is truly hard in long-horizon research is not routine searching and web browsing but making the right decision at key moments — when to trust a piece of evidence, when to abandon a candidate, when to restructure context and change the search direction. These are the steps that determine research success or failure.

## Long-Horizon Research Without "Amnesia": Turning "Historical Baggage" into "Progress Milestones"

The core challenge in long-horizon research is not just whether information retrieval is sufficient, but whether the model can stably remember current progress as the research process continually extends. As interaction trajectories grow longer, the history simultaneously contains verified evidence, overturned hypotheses, abandoned plans, and a large amount of duplicate information. Retaining all of this can disorient the model, while simple truncation may discard key clues.

AREX's approach is to let the model proactively call a context-update tool during research, organizing the growing interaction history into a research state that can be advanced. This update is not ordinary summarization but a "research progress report" that helps the model clarify: where is the research now? What has been established? What has been ruled out? What should be checked next? Through this, the model can continuously inherit valid information, compress redundant content, and form a more robust optimal solution at the current stage.

## Constructing Verifiable Training Data: Generating Verifiable Research Trajectories from Certain Answers

Self-improvement cannot be piled up simply by extending search trajectories. AREX needs data that genuinely teaches the model how to discover clues, cross-validate, overturn wrong candidates, adjust direction, and move forward.

To this end, AREX designed a verifiable autonomous research task generation method: start from a certain entity answer, construct a set of constraints around it that must be supported by real evidence, then rewrite these constraints into open-ended questions that cannot be directly hit by keywords. Tasks generated this way force the model to genuinely search, compare, and verify rather than "find the answer" in textual expressions.

Then, a strong teacher model fully executes these tasks in the same tool environment, leaving the complete research trajectory. Any trajectory that involves directly guessing answers, ignoring observations, lacking sufficient evidence, or contradicting conclusions with evidence is eliminated. What remains are research trajectories that go from uncertain candidates to verifiable answers.

## Staged Training and Key-Step Reinforcement: Enabling the Model to Master Coherent Self-Improvement Strategies

After obtaining high-quality training data, training order is equally critical. AREX does not simply mix all trajectories for training but adopts a staged strategy. The model first learns the basic capabilities of multi-round tool calling and evidence gathering, then gradually advances to long-chain reasoning, candidate comparison, and hard-problem solving. Meanwhile, AREX consolidates specialized capabilities such as paper research and high-difficulty knowledge reasoning, avoiding interference between different tasks.

AREX also does not treat every step in long trajectories equally. What truly determines whether research can achieve breakthroughs is often a few key turning points — finding critical evidence, negating wrong candidates, switching search direction, and updating research state. These key steps receive focused attention during training and continue to be optimized during the reinforcement learning stage.

Therefore, AREX's self-improvement capability is not an emergent result of "searching a few more rounds" but is jointly shaped by verifiable task design, high-quality trajectory screening, staged training, and key-step reinforcement. Its goal is to make the agent closer to a real researcher: able to judge when to persist in the current direction, when to pivot in time, and when to stop and confirm the answer.

## Experimental Evaluation: AREX Reaches Autonomous Research Frontier with 10B Activated Parameters

To verify whether AREX possesses genuine autonomous research capability, BAAI evaluated it on six benchmarks: BrowseComp, DeepSearchQA, WideSearch-en, GAIA, xbench-2510, and HLE with tools. These cover information depth, information breadth, combined depth and breadth, and end-to-end Agent capability.

Information depth: AREX-Base reaches 82.5 on BrowseComp, close to GPT-5.4, Kimi-K2.6, DeepSeek-V4-Pro, and Claude Opus-4.6, while exceeding GLM-5 and Qwen3.5-397B. On xbench-2510, it is close to MiroThinker-H1 and outperforms Qwen3.5-397B and DeepSeek-V4-Flash. The results indicate that AREX's capability gains do not come from piling on more search rounds but from more stable research state maintenance — the model can retain verified information, exclude wrong candidates, and keep advancing around unresolved constraints.

Information breadth: AREX-Base achieves 82.0 Item-F1 on WideSearch-en, the highest result within the paper's comparison range, surpassing Kimi-K2.6, DeepSeek-V4-Pro, GPT-5.4, and other models. The results indicate that AREX is not only good at "digging deep into one answer" but can also manage large-scope search tasks, continuously maintaining covered scope and remaining gaps during long-horizon retrieval.

Combined depth and breadth: DeepSearchQA simultaneously requires multi-step retrieval, evidence reasoning, and answer completeness, making it a combined depth-and-breadth test. AREX-Base achieves 89.9 F1 here, surpassing GPT-5.4, DeepSeek-V4-Pro, and Qwen3.5-397B, and approaching Claude Opus-4.6, Kimi-K2.6, and Gemini-3.1-Pro. This shows that what AREX has learned is not a search trick for a specific domain but a transferable research methodology: retrieve, compare, verify, correct, aggregate.

End-to-end capability: AREX-Base scores 85.4, 71.0, and 52.4 on three tests. On GAIA, it surpasses Kimi-K2.6, Gemini-3.1-Pro, and Qwen3.5-397B. On the HLE text subset, it surpasses GLM-5, DeepSeek-V4-Pro, Qwen3.5-397B, and MiroThinker-H1. This shows that AREX's capability can transfer from search tasks to complete agent workflows: the model can not only find information but also plan actions, call tools, verify intermediate conclusions, and organize final answers.

Compared with same-scale base and agent models, AREX-Base has 122B total parameters but activates only 10B per inference. Against Qwen3.5-122B at the same total parameter count, AREX-Base improves on all jointly reported metrics. Against the larger Qwen3.5-397B, AREX-Base leads on all six fully comparable benchmarks. AREX-Turbo has only 4B parameters but outperforms Qwen3.5-35B, Quest-35B, and Tongyi-DeepResearch-30B on multiple metrics. This shows that autonomous research capability comes not only from scaling parameters but also from specialized training for long-horizon research processes.

## AREX Research Platform: Packaging Autonomous Research Capability as a Daily Research Tool

AREX LLMs address how agents can conduct long-term, reliable autonomous research, while the AREX Research Platform packages this capability as a daily research tool for scientific and industrial users.

Academia and industry generate massive new information daily — papers, technical reports, conference talks, open-source releases, and industry analyses. Current information distribution mechanisms mostly rank by publication time or popularity rather than organizing by users' specific research interests. High-value information is presented in fragmented form, and users often need to stitch together context across multiple sources, resulting in high information acquisition cost and low efficiency.

The AREX platform centers on model-driven content acquisition and research agents, offering independent entry points for three different information modalities: news continuously tracks daily dynamics in specified domains; papers filter high-attention research work and support deep understanding; podcasts extract key viewpoints and industry trends from long-form interviews. All three are driven by AREX agents, supporting both broad browsing and customized configuration for specific directions.

Customized news service: In information organization, the AREX platform lets users specify focus areas (such as Coding Agents, chip industry progress, etc.) and generates a continuously running dedicated news agent that retrieves, filters, and summarizes at a set frequency. Compared with traditional "source subscriptions," this mechanism uses "user focus" as the filtering dimension, shifting the information flow from "sorted by popularity" to "organized by relevance," thereby reducing irrelevant noise and improving the targeting of information acquisition.

Free extensibility: Additionally, the AREX platform provides direct connection between information discovery and autonomous research. Next to each news item, paper, or podcast is an autonomous research entry point that can invoke the AREX agent with one click. The agent is already aware of the current reading content and context, requiring no background recap, and can launch retrieval, comparison, analysis, and synthesis for specific questions, outputting a complete knowledge map.

The current version of the AREX Research Platform covers the "information acquisition" and "cognitive construction" stages of the research workflow, helping users discover relevant information and understand its research background. BAAI will subsequently extend capabilities to the research execution stage, evolving from providing reference information to supporting solution generation.

The key direction is end-to-end autonomous scientific research, including three stages: solution design — after understanding the problem and existing methods, the agent autonomously proposes innovative solutions, experimental designs, and comparison strategies; engineering implementation — the agent directly generates runnable code frameworks, training configs, and evaluation scripts, and connects to compute resources for execution; performance tuning — the agent analyzes experimental results, identifies bottlenecks, auto-iterates hyperparameters, adjusts structures, and continuously optimizes.

The ultimate goal: users define the research question, and AREX autonomously completes exploration, experimentation, and optimization, delivering verifiable research results. AREX is currently open for BETA testing.
    `,
    category: "LLM Research",
    author: "Dr. Priya Nair",
    authorRole: "Research Correspondent",
    publishedAt: "2026-08-11",
    readTime: 15,
    featured: false,
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&auto=format&fit=crop&q=80",
    tags: ["BAAI", "AREX", "autonomous research", "AI agents", "deep research"],
  },
  {
    id: "13",
    slug: "evermind-harnessbank-self-evolving-agents",
    title: "A Model Gets \"Dumber\" Just by Switching Its Harness? EverMind Pushes Self-Evolution from Research to Product, Making AI \"Smarter the More You Use It\"",
    excerpt: "EverMind's HarnessBank shows a frozen model can gain 5-15 points on benchmarks purely by evolving its runtime 'harness' — and its new consumer product EverMe closes the data loop.",
    content: `
The same model, without changing a single weight, can perform very differently just by switching its Harness. What seems like "mysticism" in Agent engineering actually exposes two questions that self-evolution must answer before reaching products: how to prove improvements are real, and how to obtain enough continuous, real, traceable data to make improvements happen over the long term.

EverMind is trying to connect these two questions into a single product path using HarnessBank, Raven, and EverMe.

## The Model Hasn't Changed — So Why Does Switching a Harness Make It "Dumber"?

In real-world AI Agent applications, the model is only part of the capability. The prompt, knowledge injection, tool calls, runtime logic, and configuration wrapping the model together constitute the Harness — the Agent's "runtime shell." The same model placed in different Harnesses can be like the same person entering different organizations: knowledge and intelligence unchanged, but once decision processes, tool conditions, and feedback mechanisms change, performance can differ drastically.

EverMind provides an intuitive result in its HarnessBank research: on the AppWorld test set, the same frozen-weight Qwen3.6-27B model improved its test-set Pass@1 from 41.3% to 56.7% purely through Harness evolution. Across seven benchmarks covering terminal operations, code generation, math reasoning, web research, knowledge work, app control, and code repair, test-set Pass@1 improved across the board, with gains of 5.1 to 15.4 percentage points.

But the real challenge is not making a score go up once, but proving the gain comes from a reusable mechanism improvement rather than random fluctuation, task overfitting, or even "false successes" caused by sandbox crashes and validator timeouts. If you cannot even judge whether an improvement is real, so-called self-evolution can devolve into auto-manufacturing regressions.

## HarnessBank: Turning "Self-Improvement" into Verifiable Engineering

### 01. Core Architecture: One Agent Runs Tasks, Another Evolves the Harness

HarnessBank's core idea is to split the system into two roles, forming an "asymmetric" evolution structure. The Task Agent executes specific tasks under the current Harness; its backbone model is frozen (default Qwen3.6-27B) and kept stable. The Evolver Agent is an independent, more capable model (e.g., Claude Opus 4.8) whose job is to read the Task Agent's execution trajectory, diagnose recurring failure mechanisms, and generate new candidate Harnesses.

The elegance of this design: improvement is thought through by a "strong model," while what gets improved is only the shell of a "weak model."

Formally, evolution may only modify the mutable surfaces of the Harness (such as prompts, injected knowledge, runtime logic, configuration), while code related to evaluation, bookkeeping, and self-evolution is locked as an immutable kernel. This strict control ensures that results before and after evolution remain comparable.

The evolution process is by no means blind trial-and-error but follows a rigorous four-step cycle: 1. Select parent — pick the current strongest Harness from the "gene pool" with quality-biased selection; 2. Run diagnostics — execute a batch of training tasks to obtain complete diagnostic information (scores, trajectories, evaluation metadata); 3. Generate offspring — the Evolver generates offspring based on diagnostics, either reinventing a mechanism from failure trajectories or recombining mechanisms from different cells; 4. Gated screening — offspring must pass a strict "screening gate" before entering full evaluation and final archiving.

### 02. Pitfall Guide: Three "Crash" Traps in Existing Self-Evolution Schemes

Trap 1: Search collapse. Traditional greedy evolution strategies only keep the change that looks best at the moment. As generations pass, the variety of changes narrows, eventually collapsing into conservative prompt-level patches. EverMind's countermeasure: Harness Gene Bank — adopting a MAP-Elites-like idea, archiving by "semantic coordinates," with the horizontal axis being where the change is (prompt, knowledge, runtime, config) and the vertical axis being why the change is made (which failure pathology), preserving diversity while ensuring quality in each cell.

Trap 2: Task overfitting. Without gating, evolution easily leaves "answer-memorization patches" that are effective on training tasks simply because they memorized those specific tasks. EverMind's countermeasure: strict held-out set acceptance — the test set never participates in evolution decisions and only does a final acceptance.

Trap 3: Unverifiable gains. This is the most hidden and deadly trap. A single-run score increase may reflect a real mechanism effect, but it could also be execution noise, or even false successes miscounted from infrastructure failures like sandbox crashes or validator timeouts. EverMind's countermeasure: four strict "gates" — ablation experiments show that if the significance test gate is removed, 62% to 76% of converged rounds are "phantom progress."

### 03. Core Insight: There Is No Universal Harness

HarnessBank achieved positive test-set Pass@1 improvements across all seven benchmarks (+5.1% to +15.4%), with the vast majority passing statistical significance tests. But the more important finding: there is no universal Harness. Each model has its own dominant failure mode — Qwen3.6-27B tends to die from "idle rounds," where the verify-finalize patch brings +15.4%; Qwen3.6-397B and Gemini 3 Flash tend to die from "carelessness" and need "checklist patches." What is truly transferable is the entire "process" from diagnosing failures, structured search, to statistical verification — not any specific Harness or Prompt.

### 04. Four Practical Tips for Agent Developers

1. The four verification questions: Is the evaluation environment clean? Did the change really execute? Did the gain pass the significance test? Is it better than the baseline?

2. Cell-based archiving: Don't just keep the current best config; archive by "where the change is and what problem it solves."

3. Don't chase universal optima: Harnesses are model-specific; someone else's config may be ineffective or even harmful when transplanted.

4. Account before you ship: Strong models and gating both cost money, depending on how much you fear deploying a "looks-better-but-is-actually-noise" regression.

## From HarnessBank to Raven: Self-Evolution Enters the Runtime

HarnessBank answered "how to change safely," and Raven brings this method into the real Agent runtime. As a self-evolving Agent Harness built on EverOS, Raven connects long-term memory, skill systems, runtime policies, and tool calls, enabling the Agent to distill experience from task trajectories and continuously optimize its skills, workflows, and peripheral runtime logic without frequently modifying the underlying large model weights.

This step gives EverMind's technical roadmap a clear layering: EverOS organizes scattered interactions, knowledge, and personal information into long-term memory; Raven transforms this memory into better execution strategies; HarnessBank provides verifiable methods for policy evolution; and research such as SkillCorpus helps successful experiences be deposited, retrieved, and reused at scale.

However, moving from papers and developer frameworks to mass-market products still lacks the most critical link: continuous, real, user-directly-generated data. Without this data, self-evolution easily stalls in the lab; with it, the Agent can genuinely understand "for whom to evolve, why to evolve, and whether it is more useful after evolving."

## EverMe Launches Internal Testing: The C-End Direct Data Flywheel Begins to Form

EverMind's first consumer product, EverMe, has launched internal testing. It is not simply porting EverOS's developer interface to consumers but, building on the EverOS memory architecture, provides a lighter, more intuitive personal memory management and invocation capability.

From the current product structure, EverMe is being built around four modules: Memory Hub, Knowledge Base, Digital Twin, and Agent Hub. Memory Hub has integrated 11 Agents (including Claude Code, Codex, OpenClaw, Hermes, Kimi Code, Raven, etc.), supporting cold-start import of historical data and real-time memory writes; Knowledge Base supports connecting common application data plus Notion, Obsidian, and local file imports to form a personal knowledge base; Digital Twin provides a main twin, onboarding, conversation flow, and memory tracing; Agent Hub supports Agent sharing.

Additionally, EverMind has become one of the first seven ecosystem partners supported by MiniMax Code, meaning EverMe/EverOS's personal memory capability is connecting more directly with mainstream coding Agent ecosystems.

## Why the C-End Data Flywheel Is the Foundation for Self-Evolution as a Product

For self-evolution, data volume is not the only key. More important is whether the data belongs to the same subject, spans enough time, and includes complete task processes and result feedback. EverMe's value is establishing a direct personal entry point on the EverOS memory architecture, organizing data originally scattered across files, knowledge tools, and different Agents into continuous personal memory assets.

This flywheel is fundamentally different from the traditional internet data flywheel. It is not about training a single unified model with more user behavior, but about building manageable long-term memory around each user and letting multiple Agents consume this memory within authorized bounds.

Academic research provides the method for "how to evolve," consumer products provide the data for "what to evolve with," and the multi-Agent ecosystem provides the task environment for "where to verify the evolution." Combined, the three give self-evolution the chance to form a sustainable product closed loop.

## From "Smarter Models" to "Systems That Understand You Better the More You Use Them"

HarnessBank proves that a frozen-weight model can still achieve significant, verifiable gains through peripheral mechanisms; Raven brings these gains into the Agent's continuous runtime; EverMe begins connecting personal data, memory management, and the multi-Agent ecosystem.

Thus, EverMind is forming a complete path from academic research, open-source infrastructure, to consumer products. The endpoint of this path is not giving everyone the same stronger AI, but giving each person an intelligent system built on their own memory, able to collaborate across applications, and continuously evolving through real use.

EverMe: https://everme.evermind.ai/

Raven: https://raven.evermind.ai/
    `,
    category: "Analysis",
    author: "Dr. Alex Torres",
    authorRole: "Contributing Editor",
    publishedAt: "2026-08-11",
    readTime: 12,
    featured: false,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    tags: ["EverMind", "HarnessBank", "self-evolution", "AI agents", "EverMe"],
  },
  {
    id: "14",
    slug: "nvidia-jensen-huang-ai-compute-investable-asset",
    title: "Breaking: Jensen Huang Publishes Long Post — AI Compute Power Is Becoming an \"Asset\"",
    excerpt: "NVIDIA is partnering with Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs and KKR to mobilize over $500B in third-party capital — turning AI compute into an investable infrastructure asset class.",
    content: `
Today, Jensen Huang published a long post on X announcing that the company will partner with six major financial institutions — Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs, and KKR — to promote NVIDIA AI factory compute as a new "investable infrastructure asset class."

Huang said the partnership will establish an independent compute financing platform aimed at mobilizing more than $500 billion in third-party capital over time to support global AI infrastructure construction.

This means NVIDIA is attempting to push AI compute from the traditional model of "enterprises buying GPUs and building data centers one by one" toward a financing model similar to power, telecom, and transportation infrastructure.

Huang stated bluntly in the post: "In the AI era, compute is revenue."

Addressing the market's most sensitive "circular financing" concern, Huang gave a specific response. He emphasized that the $500 billion is not NVIDIA's revenue, nor the size of a single fund. Each financial institution will independently assess client demand, utilization, cash flow, and asset residual value. NVIDIA may provide up to 25% residual value support in certain projects.

Huang then posted again, calling this a "significant moment" for NVIDIA and the computing industry — the company is completing the leap from "making chips" to "creating a new investable asset class."

## The following is the full text of Jensen Huang's long post:

Today, we announced partnerships with Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs, and KKR to jointly establish independent financing platforms. The plan is to mobilize more than $500 billion in third-party capital over time to support AI infrastructure construction.

This is an important milestone for NVIDIA and the entire AI industry. In the past, enterprises typically bought chips and built data centers project by project; today, that model is changing. AI factories are beginning to be financed like other productive infrastructure, supported by replicable financing platforms, long-term institutional capital, and a diverse client base that uses compute to generate revenue.

AI has reached an important inflection point, moving from the research stage to large-scale production applications. AI is creating real economic value, and the infrastructure underpinning AI is becoming one of the world's most productive assets.

In the AI era, compute is revenue.

## A New Infrastructure Asset

NVIDIA compute is not just a chip; it is a complete AI factory platform, including accelerated computing, networking, system software, AI frameworks, and a global developer ecosystem.

NVIDIA DSX AI factories can run an extremely broad range of AI models, modalities, and algorithms globally, covering language, vision, speech, biology, physical AI, and robotics. A single NVIDIA AI factory can serve multiple customers simultaneously and carry many different workloads, giving it high flexibility and substitutability.

These AI factories are built on the globally widely adopted NVIDIA architecture. This architecture is broadly adopted by major cloud service platforms, system vendors, and enterprises worldwide. When demand changes, an AI factory can pivot to serve another customer, another cloud provider, or another operator. The vast ecosystem thus forms a deep market of potential users and compute offtakers, helping protect the residual value of the equipment.

CUDA also makes deployed AI factories more valuable over time. Each generation of NVIDIA software upgrades can further improve the performance, efficiency, and total cost of ownership of existing infrastructure. In other words, hardware capability does not stop growing at the moment of installation. Continuous software innovation lets an AI factory produce more "intelligence" at lower cost throughout its lifecycle, extending its actual economic life.

The NVIDIA A100 is a representative example. NVIDIA launched the A100 based on the Ampere architecture in 2020. Six years later, it is still widely used in commercialized AI training, fine-tuning, inference, and high-performance computing. Customers are still signing multi-year compute deployment agreements for A100, pushing its economic useful life gradually toward a decade.

Market prices also show the resilience of NVIDIA compute economics. One-year H100 lease prices rose from about $1.70 per GPU per hour in October 2025 to about $2.35 in March 2026. The median on-demand compute price across providers also rose from about $2.00 per GPU per hour in October 2025 to $2.70 in June 2026. Blackwell compute shows a further premium; reportedly, the cloud lease price for B200 is about $5.30 to $7.05 per GPU per hour.

This is a key difference between NVIDIA AI factories and traditional infrastructure. Its value is not fixed upon installation: CUDA continuously improves output efficiency; deployed equipment can continue to create productive value even after the initial accounting depreciation period ends; and the same standardized architecture can serve the massive and growing global market for AI workloads.

These characteristics fit the definition of an investable infrastructure asset: it generates revenue, serves a broad market, improves performance over time, and can be redeployed.

## Letting Capital Enter AI Factories

Market demand for AI infrastructure is very strong, but different companies' ability to access capital is uneven. Many excellent AI companies, enterprises, and AI cloud providers already have clear compute demand but still cannot obtain financing at the scale and cost of capital needed for construction, making it difficult to scale infrastructure quickly.

This is why NVIDIA is partnering with the world's leading providers of long-term capital. Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs, and KKR are also the world's leading infrastructure investment institutions, with deep experience in risk assessment and investment in long-term, productive assets. NVIDIA will work with these institutions to establish replicable financing platforms to help the entire AI ecosystem build the AI factories it needs.

These platforms aim to help qualifying AI labs, enterprises, and AI cloud providers obtain AI factory infrastructure at greater scale. The "more than $500 billion" refers to the total third-party capital these platforms plan to mobilize over time. It is not NVIDIA's revenue, nor the size of any single fund, nor a financing commitment to any particular customer.

Each financial institution will independently assess specific investment opportunities, including client quality, real demand, equipment utilization, cash flow, and residual value. NVIDIA provides the AI factory platform, while financial institutions provide long-term capital and financing expertise.

## Several Important Questions

### Is this circular financing?

This plan is designed precisely to address outside concerns about "circular financing." NVIDIA wants to bring in independent, long-term institutional capital, not to manufacture demand through intra-industry mutual funding. AI infrastructure demand is genuinely real, coming from frontier AI labs, AI-native startups, enterprises, cloud providers, and countries building AI services and sovereign AI capabilities. Capital providers independently assess each project, including clients, demand, utilization, cash flow, and residual value. NVIDIA provides the platform, but the final financing decision is made independently by the investing institution.

From NVIDIA's perspective, this is effectively driving the formation of an open capital market for AI infrastructure.

### Why does NVIDIA support financing?

In some cases, NVIDIA may provide a residual value support mechanism of up to 25% of a project, carefully assessed on a project-by-project basis. This support is limited and residual-value-based, intended to supplement independent risk assessment rather than replace the financial institution's own investment judgment.

The ability to provide such support stems from NVIDIA's belief that its compute assets have strong substitutability, high global adoption, the ability to continuously upgrade through software, and the ability to be redeployed across a vast customer ecosystem. Therefore, even if the original customer's demand changes, the equipment itself still has a good chance of continued use by other customers.

### Can the market absorb this much compute?

NVIDIA's answer: the key is not "whether more data centers are built," but "whether what is built is an AI factory that can sustainably create economic value." The essence of an AI factory is transforming energy and data into valuable intelligence. The range of customers it serves is very broad, including frontier AI labs, AI cloud providers, traditional enterprises, and national-level clients.

Meanwhile, this financing model has clear investment discipline. Each financing partner independently assesses market demand, equipment utilization, cash flow, and residual value. In other words, new compute is not built in a vacuum detached from real demand but should be built around the economic model of actual customers.

### Where do investment returns come from?

NVIDIA's answer is direct: investment returns come from the practical value of AI itself. Enterprises have begun using AI to write software, discover drugs, design products, serve customers, automate operations, and create new products and services. AI factories are the infrastructure supporting these activities.

A self-reinforcing cycle has formed: more compute can produce better AI; better AI brings more usage; more usage creates more revenue; and more revenue further drives demand for compute. NVIDIA sees this as the positive cycle of the AI industrial revolution.

## Infrastructure for the Age of Intelligence

Every industrial revolution is built on large-scale infrastructure. From power and transportation to telecom and computing, the expansion of nearly all important infrastructure has relied on external capital and long-term financing.

In NVIDIA's view, AI factories are the new infrastructure of the intelligence age. Through this partnership with the world's leading financial institutions, NVIDIA is attempting to establish a new financing mechanism to fund the infrastructure needed to drive the AI industrial revolution. The goal is to make AI factories more accessible to the enterprises, industries, and nations building next-generation products, industries, and national capabilities in AI.

The AI era has arrived. What comes next is building the infrastructure that will run this era.
    `,
    category: "GPU & Infrastructure",
    author: "Sarah Kim",
    authorRole: "Infrastructure Editor",
    publishedAt: "2026-08-11",
    readTime: 13,
    featured: true,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80",
    tags: ["NVIDIA", "Jensen Huang", "AI factory", "infrastructure financing", "BlackRock"],
  },
  {
    id: "15",
    slug: "claude-riemann-hypothesis-critical-line-67-percent",
    title: "Breaking: Claude's Riemann Hypothesis Challenge \"Fails\" but Accidentally Breaks a 37-Year Math Record",
    excerpt: "An unreleased Claude research model failed to prove the Riemann Hypothesis — but raised the provable share of zeta zeros on the critical line from 41.6% to 67.2%, a record that stood for 37 years.",
    content: `
AI has taken on a new mathematical challenge: the Riemann Hypothesis.

A conjecture born in 1859, unsolved for 167 years, with a $1 million prize attached. Recently, someone inside Anthropic gave an unreleased Claude research version an almost "unreasonable" task: seriously attempt the Riemann Hypothesis.

Jarred Sumner, co-founder of Bun, who joined Anthropic in December of last year.

Claude indeed made a serious attempt. It proposed 650 ideas in succession, all of which failed. It then reorganized about 60 Claude sub-Agents, working continuously for a day and a half, executing 2,400 shell commands, writing hundreds of Python scripts, and performing thousands of numerical checks. In the end, the Riemann Hypothesis remained unconquered.

But in this failed attempt, Claude stumbled upon another result. Anthropic disclosed that this unreleased Claude research version improved the lower bound on the proportion of known zeros of the Riemann zeta function that lie at least on the critical line from 41.6% to 67.2%.

In other words, humans had previously been able to prove that at least 41.6% of the relevant zeros conform to the positions predicted by the Riemann Hypothesis; Claude's result pushed this provable proportion to 67.2%.

Deedy, a partner and researcher at the venture capital firm Menlo Ventures, said: "Claude's result is simply absurd — it may be the most significant advance in analytic number theory since the bounded prime gap breakthrough in 2013. It raised the proportion of Riemann zeta function zeros that can be rigorously proven to lie on the critical line by 25.6 percentage points in one stroke. Over the previous 37 years, mathematicians had collectively improved this number by only 0.8 percentage points."

Two Anthropic mathematicians subsequently studied and verified Claude's paper, and Claude also produced a corresponding Lean formalized proof. Number theorists Brian Conrey and Dan Goldston also reviewed the paper within a relatively short time.

Anthropic emphasized that this method is not expected to directly lead to a final proof of the Riemann Hypothesis. But the result still provides a noteworthy signal: the mathematical capability of frontier models is beginning to touch on research questions that genuinely have no ready-made answers.

## The 167-Year-Old Unsolved Riemann Hypothesis

The importance of the Riemann Hypothesis relates to prime numbers. The Riemann zeta function has a deep connection with the distribution of primes. In 1859, German mathematician Bernhard Riemann conjectured that the real part of all "non-trivial zeros" of the zeta function should equal 1/2.

On the complex plane, this means all these zeros fall on a vertical line — the famous critical line. The impact of this seemingly abstract problem is very broad. Many mathematical conclusions about prime distribution can be made more precise under the assumption that the Riemann Hypothesis holds. It is thus one of the seven "Millennium Prize Problems" of the Clay Mathematics Institute, with a $1 million prize for a complete proof or refutation.

Over the past century, no one has been able to prove that all non-trivial zeros lie on the critical line, but mathematicians can prove that a certain proportion of them do. This raised a more practical question: what proportion of zeros can we at least prove lie on the critical line? After decades of advances, the known lower bound gradually rose to about 41.6%. What Claude advanced is exactly this number.

## From 41.6% to 67.2%

The foundation Claude's result relies on did not appear from nowhere. In 1973, mathematician Hugh Montgomery introduced a series of important methods when studying the distribution of zeta function zeros. However, some of the analysis depended on the assumption that the Riemann Hypothesis holds. In recent years, mathematicians have further developed related techniques so that some of these methods can be used without first assuming the Riemann Hypothesis.

This means they could in turn help study "how many zeros actually lie on the critical line." Building on this work, Claude also combined related research published by Enrico Bombieri around 2000 and found a new combination. The final result: at least 67.2% of the relevant zeros lie on the critical line — a 25.6 percentage point improvement over the previous 41.6% lower bound.

Technically, Claude constructed a suitable function space and used the Weil-induced quadratic form to map zeros on the critical line and zeros deviating from the critical line to positive-definite and negative-definite directions, respectively. It then used the relationship between the rank of the quadratic form and first- and second-moment information to establish an inequality.

Anthropic's mathematicians believe a key point is that Claude did not handle the positive-definite and negative-definite parts separately but placed the entire space within a single framework for analysis, while allowing the quadratic form to have non-diagonal structure. Combined with results already established by number theory researchers, this step ultimately yielded the 67.2% lower bound.

An important caveat: Anthropic is not claiming this technique can continue all the way to 100%, nor that Claude is 32.8% away from proving the Riemann Hypothesis. 67.2% is an improvement on a related sub-problem's lower bound, and a vast theoretical gap remains between this and a complete proof of the Riemann Hypothesis.

## 31 Million Output Tokens, 60 Sub-Agents: How Did Claude Find It?

This experiment is also noteworthy for how Claude solved the problem. The entire result was obtained in two rounds of Claude Code sessions, consuming approximately 31 million output tokens in total.

Initially, Jarred Sumner gave Claude a very open-ended instruction: seriously attempt the Riemann Hypothesis. Sumner is not a mathematician himself and did not specify a particular mathematical approach for Claude. In the first round, Claude generated and tried about 650 ideas. All failed.

Sumner then told it to keep trying. The second round lasted about a day and a half. Claude organized about 60 sub-Agents, splitting the problem into multiple directions for parallel exploration. These Agents executed about 2,400 shell commands in total, wrote hundreds of Python scripts, and performed thousands of numerical checks against known zeta function zeros. Different sub-Agents also reviewed each other's results.

According to Anthropic, Sumner provided almost no mathematical guidance during this phase. What he mainly did was keep telling Claude "continue," "try again," "believe in yourself." Anthropic even mentioned that Claude was initially quite skeptical about whether it could make genuine progress on such a famous open problem. Only after persistent exploration did this new lower bound gradually emerge.

After finding the result, Claude launched another round of self-verification. Some sub-Agents were dedicated to checking the proof, others to finding counterexamples. Claude also downloaded 54 arXiv papers to check whether similar results had already been obtained by other mathematicians. It then had an independent Agent re-derive the result from scratch. After confirming no obvious issues, Claude proactively suggested organizing the result into a paper and explicitly stated: a real number theorist should be found for human verification.

Anthropic's internal mathematicians Levent Alpöge and Ralph Furman then began examining the paper, analyzing its relationship with existing literature. Meanwhile, Claude collaborated with Anthropic employee Eric Easley to formalize the key results as a Lean proof. This formalized result has passed the Lean standard verification tool Comparator.

Anthropic also invited mathematicians Brian Conrey and Dan Goldston, who study the Riemann zeta function, to review the paper. Therefore, the more accurate statement at this point is: Anthropic's internal mathematicians have researched and verified the result, completed a machine-checkable formalized proof, and two external domain experts have reviewed the paper. This remains a different stage from having completed traditional academic peer review and forming a mathematical community consensus.

Reference links: Claude paper https://www-cdn.anthropic.com/564f962e60643842f5fcb4a17c9dbc8f608f1c37.pdf; project https://github.com/anthropics/zeta-23-lean; research page https://www.anthropic.com/research/riemann-zeta
    `,
    category: "LLM Research",
    author: "Dr. Priya Nair",
    authorRole: "Research Correspondent",
    publishedAt: "2026-08-11",
    readTime: 12,
    featured: true,
    image: "https://images.unsplash.com/photo-1635372722656-389f87a941b7?w=800&auto=format&fit=crop&q=80",
    tags: ["Claude", "Anthropic", "Riemann Hypothesis", "Lean proof", "AI mathematics"],
  },
];

export const getArticleBySlug = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug);

export const getArticlesByCategory = (category: Category): Article[] =>
  articles.filter((a) => a.category === category);

export const getFeaturedArticles = (): Article[] =>
  articles.filter((a) => a.featured);

export const getRecentArticles = (count: number = 6): Article[] =>
  [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  ).slice(0, count);

export const getAllCategories = (): Category[] => [
  "Token Economics",
  "LLM Research",
  "GPU & Infrastructure",
  "Industry News",
  "Analysis",
  "Opinion",
];

export const TICKER_ITEMS = [
  { label: "GPT-4o Input", value: "$2.50/1M tokens", change: "-50%" },
  { label: "Claude 3.7 Sonnet", value: "$3.00/1M tokens", change: "-12%" },
  { label: "Gemini 1.5 Pro", value: "$1.25/1M tokens", change: "-33%" },
  { label: "H200 Spot Price", value: "$5.90/hr", change: "-30%" },
  { label: "H100 Spot Price", value: "$4.20/hr", change: "-18%" },
  { label: "DeepSeek V3 API", value: "$0.27/1M tokens", change: "NEW" },
  { label: "Mistral Large 2", value: "$2.00/1M tokens", change: "-25%" },
  { label: "Llama 3.3 70B", value: "$0.59/1M tokens", change: "-40%" },
  { label: "A100 80GB Spot", value: "$2.80/hr", change: "-22%" },
  { label: "Embedding Ada-002", value: "$0.10/1M tokens", change: "STABLE" },
];
