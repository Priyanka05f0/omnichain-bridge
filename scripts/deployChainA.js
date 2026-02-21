const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  // Deploy VaultToken
  const VaultToken = await hre.ethers.getContractFactory("VaultToken");
  const vaultToken = await VaultToken.deploy();
  await vaultToken.waitForDeployment();

  console.log("VaultToken deployed at:", await vaultToken.getAddress());

  // Deploy BridgeLock
  const BridgeLock = await hre.ethers.getContractFactory("BridgeLock");
  const bridgeLock = await BridgeLock.deploy(await vaultToken.getAddress());
  await bridgeLock.waitForDeployment();

  console.log("BridgeLock deployed at:", await bridgeLock.getAddress());

  // Deploy GovernanceEmergency
  const GovernanceEmergency = await hre.ethers.getContractFactory("GovernanceEmergency");
  const governanceEmergency = await GovernanceEmergency.deploy(await bridgeLock.getAddress());
  await governanceEmergency.waitForDeployment();

  console.log("GovernanceEmergency deployed at:", await governanceEmergency.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});