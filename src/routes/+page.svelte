<script lang="ts">
	import { goto } from "$app/navigation";
	import { CredentialStore, AuthStore } from "$stores";
	import { BondVersion, BondLogo } from "@config/bond";
	//from here we redirect to required pages
	$effect(() => {
		if ($CredentialStore.loading) return;

		// goto("/dashboard"); //FIXME: remove once onboarding is stable

		setTimeout(() => {
			if (!$CredentialStore.onboarding_time) {
				goto("/onboarding");
			} else if (!$AuthStore.isAuthenticated) {
				goto("/dashboard"); //TODO: should have an auth route
			} else {
				goto("/dashboard");
			}
		}, 2000);
	});
</script>

<!-- welcome screen -->
<section class="flex h-full items-center justify-center">
	<img src={BondLogo} alt="bond logo" class="h-32 w-32" />
</section>
