import { Hex, createWalletClient, encodeFunctionData, http, parseAbi, zeroAddress } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { polygonAmoy } from "viem/chains";
import { createSmartAccountClient } from "@biconomy/account";

const bundlerUrl =
	"https://bundler.biconomy.io/api/v2/80002/nJPK7B3ru.dd7f7861-190d-41bd-af80-6877f74b8f44"; // Found at https://dashboard.biconomy.io

export const createAccountAndMintNft = async () => {
	// ----- 1. Generate EOA from private key
	const privKey = "0xe312048219bf03ec22a7b78bccea88b7a255a1695d17d71c0d55c09f8a78c1de";
	const account = privateKeyToAccount(privKey);
	const client = createWalletClient({
		account,
		chain: polygonAmoy,
		transport: http(),
	});
	const eoa = client.account.address;
	console.log(`EOA address: ${eoa}`);

	// ------ 2. Create biconomy smart account instance
	const smartAccount = await createSmartAccountClient({
		signer: client,
		bundlerUrl,
	});
	const saAddress = await smartAccount.getAccountAddress();
	console.log("SA Address", saAddress);

	try {
		const nftAddress = "0x1758f42Af7026fBbB559Dc60EcE0De3ef81f665e";
		const parsedAbi = parseAbi(["function safeMint(address _to)"]);
		const nftData = encodeFunctionData({
			abi: parsedAbi,
			functionName: "safeMint",
			args: [saAddress as Hex],
		});

		// ------ 4. Send transaction
		const userOpResponse = await smartAccount.sendTransaction({
			to: nftAddress,
			data: nftData,
		});
		const { transactionHash } = await userOpResponse.waitForTxHash();
		console.log("transactionHash", transactionHash);
		const userOpReceipt = await userOpResponse.wait();
		if (userOpReceipt.success == "true") {
			console.log("UserOp receipt", userOpReceipt);
			console.log("Transaction receipt", userOpReceipt.receipt);
		}
	} catch (error: unknown) {
		if (error instanceof Error) {
			console.error("Transaction Error:", error.message);
		}
	}
};
createAccountAndMintNft();
