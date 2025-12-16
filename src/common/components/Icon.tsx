import { icons } from "../types/icon.const";

export type IconName = keyof typeof icons;

type IconProps = {
	name: IconName;
	size?: number;
	color?: string;
};

const Icon = ({ name, size = 24, color = "#3c3c3cff" }: IconProps) => {
	const SvgIcon = icons[name];

	return <SvgIcon width={size} height={size} color={color} stroke={color} />;
};

export default Icon;
