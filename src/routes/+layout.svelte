<script lang="ts">
	import "../app.pcss";
	import { ModeWatcher } from "mode-watcher";
	import { Toaster } from "$lib/components/ui/sonner";
	import { BondVersion } from "@config/bond";
</script>

<ModeWatcher defaultMode={"system"} />
<Toaster position="bottom-right" />

<svelte:head>
	<title>Bond:{BondVersion}</title>
	<meta
		name="description"
		content="Bond:is a decentralized application (dApp) that facilitates friend discovery in shared physical locations, such as a mall or a hall. By fostering real-world interactions and verifying these meetups, users earn TryBond Tokens as rewards."
	/>
	<meta name="keywords" content="OAuth, Web3 auth, privacy, User Discovery" />
	<meta name="author" content="Hiro, laciferin" />
	<meta name="version" content={BondVersion} />
</svelte:head>

<main class="flex h-screen w-screen flex-col items-center py-0 md:py-24">
	<div class="h-full w-full max-w-[500px] shadow-xl">
		<slot></slot>
	</div>
</main>

<style>
	@import "open-props/style";
	@import "open-props/normalize";
	@import "open-props/buttons";
	@import "@fontsource-variable/manrope";

	:global(body) {
		font-family: "Manrope Variable", sans-serif;
		height: 100%;
		width: 100%;
		/* min-width: 360px;
		min-height: 600px;
		max-width: fit-content;
		max-height: max-content; */
		overflow: clip;
		overflow-y: hidden;
		/* justify-content: center; */
		/* align-items: center; */
		/* background-color: #f0f0f0; */
		/* display: flex; */
		/* justify-self: center;
		align-items: center; */

		/* display: flex; */
	}
</style>
