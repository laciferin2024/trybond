<script lang="ts">
	import { goto } from "$app/navigation";
	import Header from "@/src/lib/components/custom/Header.svelte";
	import { ChevronRight, IndianRupee, MoveDownLeft, Plus, QrCode, Send } from "lucide-svelte";
</script>

<Header />

<section class="flex h-[92%] w-full flex-col gap-2 px-4 pb-3 pt-6">
	<div class="h-[30%] rounded-2xl border-2 border-primary bg-secondary px-6 pb-4 pt-6">
		<div class="h-[50%]">
			<div class="text-sm font-bold text-bold_minor_text">Account balance</div>
			<div class="flex h-fit items-center justify-between gap-6">
				<div class="text-lg font-bold">₹1,300,000</div>
				<div class="flex h-full items-center gap-1">
					<img src="/images/usdt.png" alt="usdt logo" class="h-4 w-4" />
					<span class="text-sm font-semibold">12.58 <small class="text-gray-700">usdt</small></span>
				</div>
			</div>
		</div>
		<div class="grid h-[50%] grid-cols-4 gap-2">
			<div class="col-span-1 flex h-full flex-col items-center justify-center gap-2">
				<div
					class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary"
				>
					<Plus size={20} />
				</div>
				<p class="text-xs font-bold text-bold_minor_text">Add</p>
			</div>
			<div class="col-span-1 flex h-full flex-col items-center justify-center gap-2">
				<div
					class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary"
				>
					<Send size={18} />
				</div>
				<p class="text-xs font-bold text-bold_minor_text">Pay</p>
			</div>
			<div class="col-span-1 flex h-full flex-col items-center justify-center gap-2">
				<div
					class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary"
				>
					<QrCode size={20} />
				</div>
				<p class="text-xs font-bold text-bold_minor_text">Scan</p>
			</div>
			<div class="col-span-1 flex h-full flex-col items-center justify-center gap-2">
				<div
					class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary"
				>
					<MoveDownLeft size={20} />
				</div>
				<p class="text-xs font-bold text-bold_minor_text">Receive</p>
			</div>
		</div>
	</div>

	<div class="flex h-[20%] w-full flex-col gap-3">
		<h3 class="text-md block h-[10%] font-bold">Processing</h3>
		<div class="h-[90%] w-[90%] rounded-lg border-2 p-2">
			<div class="flex h-[50%] gap-2">
				<div class="flex h-12 w-12 items-center justify-center rounded-full bg-black_shade">
					<img alt="transaction" src="/images/black_payout.svg" class="h-6 w-6" />
				</div>
				<div class="flex flex-col">
					<div class="text-md font-bold">Deposit USDT</div>
					<div class="text-xs">few seconds ago</div>
				</div>
				<div class="h-fit rounded-sm bg-orange_primary px-3 py-1 text-xs font-semibold text-white">
					Paid
				</div>
			</div>

			<div class="flex h-[50%] items-center justify-between pt-4">
				<div class="flex h-full items-center gap-2">
					<p class="text-xs">14.3522</p>
					<div class="flex h-4 w-4 items-center justify-center rounded-full bg-secondary">
						<img alt="usdt" src="/images/usdt_t.png" class="w-4" />
					</div>
					<p class="text-xs">for, 1200</p>
					<div class="flex h-4 w-4 items-center justify-center rounded-full bg-secondary">
						<IndianRupee size={10} />
					</div>
				</div>

				<ChevronRight size={20} />
			</div>
		</div>
	</div>

	<div class="flex h-[40%] w-full flex-col gap-3">
		<h3 class="text-md pt-2 font-bold">Completed</h3>
		<div class="h-[90%] overflow-y-auto p-2">
			<div class="mb-3 flex h-14 gap-2">
				<div class="flex h-full w-[70%] items-center gap-2">
					<div class="flex h-12 w-12 items-center justify-center rounded-full bg-red_shade">
						<img alt="transaction" src="/images/red_payout.svg" class="h-6 w-6" />
					</div>
					<div class="flex flex-col">
						<div class="text-md font-bold">Eric@bond</div>
						<div class="text-xs font-semibold text-minor_text">12 mins ago</div>
					</div>
				</div>

				<div class="flex w-[30%] items-center justify-end space-x-3">
					<p class="text-sm font-bold"><span class="text-red_primary">+</span> 1,200</p>
					<div class="flex h-6 w-6 items-center justify-center rounded-full bg-black_shade">
						<IndianRupee size={12} />
					</div>
				</div>
			</div>
			<div class="mb-3 flex h-14 gap-2">
				<div class="flex h-full w-[70%] items-center gap-2">
					<div class="flex h-12 w-12 items-center justify-center rounded-full bg-secondary_shade">
						<img alt="transaction" src="/images/green_payin.svg" class="h-6 w-6" />
					</div>
					<div class="flex flex-col">
						<div class="text-md font-bold">John@bond</div>
						<div class="text-xs font-semibold text-minor_text">12 mins ago</div>
					</div>
				</div>

				<div class="flex w-[30%] items-center justify-end space-x-3">
					<p class="text-sm font-bold"><span class="text-secondary">+</span> 1,200</p>
					<div class="flex h-6 w-6 items-center justify-center rounded-full bg-black_shade">
						<IndianRupee size={12} />
					</div>
				</div>
			</div>
			<div class="mb-3 flex h-14 gap-2">
				<div class="flex h-full w-[70%] items-center gap-2">
					<div class="flex h-12 w-12 items-center justify-center rounded-full bg-secondary_shade">
						<img alt="transaction" src="/images/green_payin.svg" class="h-6 w-6" />
					</div>
					<div class="flex flex-col">
						<div class="text-md font-bold">Eric@bond</div>
						<div class="text-xs font-semibold text-minor_text">12 mins ago</div>
					</div>
				</div>

				<div class="flex w-[30%] items-center justify-end space-x-3">
					<p class="text-sm font-bold"><span class="text-secondary">+</span> 1,200</p>
					<div class="flex h-6 w-6 items-center justify-center rounded-full bg-black_shade">
						<IndianRupee size={12} />
					</div>
				</div>
			</div>
			<div class="mb-3 flex h-14 gap-2">
				<div class="flex h-full w-[70%] items-center gap-2">
					<div class="flex h-12 w-12 items-center justify-center rounded-full bg-secondary_shade">
						<img alt="transaction" src="/images/green_payin.svg" class="h-6 w-6" />
					</div>
					<div class="flex flex-col">
						<div class="text-md font-bold">Eric@bond</div>
						<div class="text-xs font-semibold text-minor_text">12 mins ago</div>
					</div>
				</div>

				<div class="flex w-[30%] items-center justify-end space-x-3">
					<p class="text-sm font-bold"><span class="text-secondary">+</span> 1,200</p>
					<div class="flex h-6 w-6 items-center justify-center rounded-full bg-black_shade">
						<IndianRupee size={12} />
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="flex h-[10%] w-full items-end gap-2">
		<button
			type="button"
			onclick={() => goto("/money/pay")}
			class="text-md flex h-fit w-[50%] gap-2 rounded-lg border-primary bg-secondary py-2 font-bold text-primary hover:outline-none hover:ring-0"
		>
			<span class=" h-fit w-fit rounded-full bg-primary text-secondary">
				<img alt="pay" src="/images/pay.svg" class="w-8 p-2" />
			</span>
			<span>Pay</span>
		</button>

		<button
			type="button"
			onclick={() => goto("/money/rcv")}
			class="text-md flex h-fit w-[50%] gap-2 rounded-lg border-primary bg-primary py-2 font-bold text-white hover:outline-none hover:ring-0"
		>
			<span class=" h-fit w-fit rounded-full bg-secondary">
				<img alt="pay" src="/images/receive.svg" class="w-8 p-2" />
			</span>
			<span>Receive</span>
		</button>
	</div>
</section>
