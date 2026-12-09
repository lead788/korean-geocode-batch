'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	batchGeocode: { path: "/rest/geo_batch_geocode", method: "POST" },
	reverseGeocode: { path: "/rest/geo_reverse", method: "POST" },
	searchPlaces: { path: "/rest/geo_place_search", method: "POST" },
};

/** 대량 주소 좌표 변환 */
function batchGeocode(input, options) {
	return request(OPS.batchGeocode, input, options);
}

/** 좌표→주소·행정구역 변환 */
function reverseGeocode(input, options) {
	return request(OPS.reverseGeocode, input, options);
}

/** 장소 검색·거리 정렬 */
function searchPlaces(input, options) {
	return request(OPS.searchPlaces, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		batchGeocode: bind(batchGeocode),
		reverseGeocode: bind(reverseGeocode),
		searchPlaces: bind(searchPlaces),
	};
}

module.exports = batchGeocode;
module.exports.default = batchGeocode;
Object.assign(module.exports, { batchGeocode, reverseGeocode, searchPlaces, createClient, ApickError });
