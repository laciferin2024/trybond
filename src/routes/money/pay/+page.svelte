<script lang="ts">
	import { goto } from "$app/navigation";
	import { CircleCheckBig, CircleX, IndianRupee, MoveLeft } from "lucide-svelte";

	let frame = $state(1);
	let amount = $state("0");

	const handleInput = (e) => {
		let val = e.target.value;
		if (amount.includes(".") && val == ".") {
			return;
		}
		if (amount == "0") {
			amount = val;
		} else {
			amount = `${amount}${val}`;
		}
	};

	const deleteVal = (e) => {
		if (amount == "0") {
			return;
		} else if (amount.length == 1) {
			amount = "0";
		} else {
			amount = amount.slice(0, -1);
		}
	};
</script>

<div class="relative flex h-[8%] items-center px-4">
	<button
		onclick={() => (frame > 1 ? (frame -= 1) : goto("/dashboard"))}
		class="absolute left-3 flex h-full w-[15%] items-center justify-center border-none shadow-none"
	>
		<MoveLeft size={20} />
	</button>

	<div class="text-md flex h-full w-full items-center justify-center font-bold">Pay</div>

	{#if frame == 3}
		<button
			onclick={() => goto("/dashboard")}
			class="absolute right-0 flex h-full w-[15%] items-center justify-center border-none shadow-none"
		>
			<CircleX size={15} />
		</button>
	{/if}
</div>

{#if frame == 1}
	<section class="flex h-[92%] w-full flex-col gap-6 px-4 pb-6">
		<div class="h-[10%]">
			<form class=" flex flex-col gap-2">
				<p class="text-md font-semibold">Pay any Bond ID or number</p>
				<div class="gradient-border rounded-xl">
					<input
						type="text"
						class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
						placeholder="Jack@Bond"
					/>
				</div>
			</form>
		</div>

		<div class="flex h-[90%] w-full flex-col gap-3">
			<h3 class="text-md font-bold">Bond Users</h3>
			<div class="h-[90%] overflow-y-auto p-2">
				<div onclick={() => (frame = 2)} class="h-18 mb-3 flex gap-2 border-none shadow-none">
					<div class="flex h-full w-[90%] items-center gap-2">
						<div class="flex h-12 w-12 items-center justify-center rounded-full bg-red_shade">
							<img alt="transaction" src="/images/red_payout.svg" class="h-6 w-6" />
						</div>
						<div class="flex flex-col">
							<div class="text-sm font-bold">Hiro@bond</div>
							<div class="text-xs font-semibold text-minor_text">12 seconds ago</div>
						</div>
					</div>

					<div class="flex w-[10%] items-center justify-between">
						<div class="flex items-center justify-center rounded-xl bg-secondary px-2 py-1 text-xs">
							New
						</div>
					</div>
				</div>
				<div onclick={() => (frame = 2)} class="h-18 mb-3 flex gap-2 border-none shadow-none">
					<div class="flex h-full w-[90%] items-center gap-2">
						<div class="flex h-12 w-12 items-center justify-center rounded-full bg-secondary_shade">
							<img alt="transaction" src="/images/green_payin.svg" class="h-6 w-6" />
						</div>
						<div class="flex flex-col">
							<div class="text-sm font-bold">John@bond</div>
							<div class="text-xs font-semibold text-minor_text">12 mins ago</div>
						</div>
					</div>

					<div class="flex w-[10%] items-center justify-between">
						<div class="flex items-center justify-center rounded-xl bg-secondary px-2 py-1 text-xs">
							New
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
{:else if frame == 2}
	<section class="flex h-[92%] w-full flex-col gap-6 px-4 pb-6">
		<div class="flex h-full flex-col gap-4 pt-12">
			<div class="relative flex h-[10%] flex-col items-center justify-center gap-3">
				<div class="relative flex w-fit items-center justify-center px-6 text-3xl font-bold">
					<div class="absolute left-0 top-1">
						<IndianRupee size={18} />
					</div>
					{amount}
				</div>
				<div class="flex items-center justify-center text-sm font-semibold text-bold_minor_text">
					$10.00
				</div>
			</div>

			<div class="gradient-border h-[10%] rounded-sm">
				<div class="h-full w-full rounded-sm bg-background px-4 py-2">
					<p class="text-xs font-semibold text-secondary">Available balance</p>
					<div class="flex justify-between">
						<p class="flex gap-3 text-lg font-semibold"><IndianRupee size={18} /> 1030.00</p>
						<p class="flex items-end gap-1 text-sm">
							12.80<small class="text-xs font-semibold text-secondary">USD</small>
						</p>
					</div>
				</div>
			</div>
			<p class="block h-[10%] text-center text-xs font-semibold">
				You are sending
				<br />
				<span class="text-secondary">Eight Hundred Eight Ruppees only</span>
			</p>

			<div class="grid h-[60%] grid-cols-3">
				<button
					onclick={handleInput}
					value="1"
					class="col-span-1 border-none text-lg font-semibold shadow-none">1</button
				>
				<button
					onclick={handleInput}
					value="2"
					class="col-span-1 border-none text-lg font-semibold shadow-none">2</button
				>
				<button
					onclick={handleInput}
					value="3"
					class="col-span-1 border-none text-lg font-semibold shadow-none">3</button
				>
				<button
					onclick={handleInput}
					value="4"
					class="col-span-1 border-none text-lg font-semibold shadow-none">4</button
				>
				<button
					onclick={handleInput}
					value="5"
					class="col-span-1 border-none text-lg font-semibold shadow-none">5</button
				>
				<button
					onclick={handleInput}
					value="6"
					class="col-span-1 border-none text-lg font-semibold shadow-none">6</button
				>
				<button
					onclick={handleInput}
					value="7"
					class="col-span-1 border-none text-lg font-semibold shadow-none">7</button
				>
				<button
					onclick={handleInput}
					value="8"
					class="col-span-1 border-none text-lg font-semibold shadow-none">8</button
				>
				<button
					onclick={handleInput}
					value="9"
					class="col-span-1 border-none text-lg font-semibold shadow-none">9</button
				>
				<button
					onclick={handleInput}
					value="."
					class="col-span-1 border-none text-lg font-semibold shadow-none">.</button
				>
				<button
					onclick={handleInput}
					value="0"
					class="col-span-1 border-none text-lg font-semibold shadow-none">0</button
				>
				<button
					onclick={deleteVal}
					value="<"
					class="col-span-1 border-none text-lg font-semibold shadow-none">{"<"}</button
				>
			</div>

			<button
				onclick={() => (frame = 3)}
				type="button"
				class="text-md flex h-14 w-full gap-2 rounded-lg border-none bg-secondary font-bold text-primary shadow-none"
			>
				Continue
			</button>
		</div>
	</section>
{:else if frame == 3}
	<section class="flex h-[92%] w-full flex-col gap-6 px-4 pb-6">
		<div class="flex h-full flex-col gap-4 pt-12">
			<div class="relative flex h-[10%] flex-col items-center justify-center gap-3">
				<div class="relative flex w-fit items-center justify-center px-6 text-3xl font-bold">
					<div class="absolute left-0 top-1">
						<IndianRupee size={18} />
					</div>
					880
				</div>
				<div class="flex items-center justify-center text-sm font-semibold text-bold_minor_text">
					$10.00
				</div>
			</div>

			<div class="flex h-[40%] flex-col items-center justify-center gap-4">
				<CircleCheckBig size={150} class="text-secondary" />
				<p class="text-center text-xs font-semibold text-minor_text">
					Your payment of <span class="text-secondary"
						>Rupees One Thousand Two Hundred Thirty Four</span
					> is Successful !
				</p>
			</div>
		</div>
	</section>
{/if}
