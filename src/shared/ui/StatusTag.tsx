import { Tag } from "antd";
import { Status } from "@/entities/user/userTypes";

const statusColors: Record<Status, string> = {
  active: "green",
  banned: "red",
  pending: "gold",
};

export const StatusTag = ({ status }: { status: Status }) => (
  <Tag color={statusColors[status]}>{status}</Tag>
);
