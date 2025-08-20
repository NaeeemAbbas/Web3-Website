import { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

function App() {
  const [walletAddress, setWalletAddress] = useState("");

  async function requestAccount() {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.log("Error requesting accounts:", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  }

  async function connectWallet() {
    if (typeof window.ethereum !== "undefined") {
      await requestAccount();
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      console.log("Provider:", provider);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg bg-gray-900 border border-gray-700">
        <h1 className="text-3xl font-bold mb-6 text-center">Web3 Wallet Connect</h1>
        <p className="text-gray-400 text-center mb-4">
          Connect your MetaMask wallet to continue
        </p>

        <button
          onClick={connectWallet}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
        >
          {walletAddress ? "Wallet Connected ✅" : "Connect MetaMask"}
        </button>

        {walletAddress && (
          <div className="mt-6 bg-gray-800 p-4 rounded-lg border border-gray-700">
            <h2 className="text-lg font-semibold">Connected Wallet:</h2>
            <p className="text-gray-300 break-all">{walletAddress}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
