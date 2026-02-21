const hre = require("hardhat");

async function main() {
  const [user] = await hre.ethers.getSigners();

  const bridgeMintAddress = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";

  const BridgeMint = await hre.ethers.getContractAt(
    "BridgeMint",
    bridgeMintAddress
  );

  const amount = hre.ethers.parseEther("5");

  await BridgeMint.burn(user.address, amount);
  console.log("Burned tokens on Chain B");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});