export const DEMO_DEFAULT_NIP_PREFIX = "testEr1084";

export const DEMO_FORM_FIELD_NAMES = {
	firstName: "firstName",
	lastName: "lastName",
	email: "email",
	phoneNumber: "phoneNumber",
	nip: "nip",
	companyName: "companyName",
	estimatedYearlyRecruitmentsCount: "estimatedYearlyRecruitmentsCount",
	hasAcceptedTerms: "hasAcceptedTerms",
} as const;

export const DEMO_HIRES_DEFAULT_VALUE = "range_0_9";

export const detectDemoForm = (): boolean =>
	Boolean(
		document.querySelector("#registration-form-title") ||
			document.querySelector('[aria-labelledby="registration-form-title"]') ||
			document.querySelector('input[name="nip"]'),
	);

export interface DemoFillArgs {
	firstName: string;
	lastName: string;
	email: string;
	phoneNumber: string;
	companyName: string;
	nip: string;
	hiresValue: string;
}

export const generateNip = (prefix: string): string => {
	const normalizedPrefix = prefix.replace(/[^a-zA-Z0-9]/g, "");
	const suffixLength = Math.min(8, Math.max(0, 20 - normalizedPrefix.length));
	const digits = Array.from({ length: suffixLength }, () =>
		Math.floor(Math.random() * 10).toString(),
	).join("");
	return `${normalizedPrefix}${digits}`;
};
