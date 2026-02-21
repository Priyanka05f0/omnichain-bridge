const hre = require("hardhat");

async function main() {
  const [user] = await hre.ethers.getSigners();

  const vaultTokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const bridgeLockAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

  const VaultToken = await hre.ethers.getContractAt("VaultToken", vaultTokenAddress);
  const BridgeLock = await hre.ethers.getContractAt("BridgeLock", bridgeLockAddress);

  const amount = hre.ethers.parseEther("10");

  // Approve BridgeLock
  await VaultToken.approve(bridgeLockAddress, amount);
  console.log("Approved tokens");

  // Lock tokens
  await BridgeLock.lock(amount);
  console.log("Tokens locked on Chain A");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});