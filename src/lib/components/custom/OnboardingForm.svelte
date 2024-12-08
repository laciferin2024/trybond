<script lang="ts">
	import { goto } from "$app/navigation";
	import { ChevronLeft, ChevronRight, CircleAlert, CircleCheckBig } from "lucide-svelte";
	import { AuthStore, CredentialStore, type ICredentials } from "$stores";
	import bcrypt from "bcryptjs";

	let frame = $state(1);
	let name = $state("");
	let email = $state("");
	let phone = $state("");
	let bondId = $state("");
	let pwd = $state("");
	let pwd2 = $state("");
	let isValidEmail = $derived(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
	let isValidName = $derived(/^[a-zA-Z\s\-']+$/.test(name));
	let isValidPhoneNumber = $derived(/^\+?[1-9]\d{1,14}$/.test(phone));
	let isValidPassword = $derived(pwd.length > 0 && pwd.trim() === pwd2.trim());
	let isValidBondId = $derived(bondId.trim().length > 0 ? true : false);

	let error = $state("");
	let otp = Array(6).fill("");

	// Function to focus an element
	function focusOnInit(el) {
		el.focus();
	}

	// Handle input changes and manage focus
	const handleInput = (e, index) => {
		otp[index] = e.target.value.replace(/[^0-9]/g, "");
		if (otp[index] && index < otp.length - 1) {
			// Move focus to the next input
			setTimeout(() => {
				let ele = document.querySelectorAll(".otp-input")[index + 1] as HTMLInputElement;
				ele.focus();
			});
		}
	};

	// Handle keydown events to manage focus on backspace
	const handleKeyDown = (e, index) => {
		if (e.key === "Backspace" && !otp[index] && index > 0) {
			// Move focus to the previous input
			setTimeout(() => {
				let ele = document.querySelectorAll(".otp-input")[index - 1] as HTMLInputElement;
				ele.focus();
			});
		}
	};

	//confirm the provided code
	const confirmPhoneNumber = () => {
		setTimeout(() => {
			//remove the confirmation screen
			frame += 1;
		}, 2000);
	};

	const checkCredentials = () => {
		error = "";
		if (!isValidName) {
			error = "Invalid name.";
		} else if (!isValidEmail) {
			error = "Invalid email address.";
		} else if (!isValidPassword) {
			error = "Invalid Password or password so not match.";
		} else {
			frame += 1;
		}
	};

	const getOtp = () => {
		error = "";
		if (!isValidPhoneNumber) {
			error = "Invalid phone number.";
		} else {
			//get otp and proceed
			frame += 1;
		}
	};

	const saveCredentials = () => {
		error = "";
		if (!isValidBondId) {
			error = "Invalid Bond ID";
			return;
		}

		const saltRounds = 10;
		const credentials: ICredentials = $CredentialStore;
		bcrypt.hash(pwd, saltRounds, function (err, hash) {
			if (err) throw err;
			// Store hash in your pwd database.
			console.log("Hashed pwd:", hash);

			// Verifying the pwd
			bcrypt.compare(pwd, hash, function (err, result) {
				if (err) throw err;
				console.log("Password matches:", result); // true
			});

			credentials.password = hash;
			credentials.name = name;
			credentials.email = email;
			credentials.phone = phone;
			credentials.bondId = bondId;
			credentials.onboarding_time = new Date();
			$CredentialStore = credentials;
			AuthStore.updateAuth({
				isAuthenticated: true,
			});

			// go to dashboard
			goto("/dashboard");
		});
	};
</script>

<section class="flex h-[92%] w-full flex-col justify-between px-6 py-4">
	{#if frame == 1}
		<form class=" flex flex-col gap-2">
			<h3 class=" text-xl font-semibold">Create a new Account</h3>
			<div class="gradient-border rounded-xl">
				<input
					type="text"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="Name"
					oninput={(e) => (name = e.currentTarget.value.trim())}
				/>
			</div>

			<div class="gradient-border rounded-xl">
				<input
					type="email"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="Email"
					oninput={(e) => (email = e.currentTarget.value.trim())}
				/>
			</div>
			<div class="gradient-border rounded-xl">
				<input
					type="password"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="Password"
					oninput={(e) => (pwd = e.currentTarget.value.trim())}
				/>
			</div>

			<div class="gradient-border rounded-xl">
				<input
					type="password"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="Confirm Password"
					oninput={(e) => (pwd2 = e.currentTarget.value.trim())}
				/>
			</div>
			{#if error}
				<p class="flex gap-2 text-xs text-red_primary">
					<CircleAlert size={10} /> <span>{error}</span>
				</p>
			{/if}
		</form>
	{:else if frame == 2}
		<form class=" flex flex-col gap-2">
			<h3 class=" text-xl font-semibold">Add your phone number</h3>
			<p class="text-sm">Enter you phone number to create an account</p>
			<div class="gradient-border rounded-xl">
				<input
					type="number"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="+91 55555-55555"
					oninput={(e) => (phone = e.currentTarget.value.trim())}
				/>
			</div>
			{#if error}
				<p class="flex gap-2 text-xs text-red_primary">
					<CircleAlert size={10} /> <span>{error}</span>
				</p>
			{/if}
		</form>
	{:else if frame == 3}
		<form class=" flex flex-col gap-2">
			<h3 class=" text-xl font-semibold">Confirm your number</h3>
			<p class="text-sm">Enter the OTP send to your mobile</p>
			<div class="flex gap-2">
				{#each otp as digit, index}
					<div class="gradient-border w-[16.66%] rounded-xl">
						<input
							type="text"
							value={digit}
							maxlength="1"
							class="otp-input relative z-10 h-full w-full rounded-xl border-none bg-background p-3 text-center focus:outline-none focus:ring-0"
							oninput={(e) => handleInput(e, index)}
							onkeydown={(e) => handleKeyDown(e, index)}
							use:focusOnInit
						/>
					</div>
				{/each}
			</div>

			<p class="flex gap-2 text-xs">
				Having trouble ? Request a new code in <span>00:18 </span>
			</p>
		</form>
	{:else if frame == 4}
		<div class="flex h-full flex-col items-center justify-center gap-4">
			<CircleCheckBig size={150} class="text-secondary" />
			<p class="text-lg font-semibold text-minor_text">Your Phone number is verified.</p>
		</div>
	{:else}
		<form class=" flex flex-col gap-2">
			<h3 class=" text-xl font-semibold">Set up your Bond ID</h3>
			<p class="text-sm">Create or edit your Bond ID</p>
			<div class="gradient-border rounded-xl">
				<input
					oninput={(e) => (bondId = e.currentTarget.value.trim())}
					type="text"
					class=" relative z-10 h-full w-full rounded-xl border-none bg-background p-3 focus:outline-none focus:ring-0"
					placeholder="Jack@Bond"
				/>
			</div>
			{#if error}
				<p class="flex gap-2 text-xs text-red_primary">
					<CircleAlert size={10} /> <span>{error}</span>
				</p>
			{/if}
			<p class="flex gap-2 text-xs text-red_primary">
				<CircleAlert size={10} /> <span>You can only set the Bond ID once</span>
			</p>
		</form>
	{/if}
	{#if frame == 1}
		<button
			onclick={checkCredentials}
			type="button"
			class="flex h-14 w-full gap-2 rounded-lg border-none bg-secondary text-lg font-bold text-primary shadow-none"
		>
			Next
		</button>
	{:else if frame == 2}
		<button
			onclick={getOtp}
			type="button"
			class="flex h-14 w-full gap-2 rounded-lg border-none bg-secondary text-lg font-bold text-primary shadow-none"
		>
			Next
		</button>
	{:else if frame == 3}
		<button
			onclick={() => {
				frame += 1;
				confirmPhoneNumber();
			}}
			type="button"
			class="flex h-14 w-full gap-2 rounded-lg border-none bg-secondary text-lg font-bold text-primary shadow-none"
		>
			Confirm
		</button>
	{:else if frame == 5}
		<button
			onclick={saveCredentials}
			type="button"
			class="flex h-14 w-full gap-2 rounded-lg border-none bg-secondary text-lg font-bold text-primary shadow-none"
		>
			Confirm
		</button>
	{/if}
</section>
