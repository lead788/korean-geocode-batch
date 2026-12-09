export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface BatchGeocodeInput {
	/** 주소 목록. 최대 50건 */
	addresses: string;
	/** 주소 유형 (기본 auto) (auto, parcel, road) */
	addrType?: string;
	/** 중복 주소를 한 번만 조회 (기본 true) */
	dedupe?: boolean;
}
/** 대량 주소 좌표 변환 */
export function batchGeocode(input: BatchGeocodeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ReverseGeocodeInput {
	/** 경도 (-180~180). point 를 쓰지 않을 때 필요합니다. */
	x?: number;
	/** 위도 (-90~90). point 를 쓰지 않을 때 필요합니다. */
	y?: number;
	/** 좌표 문자열 "경도,위도" (예: 127.025,37.504) */
	point?: string;
}
/** 좌표→주소·행정구역 변환 */
export function reverseGeocode(input: ReverseGeocodeInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchPlacesInput {
	/** 장소 검색어 */
	query: string;
	/** 기준점 "경도,위도" (예: 127.025,37.504) */
	origin?: string;
	/** 기준점 경도. origin 대신 사용합니다. */
	x?: number;
	/** 기준점 위도. origin 대신 사용합니다. */
	y?: number;
	/** 반경(m), 1~5000. 주면 반경 밖 결과를 제외합니다. */
	radius?: number;
	/** 정렬 (기본 distance, 기준점이 있을 때만 적용) (distance, relevance) */
	sort?: string;
	/** 페이지 번호 (기본 1) */
	page?: number;
	/** 페이지당 결과 수 (기본 10, 최대 20) */
	size?: number;
}
/** 장소 검색·거리 정렬 */
export function searchPlaces(input: SearchPlacesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	batchGeocode(input: BatchGeocodeInput, options?: ApickOptions): Promise<ApickResponse>;
	reverseGeocode(input: ReverseGeocodeInput, options?: ApickOptions): Promise<ApickResponse>;
	searchPlaces(input: SearchPlacesInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof batchGeocode;
export default main;
