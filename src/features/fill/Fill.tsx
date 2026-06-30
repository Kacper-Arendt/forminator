import { Button } from "@/components/ui/button";
import { useDemoFill } from "@/features/fill/useDemoFill";
import { useFill } from "@/features/fill/useFill";
import { useAppConfig } from "@/features/settings/useAppConfig";
import { TotalCount } from "@/features/stats/TotalCount";
import { useStats } from "@/features/stats/useStats";
import { useEffect, useState } from "react";

export const Fill = () => {
	const { fillForm } = useFill();
	const { fillDemo, isDemoFormOnPage } = useDemoFill();
	const { incrementTotal } = useStats();
	const [refreshKey, setRefreshKey] = useState(0);
	const [isDemoForm, setIsDemoForm] = useState(false);
	const { disableSendStats } = useAppConfig();

	useEffect(() => {
		isDemoFormOnPage().then(setIsDemoForm);
	}, []);

	const handleFill = async () => {
		if (!disableSendStats) {
			await incrementTotal();
			setRefreshKey((prevKey) => prevKey + 1);
		}
		await fillForm();
	};

	const handleDemoFill = async () => {
		if (!disableSendStats) {
			await incrementTotal();
			setRefreshKey((prevKey) => prevKey + 1);
		}
		await fillDemo();
	};

	return (
		<div className="flex flex-col gap-2 px-2 py-4">
			<Button className="w-full" onClick={handleFill} variant={isDemoForm ? "outline" : "default"}>
				Fill form
			</Button>
			{isDemoForm && (
				<Button
					className="w-full"
					onClick={handleDemoFill}
				>
					Fill demo
				</Button>
			)}
			{!disableSendStats && <TotalCount refreshKey={refreshKey} />}
		</div>
	);
};
