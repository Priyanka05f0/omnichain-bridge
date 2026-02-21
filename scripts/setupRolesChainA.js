const hre = require("hardhat");

async function main() {

  const relayerAddress = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";

  const bridgeLockAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  const governanceEmergencyAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";

  const BridgeLock = await hre.ethers.getContractAt("BridgeLock", bridgeLockAddress);
  const GovernanceEmergency = await hre.ethers.getContractAt("GovernanceEmergency", governanceEmergencyAddress);

  const RELAYER_ROLE = await BridgeLock.RELAYER_ROLE();

  await BridgeLock.grantRole(RELAYER_ROLE, relayerAddress);
  console.log("BridgeLock RELAYER_ROLE granted");

  await GovernanceEmergency.grantRole(RELAYER_ROLE, relayerAddress);
  console.log("GovernanceEmergency RELAYER_ROLE granted");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});