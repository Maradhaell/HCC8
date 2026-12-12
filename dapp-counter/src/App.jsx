import {
  useAccount,
  useConnect,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';

const CONTRACT_ADDRESS = '0x...';

const counterAbi = [
  {
    inputs: [],
    name: 'count',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'increment',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
];

function App() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { data: count } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: counterAbi,
    functionName: 'count',
  });
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isSuccess } = useWaitForTransactionReceipt({ hash });

  return (
    <div>
      <h1>Count: {count?.toString() ?? '...'}</h1>

      <button
        disabled={isPending}
        onClick={() =>
          writeContract({
            address: CONTRACT_ADDRESS,
            abi: counterAbi,
            functionName: 'increment',
          })
        }
      >
        {isPending ? 'Menunggu...' : 'Tambah (+1)'}
      </button>

      {hash && (
        <p>Hash: {hash.slice(0, 10)}... (cek di Sepolia Etherscan)</p>
      )}
      {isSuccess && <p>Berhasil! Angka sudah naik.</p>}

      {isConnected ? (
        <p>
          Terhubung: {address.slice(0, 6)}...{address.slice(-4)}
        </p>
      ) : (
        <button onClick={() => connect({ connector: connectors[0] })}>
          Connect Wallet
        </button>
      )}
    </div>
  );
}

export default App;
