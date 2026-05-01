require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const privateKey = process.env.PRIVATE_KEY;
const isValidKey = privateKey && privateKey !== "your_metamask_private_key_here" && privateKey.length >= 64;

module.exports = {
  solidity: "0.8.19",
  networks: {
    ...(isValidKey && {
      sepolia: {
        url: process.env.SEPOLIA_RPC_URL,
        accounts: [privateKey.startsWith("0x") ? privateKey : `0x${privateKey}`],
      },
    }),
  },
};
