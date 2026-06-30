import { firstNames } from "@/features/fill/helpers/data/firstNames";
import { lastNames } from "@/features/fill/helpers/data/lastNames";
import { phoneNumbers } from "@/features/fill/helpers/data/phoneNumbers";
import { texts } from "@/features/fill/helpers/data/texts";
import {
	DEMO_HIRES_DEFAULT_VALUE,
	generateNip,
} from "@/features/fill/profiles/demoRegistration";
import { useAppConfig } from "@/features/settings/useAppConfig";

const getRandomItem = (array: string[]) =>
	array[Math.floor(Math.random() * array.length)];

export const useDemoFill = () => {
	const { domain, nipPrefix } = useAppConfig();

	const getCurrentTab = async () => {
		const [tab] = await chrome.tabs.query({
			active: true,
			lastFocusedWindow: true,
		});
		return tab;
	};

	const isDemoFormOnPage = async (): Promise<boolean> => {
		try {
			const tab = await getCurrentTab();
			if (!tab?.id) return false;

			const [result] = await chrome.scripting.executeScript({
				target: { tabId: tab.id },
				func: () =>
					Boolean(
						document.querySelector("#registration-form-title") ||
							document.querySelector(
								'[aria-labelledby="registration-form-title"]',
							) ||
							document.querySelector('input[name="nip"]'),
					),
			});

			return Boolean(result?.result);
		} catch {
			return false;
		}
	};

	const fillDemo = async () => {
		try {
			const tab = await getCurrentTab();
			if (!tab?.id) return;

			const firstName = getRandomItem(firstNames);
			const lastName = getRandomItem(lastNames);
			const emailDomain = domain?.length > 0 ? domain : "formtripper.com";
			const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${emailDomain}`;
			const phoneNumber = getRandomItem(phoneNumbers);
			const companyName = `${getRandomItem(texts)} ${getRandomItem(texts)}`;
			const nip = generateNip(nipPrefix);

			await chrome.scripting.executeScript({
				target: { tabId: tab.id },
				args: [
					{
						firstName,
						lastName,
						email,
						phoneNumber,
						companyName,
						nip,
						hiresValue: DEMO_HIRES_DEFAULT_VALUE,
					},
				],
				func: (data) => {
					const inputValueSetter = Object.getOwnPropertyDescriptor(
						HTMLInputElement.prototype,
						"value",
					)?.set;

					const setInputValue = (input: HTMLInputElement, value: string) => {
						input.focus();
						inputValueSetter?.call(input, value);
						input.dispatchEvent(new Event("input", { bubbles: true }));
						input.dispatchEvent(new Event("change", { bubbles: true }));
						input.dispatchEvent(new Event("blur", { bubbles: true }));
					};

					const setInputByName = (name: string, value: string) => {
						const input = document.querySelector<HTMLInputElement>(
							`input[name="${name}"]`,
						);
						if (input) setInputValue(input, value);
					};

					const checkCheckboxByName = (name: string) => {
						const checkbox = document.querySelector<HTMLInputElement>(
							`input[name="${name}"][type="checkbox"]`,
						);
						if (!checkbox || checkbox.checked) return;
						checkbox.click();
						checkbox.dispatchEvent(new Event("change", { bubbles: true }));
					};

					const fillHiresSelect = (name: string, value: string) => {
						const nativeSelect = document.querySelector<HTMLSelectElement>(
							`select[name="${name}"]`,
						);
						if (nativeSelect) {
							nativeSelect.value = value;
							nativeSelect.dispatchEvent(new Event("change", { bubbles: true }));
							return;
						}

						const combobox = document.querySelector<HTMLButtonElement>(
							`button[role="combobox"][name="${name}"]`,
						);
						if (!combobox) return;

						combobox.click();

						const option =
							document.querySelector<HTMLElement>(
								`[role="option"][data-value="${value}"]`,
							) ??
							document.querySelector<HTMLElement>(
								`[role="listbox"] [role="option"]`,
							);

						option?.click();
					};

					setInputByName("firstName", data.firstName);
					setInputByName("lastName", data.lastName);
					setInputByName("email", data.email);
					setInputByName("phoneNumber", data.phoneNumber);
					setInputByName("nip", data.nip);
					setInputByName("companyName", data.companyName);
					fillHiresSelect(
						"estimatedYearlyRecruitmentsCount",
						data.hiresValue,
					);
					checkCheckboxByName("hasAcceptedTerms");
				},
			});
		} catch (e) {
			console.log(e);
		}
	};

	return {
		fillDemo,
		isDemoFormOnPage,
	};
};
