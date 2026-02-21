const hre = require("hardhat");

async function main() {

  const relayerAddress = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";

  // ---------------- CHAIN A ----------------

  const bridgeLockAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const governanceEmergencyAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

  const BridgeLock = await hre.ethers.getContractAt("BridgeLock", bridgeLockAddress);
  const GovernanceEmergency = await hre.ethers.getContractAt("GovernanceEmergency", governanceEmergencyAddress);

  const RELAYER_ROLE = await BridgeLock.RELAYER_ROLE();

  await BridgeLock.grantRole(RELAYER_ROLE, relayerAddress);
  console.log("BridgeLock RELAYER_ROLE granted");

  await GovernanceEmergency.grantRole(RELAYER_ROLE, relayerAddress);
  console.log("GovernanceEmergency RELAYER_ROLE granted");


  // ---------------- CHAIN B ----------------

  const wrappedTokenAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
  const bridgeMintAddress = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";

  const WrappedVaultToken = await hre.ethers.getContractAt("WrappedVaultToken", wrappedTokenAddress);
  const BridgeMint = await hre.ethers.getContractAt("BridgeMint", bridgeMintAddress);

  const MINTER_ROLE = await WrappedVaultToken.MINTER_ROLE();

  await WrappedVaultToken.grantRole(MINTER_ROLE, bridgeMintAddress);
  console.log("WrappedVaultToken MINTER_ROLE granted to BridgeMint");

  const RELAYER_ROLE_B = await BridgeMint.RELAYER_ROLE();
  await BridgeMint.grantRole(RELAYER_ROLE_B, relayerAddress);
  console.log("BridgeMint RELAYER_ROLE granted");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});