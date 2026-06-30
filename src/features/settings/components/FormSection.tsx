import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionWrapper } from "@/features/settings/components/SectionWrapper";
import { useAppConfig } from "@/features/settings/useAppConfig";

export const FormSection = () => {
	const { domain, nipPrefix, handleDomainChange, handleNipPrefixChange } =
		useAppConfig();

	return (
		<>
			<SectionWrapper name="Form">
				<Label htmlFor="domain">Email domain</Label>
				<Input
					id="domain"
					name="domain"
					type="text"
					placeholder="formtripper.com"
					value={domain}
					onChange={handleDomainChange}
				/>
			</SectionWrapper>
			<SectionWrapper name="Demo">
				<Label htmlFor="nip-prefix">NIP prefix</Label>
				<Input
					id="nip-prefix"
					name="nip-prefix"
					type="text"
					placeholder="testEr1084"
					value={nipPrefix}
					onChange={handleNipPrefixChange}
				/>
				<p className="text-xs text-muted-foreground">
					NIP = prefix + 8 random digits (e.g., testEr108412345678)
				</p>
			</SectionWrapper>
		</>
	);
};
