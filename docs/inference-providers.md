---
sidebar_position: 5
---

# Inference providers

Enclava routes inference requests through providers that run models inside hardware-protected enclaves. Your prompts and responses stay encrypted during processing - the provider's infrastructure can't read them.

## Current providers

| Provider | Region | What it is |
|----------|--------|------------|
| [Private Mode](https://privatemode.ai) | EU | Single TEE provider by Edgeless Systems |
| [Redpill](https://redpill.ai) | US | Aggregator routing to multiple TEE backends |

## Private Mode

Built by [Edgeless Systems](https://www.edgeless.systems/), Private Mode runs inference on Intel SGX and AMD SEV hardware in European data centers.

The main selling points:
- Data never leaves the EU
- No logging, no storage - stateless by design
- You can verify the enclave before sending data (remote attestation)

Compliance-wise, they claim GDPR compliance (Articles 25 & 32), HIPAA eligibility, and ISO 27001. SOC 2 Type II is in progress.

Docs: [docs.privatemode.ai](https://docs.privatemode.ai)

## Redpill

Redpill takes a different approach - it's an aggregator that routes requests to various confidential compute backends. You get access to 50+ models (DeepSeek V3, Qwen, Llama, GPT-4o, Claude) through a single API.

What's interesting:
- Their codebase is open source, so you can audit it
- They provide an anonymity layer for third-party models - OpenAI or Anthropic don't see who you are
- HIPAA-ready, designed for use cases like attorney-client privilege

Docs: [docs.redpill.ai](https://docs.redpill.ai)

## What the TEE protects against

Both providers use the same basic security model:

- **Cloud operators can't see your data** - the TEE hardware isolates the enclave
- **The provider can't see your data** - end-to-end encryption into the enclave
- **No logs exist to subpoena** - zero-retention architecture
- **Network sniffing gets you nothing** - TLS plus TEE encryption

You're trusting that Intel/AMD implemented their TEE correctly and that the cryptography holds. You should also verify attestation before sending sensitive data - that's what proves you're actually talking to a real enclave.
