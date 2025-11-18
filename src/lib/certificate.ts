

/**
 * Blockchain-verified Digital Certificates
 * Uses Polygon for low-cost verification
 */

import { ethers } from 'ethers';
import { NFTStorage, Blob } from 'nft.storage';
import CertificateNFT from './artifacts/CertificateNFT.json';

const NFT_STORAGE_KEY = process.env.NFT_STORAGE_KEY!;
const POLYGON_RPC = process.env.POLYGON_RPC_URL!;
const PRIVATE_KEY = process.env.POLYGON_PRIVATE_KEY!; // Securely stored in AWS KMS

const provider = new ethers.providers.JsonRpcProvider(POLYGON_RPC);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// Certificate NFT contract (deployed on Polygon)
const CONTRACT_ADDRESS = process.env.CERTIFICATE_CONTRACT_ADDRESS!;
const contract = new ethers.Contract(CONTRACT_ADDRESS, CertificateNFT.abi, wallet);

export interface CertificateData {
  learnerName: string;
  saqaQualificationId: string;
  courseTitle: string;
  completionDate: string;
  nqfLevel: number;
  credits: number;
  setaAccreditation: string;
  grade: 'Pass' | 'Merit' | 'Distinction';
}

/**
 * Mint blockchain certificate with SAQA metadata
 */
export async function mintCertificate(
  learnerWalletAddress: string,
  certificateData: CertificateData
): Promise<{ txHash: string; tokenId: string; ipfsCid: string }> {
  
  // Store certificate JSON on IPFS via NFT.Storage
  const nftStorage = new NFTStorage({ token: NFT_STORAGE_KEY });
  const certificateBlob = new Blob([JSON.stringify({
    ...certificateData,
    verified_by: 'ArtsanSkills AfriQ',
    verification_url: `https://verify.artsanskills.afriq/certificate/${Date.now()}`,
    saqa_alignment: {
      verified: true,
      seta_code: certificateData.setaAccreditation,
    }
  })], { type: 'application/json' });

  const ipfsCid = await nftStorage.storeBlob(certificateBlob);

  // Mint NFT on Polygon
  const tx = await contract.mintCertificate(
    learnerWalletAddress,
    ipfsCid,
    certificateData.nqfLevel,
    certificateData.credits,
    {
      gasLimit: 200000,
      gasPrice: await provider.getGasPrice(),
    }
  );

  await tx.wait();

  return {
    txHash: tx.hash,
    tokenId: ethers.utils.keccak256(ethers.utils.toUtf8Bytes(ipfsCid)),
    ipfsCid,
  };
}
