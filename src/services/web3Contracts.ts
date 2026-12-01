export const BASE_SEPOLIA_CHAIN_ID_HEX = '0x14a34'; // 84532
export const ETHEREUM_SEPOLIA_CHAIN_ID_HEX = '0xaa36a7'; // 11155111
export const POLYGON_AMOY_CHAIN_ID_HEX = '0x13882'; // 80002
export const BSC_TESTNET_CHAIN_ID_HEX = '0x61'; // 97
export const ARBITRUM_SEPOLIA_CHAIN_ID_HEX = '0x66eee'; // 421614

export const SUPPORTED_TESTNET_CHAIN_IDS = [
  BASE_SEPOLIA_CHAIN_ID_HEX,
  ETHEREUM_SEPOLIA_CHAIN_ID_HEX,
  POLYGON_AMOY_CHAIN_ID_HEX,
  BSC_TESTNET_CHAIN_ID_HEX,
  ARBITRUM_SEPOLIA_CHAIN_ID_HEX,
];

// Chặn tuyệt đối các mạng Mainnet có tiền thật
export const KNOWN_MAINNET_CHAIN_IDS = [
  '0x1',
  '1',
  '0x38',
  '56',
  '0x89',
  '137',
  '0xa4b1',
  '42161',
  '0xa',
  '10',
  '0x2105',
  '8453',
];

export const NETWORK_METADATA: Record<
  string,
  { name: string; symbol: string; explorerTxUrl: string; blockscoutBaseUrl: string }
> = {
  '0x14a34': {
    name: 'Base Sepolia Testnet',
    symbol: 'ETH',
    explorerTxUrl: 'https://sepolia.basescan.org/tx/',
    blockscoutBaseUrl: 'https://base-sepolia.blockscout.com',
  },
  '0xaa36a7': {
    name: 'Ethereum Sepolia Testnet',
    symbol: 'ETH',
    explorerTxUrl: 'https://sepolia.etherscan.io/tx/',
    blockscoutBaseUrl: 'https://eth-sepolia.blockscout.com',
  },
  '0x13882': {
    name: 'Polygon Amoy Testnet',
    symbol: 'POL',
    explorerTxUrl: 'https://amoy.polygonscan.com/tx/',
    blockscoutBaseUrl: 'https://amoy.polygonscan.com',
  },
  '0x61': {
    name: 'BNB Smart Chain Testnet',
    symbol: 'tBNB',
    explorerTxUrl: 'https://testnet.bscscan.com/tx/',
    blockscoutBaseUrl: 'https://testnet.bscscan.com',
  },
  '0x66eee': {
    name: 'Arbitrum Sepolia Testnet',
    symbol: 'ETH',
    explorerTxUrl: 'https://sepolia.arbiscan.io/tx/',
    blockscoutBaseUrl: 'https://arbitrum-sepolia.blockscout.com',
  },
};

export const VNE_CONTRACT_ADDRESSES: Record<string, { nft: string }> = {
  '0x14a34': { nft: '' },
  '0xaa36a7': { nft: '0x68320796b0763e7d13534ddf9fe5ee3513b91cfc' },
};

export const VNE_EVM_TREASURY_ADDRESS = '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199';
export const VNE_CARDANO_TESTNET_TREASURY =
  'addr_test1qz2fxv2umyhttkxyxp8x0dlpdt3k6cwng5pxj3jhsydzer3n0d3vllmyqwsx5wktcd8cc3sq835lu7drv2xwl2wywfgs68faae';

export interface TestnetSwapPackage {
  id: string;
  chainFamily: 'evm' | 'cardano';
  label: string;
  amountLabel: string;
  amountWeiHex?: string;
  vnePoints: number;
  desc: string;
}

export const TESTNET_SWAP_PACKAGES: TestnetSwapPackage[] = [
  {
    id: 'evm_starter',
    chainFamily: 'evm',
    label: 'Gói Khởi Động EVM',
    amountLabel: '0.001 tETH',
    amountWeiHex: '0x38d7ea4c68000', // 0.001 ETH
    vnePoints: 50,
    desc: 'Gửi 0.001 ETH Sepolia / Base Sepolia để nhận ngay +50 VNE Points.',
  },
  {
    id: 'evm_pro',
    chainFamily: 'evm',
    label: 'Gói Nghiên Cứu EVM',
    amountLabel: '0.005 tETH',
    amountWeiHex: '0x11c37937e08000', // 0.005 ETH
    vnePoints: 250,
    desc: 'Gửi 0.005 tETH Testnet để nhận +250 VNE Points mở khóa toàn bộ Prompt Pack.',
  },
  {
    id: 'cardano_preprod',
    chainFamily: 'cardano',
    label: 'Gói Cardano Preprod',
    amountLabel: '2 tADA',
    vnePoints: 100,
    desc: 'Chuyển 2 tADA Preprod Testnet (hoặc ký CIP-8 xác thực ví) để nhận +100 VNE Points.',
  },
];

export const VNE_CERTIFICATE_NFT_ABI = [
  {
    type: 'function',
    name: 'mintCertificate',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'recipient', type: 'address' },
      { name: 'nftType', type: 'string' },
      { name: 'title', type: 'string' },
      { name: 'milestoneStage', type: 'uint8' },
      { name: 'sha256Proof', type: 'string' },
      { name: 'uri', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'claimBookNFT',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'recipient', type: 'address' },
      { name: 'bookSlug', type: 'string' },
      { name: 'title', type: 'string' },
      { name: 'sha256Proof', type: 'string' },
      { name: 'uri', type: 'string' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'getBookClaimOwner',
    stateMutability: 'view',
    inputs: [{ name: 'bookSlug', type: 'string' }],
    outputs: [
      { name: 'owner', type: 'address' },
      { name: 'tokenId', type: 'uint256' },
    ],
  },
] as const;
