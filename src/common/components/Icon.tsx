import FilledArrowIcon from "../assets/filledArrow.svg";
import ArrowIcon from "../assets/arrow.svg";
import CheckIcon from "../assets/check.svg";
import CreateIcon from "../assets/create.svg";
import DeleteIcon from "../assets/delete.svg";
import MenuIcon from "../assets/menu.svg";

const icons = {
	filledArrow: FilledArrowIcon,
	arrow: ArrowIcon,
	check: CheckIcon,
	create: CreateIcon,
	delete: DeleteIcon,
	menu: MenuIcon,
};

type IconName = keyof typeof icons;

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
