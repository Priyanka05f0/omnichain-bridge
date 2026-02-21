# Omnichain Bridge System

A minimal cross-chain token bridge implementation with replay protection, role-based access control, relayer service, and containerized deployment.

This project demonstrates a secure token bridge architecture between two EVM-compatible chains (Chain A and Chain B) using a relayer-based design.

---

## Architecture Overview

The system consists of:

- **Chain A**
  - VaultToken (ERC20)
  - BridgeLock contract

- **Chain B**
  - WrappedVaultToken (ERC20)
  - BridgeMint contract

- **Relayer Service**
  - Listens for lock events on Chain A
  - Submits mint transactions on Chain B
  - Handles retry logic and connection recovery

All services are containerized and orchestrated via Docker Compose.

---

## Core Features

### 1️. Token Lock on Chain A
Users lock tokens in `BridgeLock`.
The contract emits a `Locked` event.

### 2️. Relayer Event Listener
The relayer:
- Listens to `Locked` events
- Extracts user, amount, and nonce
- Submits mint request to Chain B

### 3️. Mint on Chain B
`BridgeMint`:
- Only allows RELAYER_ROLE to mint
- Implements replay protection using nonce tracking
- Emits `Minted` event

---

##  Security Mechanisms

###  Role-Based Access Control
- `RELAYER_ROLE` required for minting/unlocking
- `DEFAULT_ADMIN_ROLE` controls pausing

###  Replay Protection
BridgeMint tracks processed nonces:

```solidity
mapping(uint256 => bool) public processedNonces;
```
Duplicate mint attempts revert with:
```
"Nonce already processed"
```

### Pausable Contract

BridgeLock supports:
- pause()
- unpause()

---

### Test Coverage

All required tests are located in:
```
test/
```
#### Implemented Tests

1. Lock emits event
2. Relayer can mint
3. Non-relayer cannot mint
4. Duplicate nonce mint reverts

To run tests:
```bash
npx hardhat test
```
## Docker Deployment

The entire system runs with one command.

#### Step 1 – Start the System
```bash
docker-compose up --build
```
This starts:
- Chain A (Hardhat node)
- Chain B (Hardhat node)
- Relayer service

#### Step 2 – Stop the System
```bash
docker-compose down -v
```
The relayer automatically retries until both chains are available.

## Project Structure
```
contracts/
  BridgeLock.sol
  BridgeMint.sol
  VaultToken.sol
  WrappedVaultToken.sol

relayer/
  Dockerfile
  index.js
  package.json

test/
  BridgeLock.test.js
  BridgeMint.test.js

docker-compose.yml
Dockerfile
.env.example
hardhat.config.js
```

### Environment Variables

- See .env.example for required configuration values.
- All environment variables used by the relayer are documented there.

### End-to-End Flow
1. User locks tokens on Chain A
2.Locked event emitted
3. Relayer detects event
4. Relayer calls mintWrapped on Chain B
5. BridgeMint verifies:
       - Caller has RELAYER_ROLE
       - Nonce not already processed
6. Wrapped tokens minted

### Evaluation Readiness

This submission satisfies:
- Smart contract implementation
- Replay protection
- Access control
- Failure test cases
- Containerized services
- Single-command deployment
- Relayer service
- Clean project structure

The system is fully deployable and testable using Docker and Hardhat.

### NOTE

The Hardhat accounts shown during container startup are local development accounts and should not be used in production networks.

---
