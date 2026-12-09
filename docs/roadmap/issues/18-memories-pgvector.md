# Store memories with pgvector and a local embedder

**Labels:** `area/memory`, `size/M`, `type/feature`, `neon-memory`  
**Milestone:** v0.3 Memory and messages  
**Depends on:** #13 (draft numbers; replaced with issue numbers when filed)  

## Why
Recall needs embeddings. A local model needs no key and keeps handoff text on the machine.

## What to build
- Migration: enable `vector`; table `memories` (id, run_id, ticket_key, type in decision/rejected_option/review_finding/convention, text, source, embedding vector(384), model, superseded_by, created_at) with an HNSW index.
- `Embedder` interface; default `createLocalEmbedder()` using `@huggingface/transformers` with `Xenova/bge-small-en-v1.5`.
- `ttp memory reindex` re-embeds rows whose `model` differs from the configured one.
- Write ADR `docs/adr/0004-local-embeddings.md`.

## Acceptance criteria
- [ ] Tests (with a fake embedder) prove insert, nearest-neighbour order and that superseded rows are excluded by default.
- [ ] `npm run check` passes.

## Files likely touched
- `packages/memory/migrations/`
- `packages/memory/src/embedder.ts`
- `packages/cli/`
- `docs/adr/0004-local-embeddings.md`

## Out of scope
- Hosted embedding providers (follow-up, help wanted).
