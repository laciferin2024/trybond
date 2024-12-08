import bluebird from "bluebird";

export default function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export function sleep1(ms) {
	return bluebird.delay(ms);
}

// bluebird.mapSeries();

// bluebird.promisifyAll(require("mongoDB")).MongoClient;
