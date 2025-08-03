import { Button, Space } from "antd";
import { User } from "@/entities/user/userTypes";

interface Props {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export const ActionCell = ({ user, onEdit, onDelete }: Props) => (
  <Space>
    <Button type="link" onClick={() => onEdit(user)}>
      Edit
    </Button>
    <Button type="link" danger onClick={() => onDelete(user)}>
      Delete
    </Button>
  </Space>
);
