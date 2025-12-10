import { icons } from "../types/icon.const";

export type IconName = keyof typeof icons;

type IconProps = {
	name: IconName;
	size?: number;
	color?: string;
};

const Icon = ({ name, size = 24, color }: IconProps) => {
	const SvgIcon = icons[name];

	return <SvgIcon width={size} height={size} fill={color} />;
};

export default Icon;
