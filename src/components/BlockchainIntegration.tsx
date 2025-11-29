import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Blocks, 
  Shield, 
  Zap, 
  CheckCircle, 
  Clock, 
  ArrowRightLeft,
  Lock,
  Globe,
  TrendingUp,
  Eye
} from 'lucide-react';

interface BlockchainIntegrationProps {
  onBack: () => void;
  user: any;
}

interface BlockchainTransaction {
  id: string;
  type: 'mint' | 'transfer' | 'retire' | 'verify';
  amount: number;
  from: string;
  to: string;
  timestamp: Date;
  blockHash: string;
  gasUsed: number;
  status: 'confirmed' | 'pending' | 'failed';
}

interface CarbonCreditNFT {
  tokenId: string;
  projectId: string;
  projectName: string;
  creditAmount: number;
  vintage: number;
  verificationStandard: string;
  mintedBy: string;
  owner: string;
  status: 'active' | 'retired' | 'locked';
  metadata: {
    location: string;
    methodology: string;
    additionalityProof: string;
    co2ReductionTons: number;
    issuanceDate: Date;
  };
}

export function BlockchainIntegration({ onBack, user }: BlockchainIntegrationProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [networkStats, setNetworkStats] = useState({
    totalCredits: 0,
    totalTransactions: 0,
    activeContracts: 0,
    networkFees: 0
  });

  // Mock blockchain data
  const [carbonNFTs, setCarbonNFTs] = useState<CarbonCreditNFT[]>([
    {
      tokenId: 'CCN-001-2024',
      projectId: 'PROJ-SOLAR-001',
      projectName: 'Rajasthan Solar Farm Project',
      creditAmount: 1000,
      vintage: 2024,
      verificationStandard: 'VCS (Verified Carbon Standard)',
      mintedBy: 'Green Verify Solutions',
      owner: user?.email || 'user@company.com',
      status: 'active',
      metadata: {
        location: 'Rajasthan, India',
        methodology: 'Solar Power Generation',
        additionalityProof: 'CDM-approved methodology',
        co2ReductionTons: 1000,
        issuanceDate: new Date('2024-01-15')
      }
    },
    {
      tokenId: 'CCN-002-2024',
      projectId: 'PROJ-FOREST-002',
      projectName: 'Karnataka Afforestation Initiative',
      creditAmount: 750,
      vintage: 2024,
      verificationStandard: 'Gold Standard',
      mintedBy: 'EcoAudit India',
      owner: user?.email || 'user@company.com',
      status: 'active',
      metadata: {
        location: 'Karnataka, India',
        methodology: 'Afforestation/Reforestation',
        additionalityProof: 'Baseline study completed',
        co2ReductionTons: 750,
        issuanceDate: new Date('2024-02-20')
      }
    }
  ]);

  const [recentTransactions, setRecentTransactions] = useState<BlockchainTransaction[]>([
    {
      id: '0x1a2b3c4d5e6f7890',
      type: 'mint',
      amount: 1000,
      from: 'Green Verify Solutions',
      to: user?.email || 'user@company.com',
      timestamp: new Date('2024-01-15'),
      blockHash: '0xabcdef1234567890',
      gasUsed: 21000,
      status: 'confirmed'
    },
    {
      id: '0x2b3c4d5e6f7890a1',
      type: 'transfer',
      amount: 250,
      from: user?.email || 'user@company.com',
      to: 'buyer@tradingcompany.com',
      timestamp: new Date('2024-01-20'),
      blockHash: '0xbcdef1234567890a',
      gasUsed: 15000,
      status: 'confirmed'
    },
    {
      id: '0x3c4d5e6f7890a1b2',
      type: 'verify',
      amount: 500,
      from: 'EcoAudit India',
      to: 'Carbon Registry Contract',
      timestamp: new Date('2024-02-01'),
      blockHash: '0xcdef1234567890ab',
      gasUsed: 35000,
      status: 'confirmed'
    }
  ]);

  useEffect(() => {
    // Simulate blockchain connection
    const connectToBlockchain = async () => {
      setIsConnected(true);
      setWalletAddress('0x742d35Cc6634C0532925a3b8D4' + Math.random().toString(36).substring(2, 8));
      
      // Load network stats
      setNetworkStats({
        totalCredits: 25840,
        totalTransactions: 1247,
        activeContracts: 23,
        networkFees: 0.02
      });
    };

    connectToBlockchain();
  }, []);

  const handleMintCredits = () => {
    const newNFT: CarbonCreditNFT = {
      tokenId: `CCN-${String(carbonNFTs.length + 1).padStart(3, '0')}-2024`,
      projectId: `PROJ-NEW-${String(carbonNFTs.length + 1).padStart(3, '0')}`,
      projectName: 'New Green Project',
      creditAmount: 500,
      vintage: 2024,
      verificationStandard: 'VCS',
      mintedBy: 'Blockchain Registry',
      owner: user?.email || 'user@company.com',
      status: 'active',
      metadata: {
        location: 'India',
        methodology: 'Renewable Energy',
        additionalityProof: 'Verified',
        co2ReductionTons: 500,
        issuanceDate: new Date()
      }
    };

    setCarbonNFTs([...carbonNFTs, newNFT]);
    
    const newTransaction: BlockchainTransaction = {
      id: '0x' + Math.random().toString(16).substring(2, 18),
      type: 'mint',
      amount: 500,
      from: 'Blockchain Registry',
      to: user?.email || 'user@company.com',
      timestamp: new Date(),
      blockHash: '0x' + Math.random().toString(16).substring(2, 18),
      gasUsed: 25000,
      status: 'confirmed'
    };

    setRecentTransactions([newTransaction, ...recentTransactions]);
    alert('✅ Carbon Credits successfully minted as NFT on blockchain!\n\nToken ID: ' + newNFT.tokenId + '\nAmount: 500 Credits\nGas Used: 25,000');
  };

  const handleTransferCredits = (tokenId: string) => {
    const recipient = prompt('Enter recipient wallet address:');
    if (!recipient) return;

    const newTransaction: BlockchainTransaction = {
      id: '0x' + Math.random().toString(16).substring(2, 18),
      type: 'transfer',
      amount: 100,
      from: user?.email || 'user@company.com',
      to: recipient,
      timestamp: new Date(),
      blockHash: '0x' + Math.random().toString(16).substring(2, 18),
      gasUsed: 18000,
      status: 'pending'
    };

    setRecentTransactions([newTransaction, ...recentTransactions]);
    
    // Simulate confirmation after 3 seconds
    setTimeout(() => {
      setRecentTransactions(prev => 
        prev.map(tx => 
          tx.id === newTransaction.id 
            ? { ...tx, status: 'confirmed' as const }
            : tx
        )
      );
    }, 3000);

    alert('🔄 Transfer initiated!\n\nRecipient: ' + recipient + '\nAmount: 100 Credits\nTransaction will be confirmed in ~30 seconds');
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'mint': return <Zap className="h-4 w-4 text-green-600" />;
      case 'transfer': return <ArrowRightLeft className="h-4 w-4 text-blue-600" />;
      case 'retire': return <Lock className="h-4 w-4 text-red-600" />;
      case 'verify': return <Shield className="h-4 w-4 text-purple-600" />;
      default: return <Blocks className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return <Badge className="bg-green-100 text-green-800">✅ Confirmed</Badge>;
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-800">⏳ Pending</Badge>;
      case 'failed': return <Badge className="bg-red-100 text-red-800">❌ Failed</Badge>;
      default: return <Badge className="bg-gray-100 text-gray-800">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                ← Back to Dashboard
              </Button>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-lg">
                  <Blocks className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    🔗 Blockchain Carbon Registry
                  </h1>
                  <p className="text-sm text-gray-600">
                    Decentralized Carbon Credit Management
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {isConnected ? (
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    {walletAddress.substring(0, 10)}...
                  </span>
                  <Badge className="bg-green-100 text-green-800">Connected</Badge>
                </div>
              ) : (
                <Button onClick={() => setIsConnected(true)}>
                  Connect Wallet
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Network Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-700">Total Credits on Chain</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {networkStats.totalCredits.toLocaleString()}
              </div>
              <p className="text-xs text-green-600 mt-1">🌱 Carbon Credits</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Blockchain Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {networkStats.totalTransactions.toLocaleString()}
              </div>
              <p className="text-xs text-blue-600 mt-1">📊 Total TXs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Smart Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {networkStats.activeContracts}
              </div>
              <p className="text-xs text-purple-600 mt-1">⚡ Active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Average Gas Fee</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {networkStats.networkFees} ETH
              </div>
              <p className="text-xs text-orange-600 mt-1">⛽ Gas Price</p>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-white p-1 rounded-lg border">
            {['overview', 'nfts', 'transactions', 'contracts'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-md transition-all ${
                  activeTab === tab 
                    ? 'bg-purple-600 text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'nfts' ? 'Carbon NFTs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>⚡ Blockchain Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                    onClick={handleMintCredits}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Mint New Carbon Credits
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full border-purple-300 text-purple-700 hover:bg-purple-50"
                    onClick={() => alert('🔍 Smart Contract Verification\n\nContract Address: 0xCarbonRegistry123...\nStatus: ✅ Verified\nAudited by: CertiK & OpenZeppelin')}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Verify Smart Contract
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => alert('📊 Blockchain Analytics\n\n• Daily Volume: 2,450 credits\n• Price Trend: +12.5%\n• Network Activity: High\n• Gas Optimization: 95%')}
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>🕒 Recent Blockchain Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.slice(0, 5).map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {getTransactionIcon(tx.type)}
                          <div>
                            <p className="font-medium capitalize">{tx.type} Transaction</p>
                            <p className="text-sm text-gray-600">
                              {tx.amount} credits • {tx.timestamp.toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        {getStatusBadge(tx.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Carbon NFTs Tab */}
        {activeTab === 'nfts' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">🎨 Carbon Credit NFTs</h2>
              <Button onClick={handleMintCredits}>
                <Zap className="h-4 w-4 mr-2" />
                Mint New NFT
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {carbonNFTs.map((nft) => (
                <Card key={nft.tokenId} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{nft.projectName}</CardTitle>
                        <p className="text-sm text-gray-600">Token ID: {nft.tokenId}</p>
                      </div>
                      <Badge className={
                        nft.status === 'active' ? 'bg-green-100 text-green-800' :
                        nft.status === 'retired' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }>
                        {nft.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">Credits</p>
                        <p className="text-2xl font-bold text-green-600">{nft.creditAmount}</p>
                      </div>
                      <div>
                        <p className="font-medium">Vintage</p>
                        <p className="text-2xl font-bold text-blue-600">{nft.vintage}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Standard:</span>
                        <span className="font-medium">{nft.verificationStandard}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{nft.metadata.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">CO₂ Reduction:</span>
                        <span className="font-medium">{nft.metadata.co2ReductionTons} tons</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleTransferCredits(nft.tokenId)}
                      >
                        <ArrowRightLeft className="h-3 w-3 mr-1" />
                        Transfer
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => alert(`🔍 NFT Details:\n\nToken ID: ${nft.tokenId}\nProject: ${nft.projectName}\nMethodology: ${nft.metadata.methodology}\nIssued: ${nft.metadata.issuanceDate.toLocaleDateString()}\nOwner: ${nft.owner}`)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>📊 Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((tx) => (
                    <div key={tx.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-3">
                          {getTransactionIcon(tx.type)}
                          <div>
                            <h4 className="font-semibold capitalize">{tx.type} Transaction</h4>
                            <p className="text-sm text-gray-600">
                              {tx.timestamp.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        {getStatusBadge(tx.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-gray-600">Amount</p>
                          <p className="font-bold">{tx.amount} credits</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-600">From</p>
                          <p className="truncate">{tx.from}</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-600">To</p>
                          <p className="truncate">{tx.to}</p>
                        </div>
                        <div>
                          <p className="font-medium text-gray-600">Gas Used</p>
                          <p className="font-bold">{tx.gasUsed.toLocaleString()}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                          Block Hash: {tx.blockHash}
                        </p>
                        <p className="text-xs text-gray-500">
                          Transaction ID: {tx.id}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Smart Contracts Tab */}
        {activeTab === 'contracts' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>⚡ Smart Contracts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-semibold">Carbon Credit Registry Contract</h4>
                        <p className="text-sm text-gray-600">Main registry for minting and managing carbon credits</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">✅ Active</Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-600">Contract Address</p>
                        <p className="font-mono bg-gray-100 p-1 rounded">0xCarbon123...</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-600">Total Supply</p>
                        <p className="font-bold">{networkStats.totalCredits.toLocaleString()} credits</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-600">Last Updated</p>
                        <p>2 hours ago</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-semibold">Trading & Escrow Contract</h4>
                        <p className="text-sm text-gray-600">Handles automated trading and secure transfers</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">✅ Active</Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-600">Contract Address</p>
                        <p className="font-mono bg-gray-100 p-1 rounded">0xTrade456...</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-600">Volume (24h)</p>
                        <p className="font-bold">2,450 credits</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-600">Fees Collected</p>
                        <p className="font-bold">12.5 ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}