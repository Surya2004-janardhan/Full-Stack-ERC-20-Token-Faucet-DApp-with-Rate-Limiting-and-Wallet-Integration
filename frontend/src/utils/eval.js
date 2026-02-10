import { ethers } from "ethers";
import { getProvider, getTokenContract, getFaucetContract, TOKEN_ADDRESS, FAUCET_ADDRESS } from "./contracts";

export const setupEvalInterface = () => {
  window.__EVAL__ = {
    connectWallet: async () => {
      if (!window.ethereum) throw new Error("MetaMask not installed");
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      return accounts[0];
    },

    requestTokens: async () => {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const faucet = getFaucetContract(signer);
      const tx = await faucet.requestTokens();
      const receipt = await tx.wait();
      return receipt.hash;
    },

    getBalance: async (address) => {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const token = getTokenContract(provider);
      const balance = await token.balanceOf(address);
      return balance.toString();
    },

    canClaim: async (address) => {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const faucet = getFaucetContract(provider);
      return await faucet.canClaim(address);
    },

    getRemainingAllowance: async (address) => {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const faucet = getFaucetContract(provider);
      const allowance = await faucet.remainingAllowance(address);
      return allowance.toString();
    },

    getContractAddresses: async () => {
      return {
        token: TOKEN_ADDRESS,
        faucet: FAUCET_ADDRESS
      };
    }
  };
};
