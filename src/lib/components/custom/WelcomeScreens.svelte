<script lang="ts">
	import { ChevronLeft, ChevronRight } from "lucide-svelte";
	const { setShowForm }: { setShowForm: () => void } = $props();
	let frame = $state(1);
</script>

<section class="flex h-[92%] flex-col gap-12 px-6">
	{#if frame == 1}
		<div class="flex h-[80%] flex-col items-center justify-center gap-10">
			<img alt="bond onboarding" src="/images/frame1.svg" />

			<p class="text-center">
				Bond is a decentralized application (dApp) that facilitates friend discovery in shared physical locations, such as a mall or a hall. By fostering real-world interactions and verifying these meetups, users earn TryBond Tokens as rewards.
			</p>
		</div>
	{:else if frame == 2}
		<div class="flex h-[80%] flex-col items-center justify-center gap-10">
			<img alt="bond onboarding" src="/images/frame2.svg" />

			<p class="text-center">
				Our zero-knowledge proofs ensure the confidentiality and security of your transaction
				details.
			</p>
		</div>
	{:else}
		<div class="flex h-[80%] flex-col items-center justify-center gap-10">
			<img alt="bond onboarding" src="/images/frame3.svg" />

			<p class="text-center">
				Versatile, suitable for various applications such as e-commerce, remittances, and IoT
				payments, catering to a wide range of users and use cases.
			</p>
		</div>
	{/if}

	<div class="flex h-[20%] flex-col gap-10">
		<div class="flex items-center justify-center gap-4">
			<div class={`h-4 w-4 rounded-full ${frame == 1 ? "bg-secondary" : "bg-gray-400"}`}></div>
			<div class={`h-4 w-4 rounded-full ${frame == 2 ? "bg-secondary" : "bg-gray-400"}`}></div>
			<div class={`h-4 w-4 rounded-full ${frame == 3 ? "bg-secondary" : "bg-gray-400"}`}></div>
		</div>

		<div class="flex justify-between">
			<button
				onclick={() => (frame -= 1)}
				class={`flex h-10 w-10 items-center justify-center rounded-full border-none bg-gray-300 shadow-none ${frame > 1 ? "visible" : "invisible"}`}
			>
				<ChevronLeft size={25} />
			</button>

			<button
				onclick={() => {
					if (frame < 3) {
						frame += 1;
					} else {
						//show form
						setShowForm();
					}
				}}
				class="flex h-10 w-10 items-center justify-center rounded-full border-none bg-gray-300 shadow-none"
			>
				<ChevronRight size={25} />
			</button>
		</div>
	</div>
</section>
