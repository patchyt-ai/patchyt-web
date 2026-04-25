import Link from 'next/link'

export default function BlogPost() {
  return (
    <div className="page-wrap" style={{ maxWidth: 1100 }}>
      <div style={{ gridColumn: '1 / -1', marginBottom: 32, maxWidth: 780 }}>
        <div className="uk-eyebrow">DEEP DIVE · ML-201 · TRANSFORMERS</div>
        <h1 className="post-title">&ldquo;Attention Is All You Need&rdquo; — explained for engineers, not researchers</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--ink)', color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>SW</div>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15 }}>Sofia Walsh</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>APR 18, 2026 · 22 MIN READ · ML-201</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 240px', gap: 60, alignItems: 'start' }}>
        <article className="post-body">
          <p className="post-lede">
            The 2017 Vaswani et al. paper introduced a mechanism so simple it feels like a trick, and so powerful it became the backbone of every meaningful AI system since. Here&rsquo;s what it actually says.
          </p>
          <p>
            Most explainers throw you into notation immediately — Q, K, V matrices, softmax, scaled dot-product attention. The notation is fine once you have the intuition. Without it, you&rsquo;re just memorizing symbols.
          </p>
          <p>
            Let&rsquo;s build the intuition first. Then I&rsquo;ll show you the math, and it&rsquo;ll actually mean something.
          </p>

          <h3>The problem attention is solving</h3>
          <p>
            Before transformers, sequence models (LSTMs, GRUs) processed tokens one at a time, maintaining a fixed-size hidden state. The problem: that fixed state is a bottleneck. By the time you reach token 512, the model&rsquo;s memory of token 3 is heavily compressed. Long-range dependencies — like a pronoun referring to a noun 200 tokens back — were hard to learn.
          </p>
          <p>
            Attention solves this by letting every token directly look at every other token. No bottleneck. No compression. Just a learned relevance score between every pair.
          </p>

          <blockquote className="post-quote">
            &ldquo;Self-attention: every position in the sequence asks, &lsquo;who else in this sequence is relevant to me, and how much?&rsquo;&rdquo;
            <cite>— Paraphrase of Vaswani et al., 2017</cite>
          </blockquote>

          <h3>Queries, Keys, Values — a retrieval metaphor</h3>
          <p>
            Think of a database. A <strong>query</strong> is what you&rsquo;re searching for. <strong>Keys</strong> are the indexed labels of items in the database. <strong>Values</strong> are the actual content of those items.
          </p>
          <p>
            In self-attention, each token generates all three — Q, K, and V — by multiplying its input embedding by three learned weight matrices (W_Q, W_K, W_V). Then:
          </p>
          <ol style={{ paddingLeft: 22, margin: '12px 0 20px' }}>
            <li style={{ marginBottom: 8, lineHeight: 1.6 }}>Each token&rsquo;s Q is compared against every token&rsquo;s K via dot product → relevance score</li>
            <li style={{ marginBottom: 8, lineHeight: 1.6 }}>Scores are scaled by √d_k (dimension of K) to keep gradients stable</li>
            <li style={{ marginBottom: 8, lineHeight: 1.6 }}>Softmax converts scores to a probability distribution (weights summing to 1)</li>
            <li style={{ lineHeight: 1.6 }}>Output = weighted sum of all Vs, using those weights</li>
          </ol>
          <p>
            That&rsquo;s the whole mechanism. One pass of self-attention is O(n²) in sequence length — which is why long-context models are expensive — but everything is parallelizable, unlike RNNs.
          </p>

          <h3>Why multi-head?</h3>
          <p>
            Running attention once gives you one kind of relationship. Multi-head attention runs h independent attention heads, each with its own W_Q, W_K, W_V matrices, then concatenates and projects the outputs. Different heads learn to attend to different relationship types — syntactic dependencies, coreference, semantic similarity — in parallel.
          </p>
          <p>
            The GPT-4 architecture uses 96 attention heads. Each head specializes. Some famously track subject-verb agreement; others track which pronouns refer to which antecedents.
          </p>

          <h3>The nodes this unlocks</h3>
          <p>
            Once you have attention internalized, the following nodes become immediately accessible: positional encoding, the encoder-decoder architecture, cross-attention (where Q comes from one sequence and K/V from another), and the scaling story behind modern LLMs. Fine-tuning, LoRA, and RLHF all assume you know what you&rsquo;re tuning.
          </p>
          <p className="post-outro">
            The original paper is 15 pages. Read it after this. Section 3 (Model Architecture) and Section 3.2 (Attention) are the core. Everything else is context. You now have the intuition to actually understand it.
          </p>
        </article>

        <aside className="post-aside">
          <div className="uk-eyebrow" style={{ marginBottom: 12 }}>NODES IN THIS POST</div>
          {['ML-201 · Transformers', 'ML-202 · Attention mechanisms', 'ML-203 · Positional encoding', 'ML-301 · Fine-tuning LLMs'].map(n => (
            <Link key={n} href="/auth?mode=signup" className="post-aside-node" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px dashed var(--border)', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink)', textDecoration: 'none', letterSpacing: '0.04em' }}>
              <span>{n}</span><span>→</span>
            </Link>
          ))}
          <div style={{ marginTop: 20, padding: '14px 0', borderTop: '1px dashed var(--border)' }}>
            <div className="uk-eyebrow" style={{ marginBottom: 8 }}>REFERENCED PAPER</div>
            <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noopener" style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink)', lineHeight: 1.4, display: 'block', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Attention Is All You Need — Vaswani et al., 2017
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
