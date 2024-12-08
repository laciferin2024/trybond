import { get, writable } from "svelte/store";
import localforage from "localforage";

export interface ICredentials {
	name?: string;
	email?: string;
	phone?: string;
	loading: boolean;
	bondId: string;
	password: string;
	onboarding_time: Date | null;
}

const presistentStore = (
	storeKey,
	initVal,
	{ driver = "INDEXEDDB", storeName = "default-store", dbName = "svelte-presistent-db" } = {},
) => {
	// console.log(storeKey, initVal, driver, storeName, dbName);
	const store = writable(initVal);

	//create persistent store
	let db = localforage.createInstance({
		name: dbName,
		storeName,
		driver: localforage[driver],
	});

	//check if driver is OK
	db.ready()
		.then(function () {
			readValueToStore();
		})
		.catch(function (e) {
			store.set(undefined);
		});

	let storeReady = false;

	//read value in persistent stores
	function readValueToStore() {
		db.getItem(storeKey).then((value: ICredentials | any) => {
			if (value === null) {
				value = initVal;
			}
			storeReady = true;
			value.loading = false;
			store.set(value);
		});
	}

	//return custom store
	return {
		subscribe: store.subscribe,
		update: (value) => {
			store.update(value);

			if (storeReady) {
				db.setItem(storeKey, get(store));
			}
		},
		set: (value) => {
			store.set(value);
			if (storeReady) {
				db.setItem(storeKey, value);
			}
		},
	};
};

const initialCredentials: ICredentials = {
	name: "",
	email: "",
	phone: "",
	bondId: "",
	password: "",
	loading: true,
	onboarding_time: null,
};

export let CredentialStore = presistentStore("bond-credentials", initialCredentials, {
	dbName: "bond-credential-db",
	driver: "INDEXEDDB",
});

export default CredentialStore;
