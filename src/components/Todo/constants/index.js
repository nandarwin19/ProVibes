import { CiCalendarDate, CiEdit } from "react-icons/ci";
import { FaHome, FaFolder, FaChartLine, FaTasks } from "react-icons/fa";
import { MdDeleteOutline, MdDriveFileRenameOutline } from "react-icons/md";
import { RiCopperCoinLine } from "react-icons/ri";
import { TbProgressDown } from "react-icons/tb";

export const SidebarLinks = [
  {
    id: "overview",
    title: "Overview",
    icon: <FaHome />,
    hrefLink: "#overview",
  },
  {
    id: "projects",
    title: "Projects",
    icon: <FaFolder />,
    hrefLink: "#projects",
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: <FaChartLine />,
    hrefLink: "#analytics",
  },
  {
    id: "tasks",
    title: "Tasks",
    icon: <FaTasks />,
    hrefLink: "#tasks",
  },
];

export const TableInputTitles = [
  {
    id: 1,
    title: "Name",
    icon: <MdDriveFileRenameOutline />,
  },
  {
    id: 2,
    title: "Status",
    icon: <TbProgressDown />,
  },
  {
    id: 3,
    title: "Coin",
    icon: <RiCopperCoinLine />,
  },
  {
    id: 4,
    title: "Date",
    icon: <CiCalendarDate />,
  },
  {
    id: 5,
    title: "Edit",
    icon: <CiEdit />,
  },
  {
    id: 6,
    title: "Delete",
    icon: <MdDeleteOutline />,
  },
];

export const treeOptions = [
  { value: "GiTreeGrowth", label: "Default Tree" },
  { value: "GiPineTree", label: "Pine Tree" },
  { value: "GiAlmond", label: "Almond xd" },
];

export const statusOptions = [
  { value: "", label: "Select Status" },
  { value: "complete", label: "Complete" },
  { value: "in progress", label: "In Progress" },
  { value: "incomplete", label: "Incomplete" },
];

export const coinOptions = [
  { value: "", label: "Select coins" },
  { value: 25, label: "25" },
  { value: 50, label: "50" },
  { value: 75, label: "75" },
  { value: 100, label: "100" },
];
