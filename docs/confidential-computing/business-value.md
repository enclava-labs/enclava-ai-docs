---
sidebar_position: 2
---

# Why confidential computing matters for your business

## What it actually is

When you send data to the cloud, it gets encrypted when stored (at rest) and encrypted when transmitted (in transit). But during processing, your data sits unencrypted in memory. Anyone with sufficient access to that server—cloud provider admins, malicious insiders, someone with physical access—can read it.

Confidential computing fixes this. It encrypts data while it's being processed, using hardware-based isolation called a Trusted Execution Environment (TEE). Your data stays encrypted even in RAM.

The practical result: you can process sensitive data in someone else's cloud without that someone being able to see it.

## Why this matters for AI

Here's the problem with AI services: to use them, you send your data to someone else's infrastructure.

When you query ChatGPT or Claude with a confidential contract, the AI provider can see that contract. When a hospital wants AI to analyze patient records, every record is visible to the provider—which violates HIPAA. When a law firm wants AI to review M&A documents, those documents are exposed.

This isn't theoretical paranoia. It's why legal teams block AI adoption. It's why regulated industries use inferior on-premise models that lag years behind cloud offerings.

Confidential computing removes this barrier. The AI still works, but runs inside an encrypted enclave. The cloud provider can't see your data. Their admins can't see it. You can verify this cryptographically, not just trust a policy promise.

## Who's actually using this

### Financial services

[**Fireblocks**](https://www.fireblocks.com/blog/support-for-aws-nitro-enclaves-on-fireblocks) processes over $4 trillion in digital asset transfers for 2,000+ financial institutions. They run their multi-party computation wallet on AWS Nitro Enclaves, with secure transaction signing in isolated environments. From their announcement: "Security is foundational to our and our customers' operations, and AWS Nitro Enclaves are an important component of our multi-layered security architecture."

[**Coinbase**](https://aws.amazon.com/blogs/web3/powering-programmable-crypto-wallets-at-coinbase-with-aws-nitro-enclaves/) built their Wallet API on Nitro Enclaves for programmatic wallet management. All cryptographic operations happen inside enclaves, so private keys are isolated even from Coinbase's own infrastructure.

[**Itaú Digital Assets**](https://aws.amazon.com/solutions/guidance/secure-blockchain-key-management-with-aws-nitro-enclaves/) (Brazil's largest bank) uses Nitro Enclaves for cryptographic key management in their custody services. From their statement: "Nitro Enclaves has helped us create a safe environment for the manipulation of cryptographic keys of our cryptoassets custody services."

[**Microsoft**](https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2024-02/microsoft-azure-confidential-computing-solution-brief.pdf) moved their $25 billion payment processing to Azure Confidential Computing. Their Commerce Financial Systems achieved PCI-DSS Level 1 compliance while posting 100% of payment services on Azure.

### Healthcare

[**BeeKeeperAI**](https://www.fortanix.com/customers/beekeeperai-case-study) accelerates healthcare AI development using Fortanix confidential computing. The platform, developed at [UCSF's Center for Digital Health Innovation](https://www.ucsf.edu/news/2020/10/418736/ucsf-fortanix-intel-and-microsoft-azure-utilize-privacy-preserving-analytics), lets healthcare organizations keep sensitive patient data in their secure environment while giving third parties access to develop AI solutions—without exposing the underlying data.

[**University of Copenhagen**](https://community.intel.com/t5/Blogs/Tech-Innovation/Cloud/Intel-and-Azure-Confidential-Computing-to-the-Next-Level/post/1727765) implemented Azure Confidential VMs with Intel TDX for processing genetic and medical research data. The setup maintains GDPR compliance for highly regulated information while enabling researchers to collaborate at scale.

### Identity and password management

[**1Password**](https://1password.com/blog/aws-and-1password-innovation-in-ai-and-beyond) (100,000+ business customers) extends their end-to-end encryption into cloud processing using Nitro Enclaves. From their blog: "Secrets are protected before they ever leave the user's device, and with AWS Nitro Enclaves, they extend that encryption model into the cloud, securely processing sensitive data in isolated, attested environments."

[**Dashlane**](https://www.businesswire.com/news/home/20230418006144/en/Dashlane-Integrates-AWS-Nitro-Enclaves-to-Deliver-Enhanced-Security-to-Businesses) (20,000+ business customers) built what they call the first SSO powered by confidential computing. Their CTO Frederic Rivain: "AWS Nitro Enclaves offer an innovative way to fully isolate the encryption keys."

### Data infrastructure

[**Evervault**](https://evervault.com/blog/e3) built their entire Encryption Engine (E3) on Nitro Enclaves. All key management and cryptographic operations run exclusively inside enclaves—Evervault itself cannot access customer data. The system handles encryption for financial, healthcare, and identity applications.

## How it works (the short version)

### Hardware root of trust

The security comes from silicon, not software. AMD, Intel, and ARM all have confidential computing features baked into their processors:

**AMD SEV-SNP** encrypts entire virtual machines with memory integrity protection. The latest EPYC 9005 processors support 512 threads, 256-bit AES-XTS encryption, and over 1000 encryption keys for different VMs running simultaneously.

**Intel TDX** provides similar VM-level isolation with hardware-enforced boundaries.

**AWS Nitro Enclaves** are purpose-built isolated environments with cryptographic attestation, running on AWS's custom Nitro hardware.

**NVIDIA H100** GPUs support confidential computing with GPU memory encryption, so AI workloads stay protected even during GPU-accelerated inference.

The point: hardware-enforced security can't be bypassed by software bugs or malicious administrators. The processor itself prevents unauthorized memory access.

### Remote attestation

Before you send data to an enclave, you can verify:

1. The exact code running is what you expect (no tampering)
2. It's running on genuine, unmodified hardware
3. Proper isolation and encryption are active

This verification is cryptographic. The secure processor signs a measurement of the running environment, and you check that signature against hardware certificates. Trust is mathematical, not contractual.

### Memory encryption

All data in RAM is encrypted with AES-256. Keys are managed by the secure processor and never accessible to software or administrators. Even physical memory extraction yields only encrypted data.

## What it costs

Major cloud providers don't charge extra for confidential computing beyond standard instance costs:

- AWS Nitro Enclaves: no additional fees
- Azure Confidential VMs: standard VM pricing
- Google Confidential VMs: standard compute pricing

Performance overhead is typically 3-5% for memory encryption. Attestation adds about a second at session start. For most workloads, you won't notice.

## The compliance angle

If you're in a regulated industry, confidential computing changes the compliance conversation:

**HIPAA**: Hardware-based encryption and attestation provide technical safeguards for Protected Health Information during processing—not just storage and transmission.

**GDPR**: Articles 25 and 32 require data protection by design and appropriate technical measures. Cryptographic proof of isolation is about as strong as technical measures get.

**PCI-DSS**: Extends encryption to data in use for payment processing.

**SOC 2**: Demonstrates technical controls for confidentiality and processing integrity.

The difference from traditional compliance: you have cryptographic evidence, not just audit documentation.

## Industry adoption

The Linux Foundation's Confidential Computing Consortium includes Microsoft, Google, Intel, AMD, ARM, Meta, IBM, Red Hat, NVIDIA, Alibaba, Baidu, and Tencent as founding or premier members.

According to the [Linux Foundation's 2024 research](https://www.linuxfoundation.org/hubfs/LF%20Research/TheCaseforConfidentialComputing_062724.pdf), the primary use cases are healthcare (disease diagnostics, drug development), financial services (fraud detection, anti-money laundering), retail (customer analytics with privacy), and government (intelligence analysis, records management).

## What to do next

If you handle regulated data, proprietary algorithms, or customer PII at scale, confidential computing is worth evaluating.

Start with one workload: identify your highest-risk AI use case, run a proof of concept with AWS Nitro Enclaves or Azure Confidential VMs, and see what the integration looks like. Most platforms provide drop-in compatibility—often just changing an API endpoint.

Training investment is modest. Security teams need to understand attestation (about a week). DevOps teams need to learn enclave deployment (1-2 weeks). Development teams need API integration knowledge (a few days).

## Further reading

### Industry standards

- [Confidential Computing Consortium](https://confidentialcomputing.io/) — Linux Foundation industry standards body
- [Linux Foundation: The Case for Confidential Computing (2024)](https://www.linuxfoundation.org/hubfs/LF%20Research/TheCaseforConfidentialComputing_062724.pdf) — Business value research (PDF)
- [Future of Privacy Forum: Confidential Computing Policy Implications](https://fpf.org/wp-content/uploads/2025/04/FPF_Confidential_Computing_Digital_R3_-_2025_Update.pdf) — Policy analysis (PDF)

### Cloud provider documentation

- [AWS Nitro Enclaves](https://aws.amazon.com/ec2/nitro/nitro-enclaves/) — Implementation details
- [Azure Confidential Computing](https://azure.microsoft.com/en-us/solutions/confidential-compute/) — Microsoft's offerings
- [Azure Use Cases and Scenarios](https://learn.microsoft.com/en-us/azure/confidential-computing/use-cases-scenarios) — Detailed scenario guide
- [Google Cloud Confidential Computing](https://cloud.google.com/security/products/confidential-computing) — Confidential VMs, GKE, and Confidential Space

### Hardware specifications

- [AMD SEV Developer Documentation](https://www.amd.com/en/developer/sev.html) — SEV-SNP specifications, firmware ABI, and white papers
- [Intel TDX Documentation](https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/overview.html) — Trust Domain Extensions overview
- [NVIDIA Confidential Computing](https://developer.nvidia.com/confidential-computing) — GPU-accelerated confidential AI

### Regulatory references

- [GDPR Official Text](https://gdpr-info.eu/) — Articles 25 and 32 on technical measures
- [HIPAA Security Rule](https://www.hhs.gov/hipaa/) — Technical safeguards (45 CFR § 164.312)
- [PCI-DSS Standards](https://www.pcisecuritystandards.org/) — Requirements 3 and 4 on data protection

### Enclava resources

- [How Confidential Computing Works](/confidential-computing/how-it-works) — Technical deep dive
- [Enclava Platform Architecture](/enclava-platform/architecture) — Our implementation details
- [Privatemode.ai Overview](/confidential-computing/privatemode/overview) — Confidential LLM inference
- [NVIDIA Enclaves](/confidential-computing/nvidia-enclaves/overview) — GPU-based confidential AI
