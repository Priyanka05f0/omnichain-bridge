const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  // Deploy WrappedVaultToken
  const WrappedVaultToken = await hre.ethers.getContractFactory("WrappedVaultToken");
  const wrappedToken = await WrappedVaultToken.deploy();
  await wrappedToken.waitForDeployment();

  console.log("WrappedVaultToken deployed at:", await wrappedToken.getAddress());

  // Deploy BridgeMint
  const BridgeMint = await hre.ethers.getContractFactory("BridgeMint");
  const bridgeMint = await BridgeMint.deploy(await wrappedToken.getAddress());
  await bridgeMint.waitForDeployment();

  console.log("BridgeMint deployed at:", await bridgeMint.getAddress());

  // Deploy GovernanceVoting
  const GovernanceVoting = await hre.ethers.getContractFactory("GovernanceVoting");
  const governanceVoting = await GovernanceVoting.deploy(await wrappedToken.getAddress());
  await governanceVoting.waitForDeployment();

  console.log("GovernanceVoting deployed at:", await governanceVoting.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});