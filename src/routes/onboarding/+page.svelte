<script lang="ts">
	import { BondLogo } from "@config/bond";

	import ToolTip from "@/src/lib/components/custom/ToolTip.svelte";
	import WelcomeScreens from "@/src/lib/components/custom/WelcomeScreens.svelte";
	import OnboardingForm from "@/src/lib/components/custom/OnboardingForm.svelte";

	let showForm = $state(true);
</script>

<div class="relative flex h-[8%] items-center justify-center border-b-4 border-secondary px-4">
	<a href="/" class=""
		><div class="flex h-full items-center">
			<ToolTip tip="Social Transfers Made Easy: Your ID, Your Privacy">
				<img src={BondLogo} alt="logo" class="h-28 w-28" />
				<!-- <h1 class="-ml-3 mb-0 mr-0 text-2xl font-bold">
					Bond<Badge variant="outline" class="mr-1 p-1">
						<div class="scroll-container w-[{_versionLen}ch]">
							<sub class="scroll-text font-mono text-gray-500">{_version}</sub>
						</div>
					</Badge>
				</h1> -->
			</ToolTip>
		</div></a
	>
</div>

{#if !showForm}
	<WelcomeScreens setShowForm={() => (showForm = true)} />
{:else}
	<OnboardingForm />
{/if}
