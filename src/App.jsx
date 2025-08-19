import { useState } from "react";
import { ethers } from "ethers"; // ✅ Added this line
import "./App.css";

function App() {
  const [walletAddress, setWalletAddress] = useState("");

  async function requestAccount() {
    console.log("Requesting account...");

    if (window.ethereum) {
      console.log("MetaMask is installed!");

      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.log("Error requesting accounts:", error);
      }
    } else {
      console.log("Please install MetaMask!");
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
    <>
      <div>
        <button onClick={connectWallet} className="">
          Click Me
        </button>
        <h2>Wallet Address is {walletAddress}</h2>
      </div>
    </>
  );
}

export default App;
