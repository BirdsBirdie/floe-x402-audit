# Floe Labs: x402 Onboarding & Working Capital Audit

**Objective:** End-to-end friction audit of the "First Paid Call" developer onboarding flow, focusing on working capital circuits (Borrow -> Spend -> Repay) via REST and CLI.

## 🟢 The Wins: Core Infrastructure is Solid
* **The Micro-Cents Playbook:** Seeing the platform adopt USDC on Base with fractional-cent testing is a massive win. It removes the financial friction from developer onboarding perfectly.
* **Borrowing Flow:** The instant-borrow endpoint works flawlessly. The intent registration and matching happen within seconds.
* **Proxy Routing:** When bypassing the broken UI snippets and hitting the actual production proxy (`/v1/proxy/fetch`), the x402 facilitator successfully executes the web request and returns the payload.

## 🔴 Critical Onboarding Friction Points

### 1. The "Simulated" Dead End
The dev-dashboard UI correctly labels the "First Paid Call" playground as a simulation, but it provides developers with no functional bridge to execute a live circuit. 
* **Broken Local Testing:** The `curl` snippets provided in the UI for local execution lead to dead infrastructure. The Tavily snippet yields an SSL mismatch (`SEC_E_WRONG_PRINCIPAL`) and a `404 Not Found` upon bypass. The Firecrawl snippet fails completely at the DNS level (`ENOTFOUND`).
* **The UX Disconnect:** When a developer realizes the UI snippets are broken and attempts to use the production REST endpoints outlined in the Gitbook, they hit the undocumented `X-Signature` auth wall. There is currently no documented path for a non-AgentKit developer to successfully transition from the simulated UI to a real x402 transaction.

### 2. The REST API Documentation Gap
The Gitbook claims developers can integrate via REST as an alternative to AgentKit. However, sending a raw `POST` proxy request fails with an `Unauthorized` error demanding cryptographic signatures (`X-Signature`, `X-Timestamp`, `X-Wallet-Address`). 
* **The Issue:** The AgentKit SDK handles this ECDSA signing invisibly, but the REST documentation completely omits how a developer should construct these headers manually. 

### 3. The "Roach Motel" Repayment UX
The platform makes it completely frictionless to lock up collateral and open a credit line, but provides no clear path to repay and unlock it.
* **UI Missing:** There is no "Repay" or "Close Line" button on the active dashboard. 
* **API Conflict:** Attempting to use the `v1/credit/repay` endpoint requires a numeric string `loanId`. However, the dashboard represents the position as a fluid "credit line" rather than a discrete loan, and completely hides the necessary integer ID. 
* **The Workaround:** Developers currently have to jump out of the Floe ecosystem and read their raw smart contract logs on BaseScan to find their transaction state.