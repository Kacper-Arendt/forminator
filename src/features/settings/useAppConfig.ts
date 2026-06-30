import { DEMO_DEFAULT_NIP_PREFIX } from "@/features/fill/profiles/demoRegistration";
import {
	DEMO_NIP_PREFIX_KEY,
	EMAIL_DOMAIN_KEY,
	ERECRUITER_NIP_PREFIX_KEY,
	SEND_STATS,
	SUBMIT_FORM_KEY,
} from "@/features/settings/storageKeys";
import { useEffect, useState } from "react";

export const useAppConfig = () => {
	const [domain, setDomain] = useState("");
	const [submitForm, setSubmitForm] = useState(false);
	const [disableSendStats, setDisableSendStats] = useState(false);
	const [nipPrefix, setNipPrefix] = useState(DEMO_DEFAULT_NIP_PREFIX);

	useEffect(() => {
		const savedDomain = localStorage.getItem(EMAIL_DOMAIN_KEY);
		const savedSubmitForm = localStorage.getItem(SUBMIT_FORM_KEY);
		const savedSendStats = localStorage.getItem(SEND_STATS);
		const savedNipPrefix =
			localStorage.getItem(DEMO_NIP_PREFIX_KEY) ??
			localStorage.getItem(ERECRUITER_NIP_PREFIX_KEY);

		if (savedDomain) setDomain(savedDomain);
		if (savedSubmitForm) setSubmitForm(savedSubmitForm === "true");
		if (savedSendStats) setDisableSendStats(savedSendStats === "true");
		if (savedNipPrefix) setNipPrefix(savedNipPrefix);
	}, []);

	const handleDomainChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const newDomain = event.target.value;
		setDomain(newDomain);
		localStorage.setItem(EMAIL_DOMAIN_KEY, newDomain);
	};

	const handleNipPrefixChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const newPrefix = event.target.value;
		setNipPrefix(newPrefix);
		localStorage.setItem(DEMO_NIP_PREFIX_KEY, newPrefix);
	};

	const handleSubmitFormChange = (value: boolean) => {
		setSubmitForm(value);
		localStorage.setItem(SUBMIT_FORM_KEY, value.toString());
	};

	const handleSendStatsChange = (value: boolean) => {
		setDisableSendStats(value);
		localStorage.setItem(SEND_STATS, value.toString());
	};

	return {
		domain,
		submitForm,
		disableSendStats,
		nipPrefix,
		handleDomainChange,
		handleNipPrefixChange,
		handleSubmitFormChange,
		handleSendStatsChange,
	};
};
