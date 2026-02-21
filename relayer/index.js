require("dotenv").config();
const { ethers } = require("ethers");

// ---------------- RPC Connections ----------------

const providerA = new ethers.JsonRpcProvider(process.env.CHAIN_A_RPC_URL);
const providerB = new ethers.JsonRpcProvider(process.env.CHAIN_B_RPC_URL);
async function waitForNode(provider, name) {
  let connected = false;
  while (!connected) {
    try {
      await provider.getBlockNumber();
      connected = true;
      console.log(`${name} connected`);
    } catch (error) {
      console.log(`${name} not ready, retrying...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
}
const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

const walletA = new ethers.Wallet(privateKey, providerA);
const walletB = new ethers.Wallet(privateKey, providerB);

// ---------------- Contract Addresses ----------------

// Chain A
const bridgeLockAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

// Chain B
const bridgeMintAddress = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";

// ---------------- Minimal ABIs ----------------

const bridgeLockABI = [
  "event Locked(address indexed user, uint256 amount)",
  "function unlock(address user, uint256 amount)"
];

const bridgeMintABI = [
  "event Burned(address indexed user, uint256 amount)",
  "function mint(address user, uint256 amount)"
];

// ---------------- Contract Instances ----------------

const bridgeLock = new ethers.Contract(
  bridgeLockAddress,
  bridgeLockABI,
  walletA
);

const bridgeMint = new ethers.Contract(
  bridgeMintAddress,
  bridgeMintABI,
  walletB
);

// ---------------- Listen for Lock on Chain A ----------------

bridgeLock.on("Locked", async (user, amount) => {
  console.log(`Locked detected on Chain A: ${user} - ${amount}`);

  try {
    const tx = await bridgeMint.mint(user, amount);
    await tx.wait();
    console.log("Minted on Chain B!");
  } catch (error) {
    console.error("Mint failed:", error);
  }
});

// ---------------- Listen for Burn on Chain B ----------------

bridgeMint.on("Burned", async (user, amount) => {
  console.log(`Burn detected on Chain B: ${user} - ${amount}`);

  try {
    const tx = await bridgeLock.unlock(user, amount);
    await tx.wait();
    console.log("Unlocked on Chain A!");
  } catch (error) {
    console.error("Unlock failed:", error);
  }
});

async function startRelayer() {
  console.log("Waiting for chains...");

  await waitForNode(providerA, "Chain A");
  await waitForNode(providerB, "Chain B");

  console.log("Relayer running...");
}

startRelayer();